import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { COUNTRY_CODES, labelClass, type ContactTab } from "./contactData";

export function PhoneField({ id }: { id: string }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        Phone / WhatsApp *
      </label>
      <div className="mt-1.5 flex gap-2">
        <select
          aria-label="Phone country code"
          defaultValue="+977 (NP)"
          className="w-28 shrink-0 rounded-lg border border-slate-200/90 bg-white px-2.5 py-2.5 font-sans text-xs text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        >
          {COUNTRY_CODES.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>
        <input
          id={id}
          type="tel"
          required
          placeholder="98xxxxxxxx"
          className="w-full rounded-lg border border-slate-200/90 bg-white px-3.5 py-2.5 font-sans text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        />
      </div>
    </div>
  );
}

export function FormSuccessState({
  activeTab,
  onReset,
}: {
  activeTab: ContactTab;
  onReset: () => void;
}) {
  return (
    <div className="py-14 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <Check className="h-6 w-6" />
      </div>
      <h2 className="mt-4 font-sans text-2xl font-bold text-primary">
        {activeTab === "general"
          ? "Message Sent Successfully"
          : "Application Submitted"}
      </h2>
      <p className="mx-auto mt-2 max-w-md font-sans text-sm text-slate-600">
        Thank you for reaching out to Three Diamond Adventures. Our team in
        Kathmandu will review your details and get back to you shortly.
      </p>
      <div className="mt-6">
        <Button
          type="button"
          variant="primary"
          onClick={onReset}
          className="rounded-lg!"
        >
          Send Another Message
        </Button>
      </div>
    </div>
  );
}
