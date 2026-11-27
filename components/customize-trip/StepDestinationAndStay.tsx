import Image from "next/image";
import { BedDouble, Building2, Check, Home, Tent } from "lucide-react";
import {
  ACCOMMODATIONS,
  DESTINATIONS,
  type TripFormData,
} from "./customizeData";

const ACCOMMODATION_ICONS: Record<string, typeof Home> = {
  "Standard Teahouses": Home,
  "Luxury Mountain Lodges": Building2,
  "Expedition Tent Camps": Tent,
  "Mixed Comfort": BedDouble,
};

interface StepProps {
  data: TripFormData;
  onUpdate: (patch: Partial<TripFormData>) => void;
}

export function StepDestination({ data, onUpdate }: StepProps) {
  return (
    <div className="space-y-5">
      <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
        Choose your Himalayan region
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DESTINATIONS.map((dest) => {
          const active = data.destination === dest.name;
          return (
            <button
              key={dest.name}
              type="button"
              onClick={() => onUpdate({ destination: dest.name })}
              className={`group overflow-hidden rounded-2xl border text-left transition-all ${
                active
                  ? "border-primary ring-2 ring-primary"
                  : "border-slate-200 hover:border-slate-400/70"
              }`}
            >
              <div className="relative aspect-[16/10] w-full bg-slate-100">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {active && (
                  <span className="absolute right-2.5 top-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
              <div className="p-3.5">
                <p className="font-oswald text-lg font-bold uppercase text-primary">
                  {dest.name}
                </p>
                <p className="mt-0.5 font-sans text-xs text-slate-600">
                  {dest.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function StepAccommodation({ data, onUpdate }: StepProps) {
  return (
    <div className="space-y-5">
      <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary">
        Select your accommodation style
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {ACCOMMODATIONS.map((item) => {
          const active = data.accommodation === item.name;
          const Icon = ACCOMMODATION_ICONS[item.name] ?? BedDouble;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => onUpdate({ accommodation: item.name })}
              className={`flex flex-col items-center justify-center rounded-2xl border 
                px-4 py-8 text-center transition-all ${
                active
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-slate-200 bg-white hover:border-slate-400/70"
              }`}
            >
              <Icon
                aria-hidden="true"
                className={`h-7 w-7 transition-colors ${
                  active ? "text-primary" : "text-slate-400"
                }`}
              />
              <p className="mt-3 font-oswald text-lg font-bold uppercase tracking-tight text-primary">
                {item.name}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
