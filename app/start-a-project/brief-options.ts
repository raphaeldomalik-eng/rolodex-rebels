export const goalOptions = [
  "Launch my music",
  "Build my audience",
  "Improve my digital presence",
  "Sell more tickets",
  "Run a guest or industry campaign",
  "Promote on the ground",
  "Something else",
] as const;

export const budgetOptions = [
  "Still working it out",
  "Under £1,000",
  "£1,000–£2,500",
  "£2,500–£5,000",
  "£5,000–£10,000",
  "£10,000+",
] as const;

export const webServiceOptions = [
  "Business Websites",
  "E-commerce & Retail",
  "Bookings & Reservations",
  "Customer Management & Portals",
  "Custom Business Solutions",
  "Digital Marketing & Growth for a Rolodex-built website",
  "Hosting & Website Support for a Rolodex-built website",
  "Not sure yet",
] as const;

export type WebServiceOption = (typeof webServiceOptions)[number];

export const webServiceParamMap: Record<string, WebServiceOption> = {
  "business-websites": "Business Websites",
  ecommerce: "E-commerce & Retail",
  bookings: "Bookings & Reservations",
  "customer-portals": "Customer Management & Portals",
  "business-solutions": "Custom Business Solutions",
  "digital-growth": "Digital Marketing & Growth for a Rolodex-built website",
  "website-management": "Hosting & Website Support for a Rolodex-built website",
  "not-sure-yet": "Not sure yet",
};
