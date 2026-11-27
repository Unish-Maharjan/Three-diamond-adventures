import { Suspense } from "react";
import ContactSection from "@/components/contact/ContactSection";

export default function ContactPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <ContactSection />
      </Suspense>
    </main>
  );
}
