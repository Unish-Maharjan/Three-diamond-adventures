"use client";

import { useState } from "react";
import { Calendar, Clock, Compass, MapPin, Minus, Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import type { ActivityDetail } from "./activityData";

export default function ActivityCostSidebar({
  activity,
}: {
  activity: ActivityDetail;
}) {
  const [participants, setParticipants] = useState(2);

  return (
    <aside className="lg:col-span-4">
      <div className="border border-[#A8B99A]/60 bg-[#E9EDE3] p-6 sm:p-7 lg:sticky lg:top-24">
        <div className="border-b border-[#A8B99A]/50 pb-5">
          <div className="flex items-baseline gap-2">
            <span className="font-oswald text-4xl font-bold text-[#173F32]">
              {activity.pricePerPerson}
            </span>
            <span className="font-sans text-sm text-[#315C45]">
              / person
            </span>
          </div>
        </div>

        <dl className="divide-y divide-[#A8B99A]/40 font-sans text-sm">
          <div className="flex items-center justify-between py-3.5">
            <dt className="inline-flex items-center gap-2 text-[#315C45]">
              <Clock aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
              Duration
            </dt>
            <dd className="font-semibold text-[#173F32]">{activity.duration}</dd>
          </div>
          <div className="flex items-center justify-between py-3.5">
            <dt className="inline-flex items-center gap-2 text-[#315C45]">
              <MapPin aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
              Location
            </dt>
            <dd className="font-semibold text-[#173F32]">{activity.location}</dd>
          </div>
          <div className="flex items-center justify-between py-3.5">
            <dt className="inline-flex items-center gap-2 text-[#315C45]">
              <Compass aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
              Difficulty
            </dt>
            <dd className="font-semibold text-[#173F32]">{activity.difficulty}</dd>
          </div>
          <div className="flex items-center justify-between py-3.5">
            <dt className="inline-flex items-center gap-2 text-[#315C45]">
              <Calendar aria-hidden="true" className="h-4 w-4 text-[#C6A76B]" />
              Dates
            </dt>
            <dd className="text-right font-semibold text-[#173F32]">
              {activity.availableDates}
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex items-center justify-between border-t border-[#A8B99A]/50 pt-4">
          <span className="font-sans text-sm font-medium text-[#173F32]">
            Participants
          </span>
          <div className="flex items-center border border-[#A8B99A] bg-[#F7F6EF]">
            <button
              type="button"
              aria-label="Decrease participants"
              disabled={participants <= 1}
              onClick={() => setParticipants((n) => Math.max(1, n - 1))}
              className="flex h-9 w-9 items-center justify-center text-[#173F32] hover:bg-[#E9EDE3] disabled:text-slate-400"
            >
              <Minus aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
            <span className="w-9 text-center font-sans text-sm font-semibold text-[#173F32]">
              {participants}
            </span>
            <button
              type="button"
              aria-label="Increase participants"
              disabled={participants >= 12}
              onClick={() => setParticipants((n) => Math.min(12, n + 1))}
              className="flex h-9 w-9 items-center justify-center text-[#173F32] hover:bg-[#E9EDE3] disabled:text-slate-400"
            >
              <Plus aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          <Button
            href="/booking"
            variant="primary"
            fullWidth
            arrow
            className="h-11! border-[#173F32]! bg-[#173F32]! text-[#F7F6EF]! hover:border-[#315C45]! hover:bg-[#315C45]!"
          >
            Book Now
          </Button>
          <Button
            href="/contact"
            variant="secondary"
            fullWidth
            className="h-11! border-[#315C45]! bg-transparent! text-[#173F32]! hover:bg-[#173F32]/10!"
          >
            Inquire Now
          </Button>
        </div>
      </div>
    </aside>
  );
}
