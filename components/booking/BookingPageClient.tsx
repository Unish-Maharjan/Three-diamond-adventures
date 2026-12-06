"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import BookingConfirmation from "./BookingConfirmation";
import BookingForm from "./BookingForm";
import BookingSummarySidebar from "./BookingSummarySidebar";
import { BOOKING_ADDONS, BOOKING_TREKS, HOTEL_TIERS } from "./bookingData";

interface BookingPageClientProps {
  initialSlug?: string;
}

const STEPS = ["Package", "Participant info", "Review"];

export default function BookingPageClient({ initialSlug }: BookingPageClientProps) {
  const router = useRouter();
  const matchedTrek = BOOKING_TREKS.find((trek) => trek.slug === initialSlug) ?? BOOKING_TREKS[0];
  const [step, setStep] = useState(1);
  const [selectedSlug, setSelectedSlug] = useState(matchedTrek.slug);
  const [tripType, setTripType] = useState<"group" | "private">("private");
  const [departureDate, setDepartureDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [passportNumber, setPassportNumber] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [hotelTier, setHotelTier] = useState<string>("standard");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [specialNotes, setSpecialNotes] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const activeTrek = BOOKING_TREKS.find((trek) => trek.slug === selectedSlug) ?? BOOKING_TREKS[0];
  const activeHotel = HOTEL_TIERS.find((hotel) => hotel.id === hotelTier) ?? HOTEL_TIERS[0];

  const toggleAddon = (id: string) => {
    setSelectedAddons((addons) =>
      addons.includes(id) ? addons.filter((addon) => addon !== id) : [...addons, id],
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setSubmittedRef(`TDA-${randomCode}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {submittedRef ? (
          <BookingConfirmation
            referenceCode={submittedRef}
            trek={activeTrek}
            fullName={fullName}
            email={email}
            travelers={travelers}
            tripType={tripType}
            departureDate={departureDate}
            grandTotal={activeTrek.pricePerPerson * travelers}
            dueToday={0}
            paymentMode="reserve"
            onModify={() => setSubmittedRef(null)}
          />
        ) : (
          <>
            <button
              type="button"
              onClick={() => router.back()}
              className="mb-6 inline-flex cursor-pointer items-center gap-2 font-sans text-sm font-semibold text-primary transition-colors hover:text-[#C6A76B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span aria-hidden="true">←</span>
              Back to itinerary
            </button>
            <nav aria-label="Booking progress" className="mx-auto mb-8 flex max-w-3xl items-center">
              {STEPS.map((label, index) => {
                const stepNumber = index + 1;
                const isComplete = step > stepNumber;
                const isCurrent = step === stepNumber;

                return (
                  <div key={label} className="flex min-w-0 flex-1 items-center last:flex-none">
                    <div className="flex shrink-0 items-center gap-2">
                      <span className={`flex h-10 w-10 items-center justify-center border text-sm font-semibold ${isCurrent ? "border-[#C6A76B] bg-[#C6A76B] text-slate-950" : isComplete ? "border-primary bg-primary text-white" : "border-slate-300 text-slate-400"}`}>
                        {isComplete ? <Check aria-hidden="true" className="h-4 w-4" /> : stepNumber}
                      </span>
                      <span className={`hidden font-sans text-sm sm:inline ${isCurrent ? "font-semibold text-primary" : "text-slate-500"}`}>{label}</span>
                    </div>
                    {stepNumber < STEPS.length && <span aria-hidden="true" className={`mx-3 h-px flex-1 ${isComplete ? "bg-primary" : "bg-slate-300"}`} />}
                  </div>
                );
              })}
            </nav>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
              <BookingForm
                step={step}
                trek={activeTrek}
                selectedSlug={selectedSlug}
                onChangeSlug={setSelectedSlug}
                tripType={tripType}
                onChangeTripType={setTripType}
                departureDate={departureDate}
                onChangeDepartureDate={setDepartureDate}
                travelers={travelers}
                onChangeTravelers={setTravelers}
                fullName={fullName}
                onChangeFullName={setFullName}
                email={email}
                onChangeEmail={setEmail}
                phone={phone}
                onChangePhone={setPhone}
                country={country}
                onChangeCountry={setCountry}
                passportNumber={passportNumber}
                onChangePassportNumber={setPassportNumber}
                emergencyContact={emergencyContact}
                onChangeEmergencyContact={setEmergencyContact}
                hotelTier={hotelTier}
                onChangeHotelTier={setHotelTier}
                selectedAddons={selectedAddons}
                onToggleAddon={toggleAddon}
                specialNotes={specialNotes}
                onChangeSpecialNotes={setSpecialNotes}
                acceptedTerms={acceptedTerms}
                onChangeAcceptedTerms={setAcceptedTerms}
                onNext={() => setStep((current) => Math.min(3, current + 1))}
                onBack={() => setStep((current) => Math.max(1, current - 1))}
                onSubmit={handleSubmit}
              />
              <BookingSummarySidebar
                trek={activeTrek}
                travelers={travelers}
                tripType={tripType}
                departureDate={departureDate}
              />
            </div>
          </>
        )}
      </section>
    </div>
  );
}
