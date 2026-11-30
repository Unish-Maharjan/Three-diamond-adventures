import type { FormEvent } from "react";
import Button from "@/components/ui/Button";
import { TRIP_INTERESTS, inputClass, labelClass } from "./contactData";

export default function GeneralEnquiryForm({
  onSubmit,
}: {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <h2 className="font-sans text-2xl font-bold tracking-tight text-primary sm:text-[28px]">
          Send Us a Message
        </h2>
        <p className="mt-1 font-sans text-xs text-slate-600 sm:text-sm">
          Fill out the form and we&apos;ll get back to you as soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
        <div>
          <label htmlFor="gen-name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="gen-name"
            type="text"
            required
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gen-email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="gen-email"
            type="email"
            required
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="gen-phone" className={labelClass}>
            Phone / WhatsApp *
          </label>
          <input
            id="gen-phone"
            type="tel"
            required
            placeholder="+977 9987654321"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gen-interest" className={labelClass}>
            Trip Interest
          </label>
          <select
            id="gen-interest"
            defaultValue=""
            className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23475569%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:16px_16px] bg-[right_12px_center] bg-no-repeat pr-9`}
          >
            <option value="">Select an option</option>
            {TRIP_INTERESTS.map((trip) => (
              <option key={trip} value={trip}>
                {trip}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="gen-message" className={labelClass}>
          Your Message *
        </label>
        <textarea
          id="gen-message"
          rows={3}
          required
          data-lenis-prevent
          placeholder="Tell us about your travel plans"
          className={`${inputClass} visible-scrollbar h-28 resize-none overflow-y-scroll overscroll-contain`}
        />
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          fullWidth
          arrow
          className="h-12! -lg! font-semibold!"
        >
          Send Message
        </Button>
      </div>
    </form>
  );
}
