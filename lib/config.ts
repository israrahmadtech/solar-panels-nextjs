/**
 * Public site configuration for NRCS Solar System.
 * Values come from the client brief (refrences/about-client.txt).
 * No secrets belong in this file.
 */
export const siteConfig = {
  name: "NRCS Solar System",
  tagline: "Solar | Electrical | Electronics",
  owner: "Nazir Muhammad",
  description:
    "NRCS Solar System provides residential, commercial and industrial solar systems, electrical and electronics products, installation, maintenance and repair services across Pakistan, including Khyber Pakhtunkhwa.",
  phones: [
    { label: "0333-9988467", href: "tel:+923339988467" },
    { label: "0307-0520447", href: "tel:+923070520447" },
  ],
  // Form enquiries are emailed to this inbox via FormSubmit (formsubmit.co).
  // The first submission triggers a one-time activation email to this
  // address — click "Activate Form" in it once and delivery goes live.
  email: "nazirmuhammad64@gmail.com",
  formSubmitEndpoint: "https://formsubmit.co/ajax/nazirmuhammad64@gmail.com",
  address: {
    line: "Shop No. 5–6, Adnan Market, Near HBL Bank, Bara Bazar",
    area: "Bara Bazar, Khyber Pakhtunkhwa, Pakistan",
  },
  serviceArea: "Throughout Pakistan, including Khyber Pakhtunkhwa",
  facebookUrl: "https://www.facebook.com/profile.php?id=100067481920081",
  googleReviewsUrl: "https://share.google/9wZzBoVPmPDq0ODsN",
} as const;

