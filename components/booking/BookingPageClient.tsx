"use client";

import { useMemo, useState, type FormEvent } from "react";
import BookingConfirmation from "./BookingConfirmation";
import BookingForm from "./BookingForm";
import BookingHero from "./BookingHero";
import BookingSummarySidebar from "./BookingSummarySidebar";
import { BOOKING_ADDONS, BOOKING_TREKS, HOTEL_TIERS } from "./bookingData";

interface BookingPageClientProps {
  initialSlug?: string;
}

export default function BookingPageClient({
  initialSlug,
}: BookingPageClientProps) {
  const matchedTrek =
    BOOKING_TREKS.find((t) => t.slug === initialSlug) ?? BOOKING_TREKS[0];

  const [selectedSlug, setSelectedSlug] = useState(matchedTrek.slug);
  const [tripType, setTripType] = useState<"group" | "private">("group");
  const [departureDate, setDepartureDate] = useState("");
  const [travelers, setTravelers] = useState(2);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [passportNumber, setPassportNumber] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");

  const [hotelTier, setHotelTier] = useState<string>("standard");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [specialNotes, setSpecialNotes] = useState("");
  const [paymentMode, setPaymentMode] = useState<
    "deposit" | "full" | "reserve"
  >("deposit");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeTrek = useMemo(
    () =>
      BOOKING_TREKS.find((t) => t.slug === selectedSlug) ?? BOOKING_TREKS[0],
    [selectedSlug],
  );

  const activeHotel =
    HOTEL_TIERS.find((h) => h.id === hotelTier) ?? HOTEL_TIERS[0];

  const addonsTotal = useMemo(
    () =>
      BOOKING_ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
        (sum, item) => sum + item.price * travelers,
        0,
      ),
    [selectedAddons, travelers],
  );

  const baseSubtotal = activeTrek.pricePerPerson * travelers;
  const hotelTotal = activeHotel.extra * travelers;
  const groupDiscount = travelers >= 4 ? Math.round(baseSubtotal * 0.05) : 0;
  const grandTotal = baseSubtotal + hotelTotal + addonsTotal - groupDiscount;

  const dueToday =
    paymentMode === "deposit"
      ? Math.round(grandTotal * 0.2)
      : paymentMode === "full"
        ? grandTotal
        : 0;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setSubmittedRef(`TDA-${randomCode}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-slate-50">
      <BookingHero trek={activeTrek} />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {submittedRef ? (
          <BookingConfirmation
            referenceCode={submittedRef}
            trek={activeTrek}
            fullName={fullName}
            email={email}
            travelers={travelers}
            tripType={tripType}
            departureDate={departureDate}
            grandTotal={grandTotal}
            dueToday={dueToday}
            paymentMode={paymentMode}
            onModify={() => setSubmittedRef(null)}
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <BookingForm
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
              paymentMode={paymentMode}
              onChangePaymentMode={setPaymentMode}
              acceptedTerms={acceptedTerms}
              onChangeAcceptedTerms={setAcceptedTerms}
              grandTotal={grandTotal}
              onSubmit={handleSubmit}
            />

            <BookingSummarySidebar
              trek={activeTrek}
              travelers={travelers}
              baseSubtotal={baseSubtotal}
              hotelTotal={hotelTotal}
              addonsTotal={addonsTotal}
              groupDiscount={groupDiscount}
              grandTotal={grandTotal}
              dueToday={dueToday}
            />
          </div>
        )}
      </section>
    </div>
  );
}
