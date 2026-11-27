export const APPLICATION_STEPS: string[] = [
  "Visit the official Department of Immigration website.",
  "Open the online tourist visa application.",
  "Complete the application using the information shown on your passport.",
  "Select your intended visa duration and provide your travel details.",
  "Submit the application and save or print the confirmation receipt.",
  "Present your application confirmation, passport, and required documents at the immigration counter.",
  "Pay the applicable visa fee and proceed with immigration processing.",
];

export const NON_VOA_COUNTRIES: string[] = [
  "Nigeria",
  "Ghana",
  "Zimbabwe",
  "Swaziland (Eswatini)",
  "Cameroon",
  "Somalia",
  "Liberia",
  "Ethiopia",
  "Iraq",
  "Palestine",
  "Afghanistan",
  "Syria",
];

export const REQUIRED_DOCUMENTS: string[] = [
  "Original passport with at least six months of validity remaining.",
  "Completed online tourist visa application.",
  "Printed application confirmation or submission receipt.",
  "Recent passport-sized photograph, if required.",
  "Visa fee in an accepted payment method (USD cash or card).",
];

export const TOURIST_VISA_FEES = [
  { duration: "15 Days", fee: "$30" },
  { duration: "30 Days", fee: "$50" },
  { duration: "90 Days", fee: "$125" },
];

export const EXTENSION_FEES = [
  { type: "Minimum Extension – 15 Days", fee: "$45" },
  { type: "Each Additional Day", fee: "$3" },
  { type: "Overstay Fine", fee: "$5 per day" },
];

export const GRATIS_ELIGIBILITY: string[] = [
  "Children below 10 years of age.",
  "SAARC nationals, except Afghan nationals, visiting Nepal for the first time in a visa year, for up to 30 days.",
  "Non-Resident Nepalis (NRNs) holding eligible NRN cards.",
  "Chinese nationals under the applicable visa exemption arrangement.",
  "Eligible government officials from China, Brazil, Russia, and Thailand under reciprocal arrangements.",
];

export const VISA_IMPORTANT_INFO = [
  {
    title: "Passport validity",
    description:
      "Your passport must have at least six months of validity remaining when travelling.",
  },
  {
    title: "Visa validity",
    description:
      "A visa issued by a Nepalese diplomatic mission must generally be used within six months of its issue date. Your permitted stay begins from your arrival in Nepal.",
  },
  {
    title: "Non-refundable fees",
    description:
      "Visa fees are generally non-refundable once the visa has been issued.",
  },
  {
    title: "Visa extensions",
    description:
      "Apply before your existing visa expires to avoid overstay fines.",
  },
  {
    title: "Travel documents",
    description:
      "Passengers holding temporary travel documents or refugee travel documents should contact a Nepalese diplomatic mission before departure.",
  },
  {
    title: "Entry requirements",
    description:
      "Carry your passport, visa documentation, and relevant travel details throughout your journey.",
  },
];
