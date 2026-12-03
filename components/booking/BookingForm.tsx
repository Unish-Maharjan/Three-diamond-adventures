"use client";

import { type FormEvent } from "react";
import Button from "@/components/ui/Button";
import { type BookingTrek } from "./bookingData";
import BookingStepDeparture from "./BookingStepDeparture";
import BookingStepDetails from "./BookingStepDetails";
import BookingStepReview from "./BookingStepReview";

type TripType = "group" | "private";

export interface BookingFormProps {
  step: number;
  trek: BookingTrek;
  selectedSlug: string;
  onChangeSlug: (slug: string) => void;
  tripType: TripType;
  onChangeTripType: (type: TripType) => void;
  departureDate: string;
  onChangeDepartureDate: (date: string) => void;
  travelers: number;
  onChangeTravelers: (count: number) => void;
  fullName: string;
  onChangeFullName: (val: string) => void;
  email: string;
  onChangeEmail: (val: string) => void;
  phone: string;
  onChangePhone: (val: string) => void;
  country: string;
  onChangeCountry: (val: string) => void;
  passportNumber: string;
  onChangePassportNumber: (val: string) => void;
  emergencyContact: string;
  onChangeEmergencyContact: (val: string) => void;
  hotelTier: string;
  onChangeHotelTier: (id: string) => void;
  selectedAddons: string[];
  onToggleAddon: (id: string) => void;
  specialNotes: string;
  onChangeSpecialNotes: (val: string) => void;
  acceptedTerms: boolean;
  onChangeAcceptedTerms: (accepted: boolean) => void;
  onNext: () => void;
  onBack: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

function formatDate(value: string) {
  return value
    ? new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "To be chosen";
}

export default function BookingForm(props: BookingFormProps) {
  const durationDays = Number.parseInt(props.trek.duration, 10) || 14;
  const endDate = props.departureDate ? new Date(`${props.departureDate}T00:00:00`) : null;
  if (endDate) endDate.setDate(endDate.getDate() + durationDays - 1);

  const submitStep = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (props.step < 3) props.onNext();
    else props.onSubmit(event);
  };

  return (
    <form onSubmit={submitStep} className="space-y-5 lg:col-span-8">
      {props.step === 1 && (
        <BookingStepDeparture
          selectedSlug={props.selectedSlug}
          onChangeSlug={props.onChangeSlug}
          tripType={props.tripType}
          onChangeTripType={props.onChangeTripType}
          departureDate={props.departureDate}
          onChangeDepartureDate={props.onChangeDepartureDate}
          travelers={props.travelers}
          onChangeTravelers={props.onChangeTravelers}
          durationDays={durationDays}
          formatDate={formatDate}
          endDate={endDate}
        />
      )}

      {props.step === 2 && (
        <BookingStepDetails
          fullName={props.fullName}
          onChangeFullName={props.onChangeFullName}
          email={props.email}
          onChangeEmail={props.onChangeEmail}
          phone={props.phone}
          onChangePhone={props.onChangePhone}
          country={props.country}
          onChangeCountry={props.onChangeCountry}
          passportNumber={props.passportNumber}
          onChangePassportNumber={props.onChangePassportNumber}
          emergencyContact={props.emergencyContact}
          onChangeEmergencyContact={props.onChangeEmergencyContact}
          hotelTier={props.hotelTier}
          onChangeHotelTier={props.onChangeHotelTier}
          selectedAddons={props.selectedAddons}
          onToggleAddon={props.onToggleAddon}
          specialNotes={props.specialNotes}
          onChangeSpecialNotes={props.onChangeSpecialNotes}
        />
      )}

      {props.step === 3 && (
        <BookingStepReview
          trek={props.trek}
          departureDate={props.departureDate}
          endDate={endDate}
          durationDays={durationDays}
          travelers={props.travelers}
          fullName={props.fullName}
          email={props.email}
          phone={props.phone}
          country={props.country}
          passportNumber={props.passportNumber}
          emergencyContact={props.emergencyContact}
          hotelTier={props.hotelTier}
          selectedAddons={props.selectedAddons}
          specialNotes={props.specialNotes}
          acceptedTerms={props.acceptedTerms}
          onChangeAcceptedTerms={props.onChangeAcceptedTerms}
          onBack={props.onBack}
          formatDate={formatDate}
        />
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {props.step > 1 ? (
          <Button type="button" variant="outline" onClick={props.onBack}>
            Back
          </Button>
        ) : (
          <span />
        )}
        {props.step < 3 ? (
          <Button
            type="submit"
            variant="primary"
            arrow
            disabled={props.step === 1 && !props.departureDate}
            className="w-full! sm:w-auto!"
          >
            {props.step === 1 ? "Continue to traveler details" : "Continue to review"}
          </Button>
        ) : (
          <Button type="submit" variant="primary" arrow className="w-full! sm:w-auto!">
            Send booking request
          </Button>
        )}
      </div>
    </form>
  );
}
