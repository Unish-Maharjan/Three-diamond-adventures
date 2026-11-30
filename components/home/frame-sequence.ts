// Loads, decodes and draws a scroll-scrubbed image sequence.
//
// - Compressed files are small, so they are downloaded progressively and kept.
// - Decoded frames are huge (width x height x 4 bytes), so only a window around
//   the current position is kept, within a per-device memory budget.
// - Frames are cropped and sized for the canvas while decoding, so drawing is
//   close to a plain copy.

export interface DeviceProfile {
  step: number; // use every Nth source frame
  cacheBytes: number; // memory budget for decoded frames
  maxPixels: number; // canvas resolution cap
  decoders: number; // parallel decodes
  fetchers: number; // parallel downloads
  blend: boolean; // cross-fade neighbouring frames on slow scrolls
  ease: number; // 0.05 = floaty, 0.25 = snappy
}

const MB = 1024 * 1024;
const MAX_WINDOW = 40; // never decode further ahead than this
const MAX_ATTEMPTS = 3;

export function getDeviceProfile(): DeviceProfile {
  const nav = navigator as Navigator & {
    deviceMemory?: number; // Chromium only
    connection?: { saveData?: boolean; effectiveType?: string }; // Chromium only
  };
  const touch = window.matchMedia("(pointer: coarse)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cores = nav.hardwareConcurrency || 4;
  const memory = nav.deviceMemory;
  const slowNetwork =
    !!nav.connection?.saveData || /2g|3g/.test(nav.connection?.effectiveType ?? "");

  const low = cores <= 2 || (memory !== undefined && memory <= 2);
  const high =
    !low && cores >= 8 && (memory === undefined ? !touch : memory >= 8);

  // Touch scrolling already has momentum, so extra smoothing only adds lag.
  const ease = reducedMotion ? 1 : touch ? 0.22 : 0.12;

  let profile: DeviceProfile;
  if (low) {
    profile = { step: 3, cacheBytes: 48 * MB, maxPixels: 700_000, decoders: 1, fetchers: 3, blend: false, ease };
  } else if (high) {
    profile = {
      step: 1,
      cacheBytes: (touch ? 160 : 320) * MB,
      maxPixels: 2560 * 1440,
      decoders: 4,
      fetchers: 8,
      blend: !reducedMotion,
      ease,
    };
  } else {
    // Most phones (including all iPhones) and average laptops.
    profile = { step: 1, cacheBytes: 96 * MB, maxPixels: 1920 * 1080, decoders: 2, fetchers: 5, blend: false, ease };
  }

  if (slowNetwork) {
    profile.step = Math.max(profile.step, 4);
    profile.fetchers = 3;
  }
  return profile;
}

type Frame = ImageBitmap | HTMLImageElement;
type Rect = { x: number; y: number; w: number; h: number };

const frameWidth = (f: Frame) => ("naturalWidth" in f ? f.naturalWidth : f.width);
const frameHeight = (f: Frame) => ("naturalHeight" in f ? f.naturalHeight : f.height);

const release = (f: Frame) => {
  if ("close" in f) f.close();
  else URL.revokeObjectURL(f.src);
};

// Fallback for browsers where createImageBitmap is missing or fails.
const decodeWithImage = (blob: Blob) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(blob);
    img.onload = () => resolve(img);
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("decode failed"));
    };
    img.src = url;
  });

async function decode(blob: Blob, crop?: Rect, width = 0, height = 0): Promise<Frame> {
  if (typeof createImageBitmap === "function") {
    try {
      if (!crop) return await createImageBitmap(blob);
      const options: ImageBitmapOptions =
        width < crop.w
          ? { resizeWidth: width, resizeHeight: height, resizeQuality: "medium" }
          : {};
      return await createImageBitmap(blob, crop.x, crop.y, crop.w, crop.h, options);
    } catch {
      // fall through
    }
  }
  return decodeWithImage(blob);
}

export function createFrameSequence({
  canvas,
  frameCount,
  frameUrl,
  profile,
}: {
  canvas: HTMLCanvasElement;
  frameCount: number;
  frameUrl: (index: number) => string;
  profile: DeviceProfile;
}) {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return null;
  const ctx: CanvasRenderingContext2D = context;

  // A "slot" is a position in the (possibly thinned) sequence.
  const sources: number[] = [];
  for (let i = 0; i < frameCount - 1; i += profile.step) sources.push(i);
  sources.push(frameCount - 1);
  const count = sources.length;

  // Download order: ends first, then every 16th, 8th, 4th, 2nd, all.
  // Scrubbing works almost immediately and gets finer as files arrive.
  const order = new Set<number>([0, count - 1]);
  for (let gap = 16; gap >= 1; gap /= 2) {
    for (let i = 0; i < count; i += gap) order.add(i);
  }
  const loadOrder = Array.from(order);

  const blobs: (Blob | undefined)[] = new Array(count);
  const fetching = new Set<number>();
  const fetchFails = new Uint8Array(count);
  const decodeFails = new Uint8Array(count);
  const decoding = new Set<number>();
  const coolingDown = new Set<number>(); // failed downloads waiting to retry
  const cache = new Map<number, { frame: Frame; gen: number }>();
  const abort = new AbortController();

  let loaded = 0;
  let source: { w: number; h: number } | null = null;
  let probing = false;
  let crop: Rect = { x: 0, y: 0, w: 0, h: 0 };
  let gen = 0; // bumps when the canvas size changes
  let frameBytes = 8 * MB;
  let sizeKey = "";

  let pos = 0; // fractional slot being shown
  let goal = 0; // slot the scroll is heading to
  let direction = 1;
  let stride = 1; // skip decodes when scrolling fast
  let drawn = -1;
  let drawnKey = "";

  let active = false;
  let destroyed = false;
  let blend = profile.blend;
  let quality = 1;

  // ---------- what to keep decoded ----------
  const capacity = () => Math.max(4, Math.floor(profile.cacheBytes / frameBytes));

  const wanted = () => {
    const size = Math.min(count, capacity() - 2, MAX_WINDOW);
    const here = Math.round(pos);
    const set = new Set<number>();
    const add = (i: number) => {
      if (set.size < size && i >= 0 && i < count) set.add(i);
    };
    add(here);
    add(here + direction);
    add(Math.round(goal));
    for (let k = 1; k <= size; k++) {
      add(here + direction * k * stride);
      if (k % 3 === 0) add(here - direction * (k / 3));
    }
    for (let k = 1; k <= size; k++) add(here - direction * k);
    return Array.from(set);
  };

  const nearest = (from: number, has: (i: number) => boolean) => {
    for (let d = 0; d < count; d++) {
      if (from - d >= 0 && has(from - d)) return from - d;
      if (from + d < count && has(from + d)) return from + d;
    }
    return -1;
  };

  const evict = () => {
    if (cache.size <= capacity()) return;
    const keep = new Set(wanted());
    const score = (i: number) =>
      (cache.get(i)!.gen !== gen ? 1e6 : 0) + (keep.has(i) ? 0 : 1e3) + Math.abs(i - pos);
    const victims = Array.from(cache.keys())
      .filter((i) => i !== drawn)
      .sort((a, b) => score(b) - score(a));
    for (const i of victims) {
      if (cache.size <= capacity()) break;
      release(cache.get(i)!.frame);
      cache.delete(i);
    }
  };

  const flush = () => {
    cache.forEach((entry) => release(entry.frame));
    cache.clear();
    drawn = -1;
    drawnKey = "";
  };

  // ---------- drawing ----------
  const drawCover = (frame: Frame) => {
    const { width, height } = canvas;
    const fw = frameWidth(frame);
    const fh = frameHeight(frame);
    // Within a pixel of the canvas size: copy it without resampling.
    if (Math.abs(fw - width) <= 1 && Math.abs(fh - height) <= 1) {
      ctx.drawImage(frame, 0, 0, width, height);
      return;
    }
    const scale = Math.max(width / fw, height / fh);
    const w = fw * scale;
    const h = fh * scale;
    ctx.drawImage(frame, (width - w) / 2, (height - h) / 2, w, h);
  };

  const draw = () => {
    const want = Math.round(pos);
    let index = nearest(want, (i) => cache.has(i));
    if (index < 0) return;

    let mix = 0;
    const base = Math.floor(pos + 0.001); // tolerate float error at rest
    if (blend && stride === 1 && cache.has(base) && cache.has(base + 1)) {
      index = base;
      mix = Math.max(0, Math.round((pos - base) * 20) / 20);
    } else if (
      // A late decode must not make the picture jump backwards.
      index !== want &&
      cache.has(drawn) &&
      (index - drawn) * direction < 0 &&
      Math.abs(drawn - want) <= stride
    ) {
      index = drawn;
    }

    const entry = cache.get(index)!;
    const next = mix > 0 ? cache.get(index + 1) : undefined;
    const key = `${index}:${entry.gen}:${mix}:${next?.gen}`;
    if (key === drawnKey) return; // nothing changed, skip the GPU work

    drawCover(entry.frame);
    if (next) {
      ctx.globalAlpha = mix;
      drawCover(next.frame);
      ctx.globalAlpha = 1;
    }
    drawn = index;
    drawnKey = key;
    canvas.dataset.frame = String(sources[index]); // handy for debugging
  };

  // ---------- decoding ----------
  const probe = () => {
    if (probing) return;
    const index = nearest(Math.round(pos), (i) => !!blobs[i]);
    if (index < 0) return;
    probing = true;
    decode(blobs[index]!)
      .then((frame) => {
        source = { w: frameWidth(frame), h: frameHeight(frame) };
        release(frame);
        probing = false;
        if (!destroyed) resize();
      })
      .catch(() => {
        probing = false;
        blobs[index] = undefined;
        loaded--;
        fetchFails[index]++;
      });
  };

  const decodeSlot = (index: number, blob: Blob) => {
    decoding.add(index);
    const startedAt = gen;
    decode(blob, crop, canvas.width, canvas.height)
      .then((frame) => {
        decoding.delete(index);
        if (destroyed || !active || startedAt !== gen) {
          release(frame);
        } else {
          const old = cache.get(index);
          if (old) release(old.frame);
          cache.set(index, { frame, gen: startedAt });
          frameBytes = frameWidth(frame) * frameHeight(frame) * 4;
          evict();
          draw();
        }
        pumpDecode();
      })
      .catch(() => {
        decoding.delete(index);
        decodeFails[index]++;
        pumpDecode();
      });
  };

  function pumpDecode() {
    if (!active || destroyed) return;
    if (!source) return probe();
    if (!sizeKey) return resize(); // canvas had no size yet
    if (decoding.size >= profile.decoders) return;

    const queue = wanted();
    // If the exact frame hasn't downloaded yet, show the closest one that has.
    const here = Math.round(pos);
    if (!blobs[here]) {
      const closest = nearest(here, (i) => !!blobs[i]);
      if (closest >= 0) queue.unshift(closest);
    }

    for (const i of queue) {
      if (decoding.size >= profile.decoders) break;
      const blob = blobs[i];
      if (!blob || decoding.has(i) || decodeFails[i] >= 2) continue;
      if (cache.get(i)?.gen === gen) continue;
      decodeSlot(i, blob);
    }
  }

  // ---------- downloading ----------
  const download = async (index: number) => {
    fetching.add(index);
    try {
      const res = await fetch(frameUrl(sources[index]), { signal: abort.signal });
      if (!res.ok) throw new Error(String(res.status));
      blobs[index] = await res.blob();
      loaded++;
    } catch {
      if (abort.signal.aborted) return;
      // Retry later without blocking a download slot.
      coolingDown.add(index);
      setTimeout(() => {
        coolingDown.delete(index);
        pumpFetch();
      }, 800 * ++fetchFails[index]);
    }
    fetching.delete(index);
    pumpFetch();
    pumpDecode();
  };

  function pumpFetch() {
    if (!active || destroyed || loaded === count) return;
    const needed = (i: number) =>
      !blobs[i] && !fetching.has(i) && !coolingDown.has(i) && fetchFails[i] < MAX_ATTEMPTS;
    while (fetching.size < profile.fetchers) {
      // Frames near the viewer jump the queue.
      const index = wanted().slice(0, 12).find(needed) ?? loadOrder.find(needed);
      if (index === undefined) break;
      download(index);
    }
  }

  // ---------- public API ----------
  function resize() {
    if (!source) return;
    const cssW = canvas.clientWidth;
    const cssH = canvas.clientHeight;
    if (!cssW || !cssH) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const wantW = cssW * dpr;
    const wantH = cssH * dpr;
    const cover = Math.max(wantW / source.w, wantH / source.h);

    // The part of the source that is actually visible (like object-fit: cover).
    const w = Math.min(source.w, Math.round(wantW / cover));
    const h = Math.min(source.h, Math.round(wantH / cover));
    const nextCrop = {
      x: Math.floor((source.w - w) / 2),
      y: Math.floor((source.h - h) / 2),
      w,
      h,
    };

    // Never render more pixels than the source has, or than the device can handle.
    let outW = wantW * Math.min(1, 1 / cover);
    let outH = wantH * Math.min(1, 1 / cover);
    const fit = Math.min(1, Math.sqrt(profile.maxPixels / (outW * outH))) * quality;
    outW = Math.max(1, Math.round(outW * fit));
    outH = Math.max(1, Math.round(outH * fit));

    const key = `${outW}x${outH}:${w}x${h}`;
    if (key === sizeKey) return;
    sizeKey = key;
    crop = nextCrop;
    gen++;
    frameBytes = outW * outH * 4;
    canvas.width = outW; // clears the canvas, so redraw straight away
    canvas.height = outH;
    ctx.imageSmoothingQuality = "medium";
    drawnKey = "";
    draw();
    evict();
    pumpDecode();
  }

  return {
    count,
    resize,

    /** progress and target are 0..1 */
    update(progress: number, target: number) {
      const next = progress * (count - 1);
      const delta = next - pos;
      goal = target * (count - 1);
      if (Math.abs(delta) > 0.001) direction = Math.sign(delta);
      stride =
        progress === target ? 1 : Math.min(4, Math.max(1, Math.round(Math.abs(delta))));
      pos = next;
      draw();
      pumpDecode();
      pumpFetch();
    },

    /** Inactive = far off screen: stop working and free decoded memory. */
    setActive(value: boolean) {
      if (value === active) return;
      active = value;
      if (!active) return flush();
      fetchFails.fill(0);
      decodeFails.fill(0);
      pumpFetch();
      pumpDecode();
    },

    /** Called when the device can't keep up. */
    lowerQuality() {
      if (blend) {
        blend = false;
      } else if (quality > 0.65) {
        quality *= 0.8;
        resize();
      }
    },

    destroy() {
      destroyed = true;
      active = false;
      abort.abort();
      flush();
    },
  };
}