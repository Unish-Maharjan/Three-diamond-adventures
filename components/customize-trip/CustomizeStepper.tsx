import {
  BedDouble,
  Calendar,
  Coins,
  Mail,
  MapPin,
  User,
} from "lucide-react";
import { STEPS } from "./customizeData";

const STEP_ICONS = [User, Calendar, MapPin, BedDouble, Coins, Mail];

export function CustomizeStepper({
  stepIndex,
  submitted,
  onSelectStep,
}: {
  stepIndex: number;
  submitted: boolean;
  onSelectStep: (idx: number) => void;
}) {
  return (
    <nav
      aria-label="Trip customization steps"
      className="mx-auto mb-10 max-w-3xl overflow-x-auto py-2"
    >
      <ol className="flex min-w-[520px] items-start justify-between">
        {STEPS.map((step, idx) => {
          const Icon = STEP_ICONS[idx % STEP_ICONS.length];
          const active = idx === stepIndex && !submitted;
          const done = idx < stepIndex || submitted;

          return (
            <li
              key={step.id}
              className="relative flex flex-1 flex-col items-center"
            >
              {idx < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-[calc(50%+24px)] h-px w-[calc(100%-48px)] transition-colors ${
                    done ? "bg-slate-400/50" : "bg-slate-200"
                  }`}
                />
              )}

              <button
                type="button"
                onClick={() => onSelectStep(idx)}
                aria-current={active ? "step" : undefined}
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A76B] ${
                  active
                    ? "scale-110 bg-primary text-white shadow-md"
                    : done
                      ? "bg-slate-500/70 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-400 hover:border-slate-400/30 hover:text-primary"
                }`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </button>

              <span
                className={`mt-2.5 font-sans text-xs transition-colors ${
                  active
                    ? "font-semibold text-primary"
                    : done
                      ? "font-medium text-primary/80"
                      : "font-medium text-slate-400"
                }`}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
