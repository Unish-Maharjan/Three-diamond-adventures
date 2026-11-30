"use client";

import React, { useEffect, useId, useRef } from "react";

export type SparklesCoreProps = {
  id?: string;
  className?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  alphaSpeed: number;
  alphaDir: 1 | -1;
}

export const SparklesCore = ({
  id,
  className = "",
  background = "transparent",
  minSize = 0.4,
  maxSize = 1.2,
  speed = 1,
  particleColor = "#FFFFFF",
  particleDensity = 120,
}: SparklesCoreProps) => {
  const generatedId = useId();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let rafId = 0;

    const createParticle = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25 * speed,
      vy: (Math.random() - 0.5) * 0.25 * speed,
      size: minSize + Math.random() * (maxSize - minSize),
      alpha: Math.random(),
      alphaSpeed: (0.005 + Math.random() * 0.015) * Math.max(speed, 0.2),
      alphaDir: Math.random() > 0.5 ? 1 : -1,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = (width * height) / 10000;
      const targetCount = Math.min(
        400,
        Math.max(12, Math.round(area * (particleDensity / 40))),
      );
      particles = Array.from({ length: targetCount }, createParticle);
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = particleColor;

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.alpha += p.alphaSpeed * p.alphaDir;

          if (p.alpha >= 1) {
            p.alpha = 1;
            p.alphaDir = -1;
          } else if (p.alpha <= 0.1) {
            p.alpha = 0.1;
            p.alphaDir = 1;
          }

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    resize();
    renderFrame();

    const observer = new ResizeObserver(() => {
      resize();
      if (reducedMotion) renderFrame();
    });
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [minSize, maxSize, speed, particleColor, particleDensity]);

  return (
    <canvas
      ref={canvasRef}
      id={id ?? generatedId}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
      style={{ background }}
    />
  );
};
