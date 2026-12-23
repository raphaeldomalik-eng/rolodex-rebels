export type FaqItem = {
  question: string;
  answer: string;
};

export type TitledCopy = {
  title: string;
  copy: string;
};

export type RelatedLink = {
  label: string;
  href: string;
};

export type WebDevNavItem = {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  serviceParam: string;
  priority?: boolean;
};

export const webDevNavItems: readonly WebDevNavItem[] = [
  {
    id: "RWD-01",
    label: "Web & Digital Solutions",
    shortLabel: "Overview",
    href: "/web-development",
    serviceParam: "not-sure-yet",
  },
  {
    id: "RWD-03",
    label: "E-commerce & Retail",
    shortLabel: "E-commerce & Retail",
    href: "/web-development/ecommerce",
    serviceParam: "ecommerce",
    priority: true,
  },
  {
    id: "RWD-04",
    label: "Bookings & Reservations",
    shortLabel: "Bookings & Reservations",
    href: "/web-development/bookings",
    serviceParam: "bookings",
    priority: true,
  },
  {
    id: "RWD-02",
    label: "Business Websites",
    shortLabel: "Business Websites",
    href: "/web-development/business-websites",
    serviceParam: "business-websites",
  },
  {
    id: "RWD-05",
    label: "Customer Management & Portals",
    shortLabel: "Customer Portals",
    href: "/web-development/customer-portals",
    serviceParam: "customer-portals",
  },
  {
    id: "RWD-06",
    label: "Custom Business Solutions",
    shortLabel: "Business Solutions",
    href: "/web-development/business-solutions",
    serviceParam: "business-solutions",
  },
  {
    id: "RWD-07",
    label: "Digital Marketing & Growth",
    shortLabel: "Digital Growth",
    href: "/web-development/digital-growth",
    serviceParam: "digital-growth",
  },
  {
    id: "RWD-08",
    label: "Website Management & Support",
    shortLabel: "Website Support",
    href: "/web-development/website-management",
    serviceParam: "website-management",
  },
] as const;

export function discussProjectHref(serviceParam: string) {
  return `/start-a-project?service=${encodeURIComponent(serviceParam)}#project-brief`;
}

export const rwd01 = {
  id: "RWD-01",
  path: "/web-development",
  serviceParam: "not-sure-yet",
  seoTitle: "Bespoke Web Development & Digital Solutions | Rolodex Rebels",
  metaDescription:
    "Bespoke business websites, e-commerce, booking systems, customer portals and digital integrations designed around the way your business works.",
  eyebrow: "Web & Digital Solutions",
  h1: "Bespoke Web Development & Digital Solutions",
  supportingHeadline: "Websites that do more than look good.",
  intro: [
    "Looking for a web development partner who can do more than design a website? Rolodex Rebels develops bespoke websites and connected digital solutions for businesses that need to attract customers, sell online, manage bookings or improve the way their digital services work.",
    "Your website should be one of the most useful parts of your business. It should make it easy for people to discover what you do, buy what you sell, book your services and get in touch. Behind the scenes, it should give your team the tools and information they need to manage that activity.",
    "We bring creative design, web development and digital marketing together so the public website and the processes behind it serve the same business objectives.",
  ],
  heroImage: "/web-dev/hub-hero.jpg",
  heroImageAlt:
    "Independent business owner working at an architectural studio desk with a laptop and smartphone in natural daylight",
  heroCaption: "Bespoke web development & connected digital solutions",
  workingTogether: {
    heading: "Your website. Your business. Working together.",
    paragraphs: [
      "A great website is not just about what visitors see. It is about what happens next. Does an enquiry reach the right person? Can a customer find the product they want? Can someone check availability before contacting you? Can your team keep the site up to date without requesting every small change?",
      "We look at the complete customer journey, not just the individual pages. That means understanding what you sell, how your team operates, where customer requests go, which systems you already use and what information helps you make better decisions.",
    ],
  },
  servicesHeading: "What we can build for your business",
  featuredServices: [
    {
      number: "01",
      title: "E-commerce & Retail",
      tagline: "Sell online with confidence.",
      copy: "Branded storefronts, product catalogues, shopping experiences, checkout, order management and appropriate stock, payment and retail integrations.",
      ctaLabel: "Explore E-commerce",
      href: "/web-development/ecommerce",
      highlights: ["Branded storefronts", "Catalogue & variants", "Checkout & fulfilment", "Stock & POS options"],
    },
    {
      number: "02",
      title: "Bookings & Reservations",
      tagline: "Make it easier to book.",
      copy: "Customer enquiries, availability calendars, appointments, reservations, quotations and operational scheduling designed for the services or resources you manage.",
      ctaLabel: "Explore Bookings",
      href: "/web-development/bookings",
      highlights: ["Availability calendars", "Structured enquiries", "Quotations & holds", "Staff scheduling"],
    },
  ],
  otherServices: [
    {
      number: "03",
      title: "Business Websites",
      tagline: "Make the right first impression.",
      copy: "Individually designed, responsive websites with clear service information, content management, media, portfolios, search-ready pages and purposeful enquiry journeys.",
      ctaLabel: "Explore Business Websites",
      href: "/web-development/business-websites",
    },
    {
      number: "04",
      title: "Customer Management & Portals",
      tagline: "Build stronger customer relationships.",
      copy: "Secure accounts, customer records, requests, memberships, communication tools and personalised access to the information customers need.",
      ctaLabel: "Explore Customer Portals",
      href: "/web-development/customer-portals",
    },
    {
      number: "05",
      title: "Custom Business Solutions",
      tagline: "Connect the way you work.",
      copy: "Tailored website functionality, integrations and workflows that can connect bookings, sales, customer information, inventory and existing business systems.",
      ctaLabel: "Explore Custom Business Solutions",
      href: "/web-development/business-solutions",
    },
    {
      number: "06",
      title: "Digital Marketing & Growth",
      tagline: "Understand what works.",
      copy: "Campaign pages, search visibility, audience engagement, website analytics and practical recommendations for improving your digital performance.",
      ctaLabel: "Explore Digital Growth",
      href: "/web-development/digital-growth",
    },
    {
      number: "07",
      title: "Website Management & Support",
      tagline: "Keep moving after launch.",
      copy: "Optional hosting, updates, ongoing maintenance, content support, monitoring and performance reviews.",
      ctaLabel: "Explore Website Support",
      href: "/web-development/website-management",
    },
  ],
  businessTypesHeading: "Built for different types of businesses",
  businessTypes: [
    {
      title: "Service businesses",
      copy: "Present your services, qualify enquiries and make it easier for new customers to arrange a consultation or appointment.",
    },
    {
      title: "Retailers and brands",
      copy: "Showcase products, let customers shop online and connect the storefront to the systems that help you manage orders and stock.",
    },
    {
      title: "Studios, spaces and equipment hire",
      copy: "Make availability, pricing requests and bookings easier to manage, while keeping customers informed.",
    },
    {
      title: "Hospitality, training and experiences",
      copy: "Give customers a clear way to discover what's available, register, reserve or book an experience, with the appropriate operational tools behind it.",
    },
    {
      title: "Businesses with more complex requirements",
      copy: "Create a secure portal or integrate existing software around a specific customer or staff workflow rather than buying a one-size-fits-all solution.",
    },
  ] satisfies TitledCopy[],
  illustrativeJourney: {
    heading: "See what a connected website can do",
    label: "Illustrative journey: a studio hire business",
    steps: [
      "A potential customer discovers the studio through search or a campaign.",
      "They explore the facilities, view available time slots and submit their requirements.",
      "The team receives a structured enquiry, checks availability and prepares a quotation.",
      "Once the agreed terms are accepted, the reservation can be recorded in the operational schedule.",
      "With the appropriate analytics connected, the business can understand which sources and pages generate valuable enquiries.",
    ],
    closing:
      "The website becomes part of the way the business attracts customers and manages work. The exact booking, confirmation and payment steps are designed for the individual business.",
  },
  uniqueDesign: {
    heading: "Unique design. Practical functionality.",
    paragraphs: [
      "No two businesses are the same. Your website should reflect your identity, your audience and your priorities. Behind that design, we select the content, commerce, booking, communication and reporting capabilities that fit your requirements. We can work with suitable existing systems rather than replacing them unnecessarily.",
      "Start with the functionality you need now and plan for what may be useful later. You do not need to commission every feature at once.",
    ],
  },
  howWeWork: {
    heading: "How we work with you",
    steps: [
      {
        title: "Understand",
        copy: "Tell us what your business does, who you want to reach and what you want visitors to be able to do.",
      },
      {
        title: "Design",
        copy: "We establish the customer journey, visual direction, content structure and required functionality.",
      },
      {
        title: "Build and connect",
        copy: "We develop the website and agree suitable integrations, content management and enquiry or transaction workflows.",
      },
      {
        title: "Launch",
        copy: "We test the agreed journeys, prepare your content and plan the launch around your business.",
      },
      {
        title: "Support and grow",
        copy: "If you need ongoing support, we can agree a separate website management or digital growth service.",
      },
    ] satisfies TitledCopy[],
  },
  faqsHeading: "Frequently asked questions about bespoke web development",
  faqs: [
    {
      question: "What is bespoke web development?",
      answer:
        "It means designing and developing a website around your brand, customers and business requirements. It can include a straightforward company website or more specialised features, such as a store, booking experience, customer portal or integration with existing systems.",
    },
    {
      question: "Do you work with businesses outside music?",
      answer:
        "Yes. Our Web & Digital Solutions service is for businesses that need a useful digital presence, from professional services and independent retailers to hire, training and hospitality businesses. We establish the requirements for each project rather than assuming a single industry workflow.",
    },
    {
      question: "Can I start with a simple website and add features later?",
      answer:
        "Yes. We can plan a first release around the pages and functionality you need now, with a design and architecture that considers agreed future requirements. More specialised features and integrations can be scoped separately.",
    },
    {
      question: "How much does a bespoke website cost?",
      answer:
        "The cost depends on the design, number and type of pages, content, functionality, integrations and ongoing support you need. We establish the scope before agreeing an estimate, so you know what you are commissioning.",
    },
    {
      question: "Can you work with our existing website and software?",
      answer:
        "We can assess your current setup and recommend what to retain, improve, connect or replace. The feasibility of integrations depends on the available interfaces, permissions and technical condition of the systems.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Ready to build something that works for your business?",
    copy: "You don't need to have a complete technical specification. Tell us what you are trying to achieve, what you have today and what is not working as well as you would like. We'll use that conversation to establish the right scope for your project.",
  },
};

export const rwd02 = {
  id: "RWD-02",
  path: "/web-development/business-websites",
  serviceParam: "business-websites",
  seoTitle: "Custom Business Website Design & Development | Rolodex Rebels",
  metaDescription:
    "Business website design and development with editable CMS content, responsive layouts, portfolios, enquiry forms and search-ready service pages.",
  eyebrow: "Web & Digital Solutions / Business Websites",
  h1: "Custom Business Website Design & Development",
  supportingHeadline: "A website as individual as your business.",
  intro: [
    "We design and develop custom business websites for independent businesses, professional service firms and established companies that need a distinctive, easy-to-use online presence. If you need a new website, a redesign or an editable content management system (CMS), we plan the site around the way your customers discover and contact you.",
    "Your website is often the first place a potential customer gets to know you. It should tell your story clearly, establish confidence in what you do and make the next step effortless.",
  ],
  heroImage: "/web-dev/business-websites.jpg",
  heroImageAlt:
    "Design and architecture studio colleagues reviewing printed brand layouts and material swatches on a timber worktable",
  heroCaption: "Bespoke design, editable CMS & search-ready pages",
  chooseYou: {
    heading: "Give people a reason to choose you",
    paragraphs: [
      "Customers want to understand what makes your business different, see the quality of your work and know how to take the next step. An outdated site, unclear service information or a difficult mobile experience can get in the way of all three.",
      "We organise your website around the questions customers actually ask. What do you offer? Who do you help? What does your work look like? How can they buy, book or get in touch? Your design, content and calls to action should lead naturally from one question to the next.",
    ],
  },
  capabilitiesHeading: "Design and functionality that work together",
  capabilities: [
    {
      title: "Bespoke brand and responsive design",
      copy: "An original website designed around your business identity, with layouts that work across phones, tablets and desktops. Thoughtful navigation, readable content, accessible controls and clear ways to take action.",
    },
    {
      title: "Company and service pages",
      copy: "Tell your story, introduce your team, explain services and packages, and guide visitors towards the right contact or enquiry. Build distinct, useful pages rather than forcing everything into a single homepage.",
    },
    {
      title: "Portfolios, projects and case studies",
      copy: "Showcase approved images, completed work, examples and the details that help people understand your expertise. Create structured project collections where the business needs to publish work regularly, and make customer-facing galleries and downloads easy to find.",
    },
    {
      title: "Editable content",
      copy: "We can provide an appropriate visual content management experience for agreed areas of the site, such as headlines, descriptions, service information, images, news and featured content. Preview and approve updates before publishing where the project includes that workflow, with version history and recovery options where supported. Your team can manage designated content without having to edit website code or dismantle the design.",
    },
    {
      title: "Media and digital assets",
      copy: "Organise your approved photography, graphics, videos and downloadable materials in a managed media workflow. Use relevant, optimised assets, with useful descriptions and accessible image text, rather than relying on uncontrolled links to third-party websites.",
    },
    {
      title: "News, blogs and resources",
      copy: "Publish updates, guides and articles that give customers a reason to return and help search engines understand your expertise. We can design category views, searchable content or resource directories where these are useful to your audience.",
    },
    {
      title: "Enquiries and lead capture",
      copy: "Create clear contact forms, service-specific questions, calls to action and appropriate confirmation messages. Where required, connect submissions to a structured customer inbox or your existing customer management system, instead of relying solely on a general mailbox.",
    },
    {
      title: "Search and performance foundations",
      copy: "Descriptive page titles, relevant content, sensible URL structure, navigation, mobile usability, optimised media and technical search setup. Agree how to measure important actions such as enquiries, calls, bookings or product interest when suitable analytics and consent mechanisms are in place.",
    },
  ] satisfies TitledCopy[],
  newOrBetter: {
    heading: "A new website or a better version of the one you have",
    options: [
      {
        title: "Starting from scratch?",
        copy: "We can help establish the website structure, design and essential content, even if you are still deciding what functionality you need.",
      },
      {
        title: "Replacing an existing website?",
        copy: "We review its useful content, existing pages, search visibility, customer journeys and technical dependencies. We agree which pages and assets should be retained, rewritten, moved or redirected, and plan the transition to avoid unnecessary disruption. Migration of domains, content or third-party systems is scoped before launch.",
      },
    ] satisfies TitledCopy[],
  },
  growWithYou: {
    heading: "A website that can grow with you",
    intro:
      "Start with a clear online presence. Add a store, booking forms, a client portal, campaign pages or integrated business features as demand grows, where they fit the agreed architecture.",
    journeyLabel: "Illustrative journey: a professional services firm",
    journeyCopy:
      "A visitor searches for a service, arrives on a focused service page, reviews a representative project and submits a consultation enquiry. The firm's team receives the relevant details, follows up and can assess which pages and marketing sources are generating interest when measurement is available. The team can keep agreed service descriptions and project content current without redesigning the website every time.",
  },
  approach: {
    heading: "A practical approach to your project",
    paragraphs: [
      "We begin with your brand, audience, current website and objectives. Together we agree the page structure, content responsibilities, editing and enquiry needs, integrations and launch requirements. We then design, develop and test the customer journeys that matter to your business.",
      "Once your website is ready, ongoing updates, monitoring and growth services can be agreed separately. The website should meet your needs today without committing you to functionality you do not need.",
    ],
  },
  related: [
    { label: "Bookings & Reservations", href: "/web-development/bookings" },
    { label: "Customer Management & Portals", href: "/web-development/customer-portals" },
    { label: "Digital Marketing & Growth", href: "/web-development/digital-growth" },
    { label: "Website Management & Support", href: "/web-development/website-management" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about business website design",
  faqs: [
    {
      question: "Can you design a website for a small business?",
      answer:
        "Yes. We can focus on the essential pages, content, mobile experience and enquiries your business needs to begin with. More complex features can be added when they have a clear purpose.",
    },
    {
      question: "Will I be able to edit my own website?",
      answer:
        "We can include a CMS for agreed areas such as service text, project images, news and featured content. We define which content your team can edit, who can publish it and what changes require development support.",
    },
    {
      question: "Can you redesign my existing company website?",
      answer:
        "Yes. We can review the current content, design, navigation, functionality and search visibility. We plan how useful pages, domains, links and content will be retained or migrated before launch.",
    },
    {
      question: "Will my website be suitable for search engines and mobile devices?",
      answer:
        "We build search-friendly page structures, relevant metadata and responsive layouts into the agreed project. Search rankings depend on many factors, so ongoing SEO and performance improvement are separate considerations.",
    },
    {
      question: "Can my website generate and manage enquiries?",
      answer:
        "We can design contact and service-specific enquiry forms and connect them to the agreed inbox or customer management workflow. We also agree ways to measure successful submissions where suitable analytics are available.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Let's create a website that makes your business easier to discover and work with.",
    copy: "Tell us about your business, what you want your website to achieve and whether you are starting fresh or replacing an existing site.",
  },
};

export const rwd03 = {
  id: "RWD-03",
  path: "/web-development/ecommerce",
  serviceParam: "ecommerce",
  seoTitle: "E-commerce Website Development & Online Stores | Rolodex Rebels",
  metaDescription:
    "Bespoke e-commerce website development: branded online shops, product catalogues, checkout, orders, click and collect and optional POS and stock integrations.",
  eyebrow: "Web & Digital Solutions / E-commerce & Retail",
  h1: "E-commerce Website Development & Online Stores",
  supportingHeadline: "Make shopping online feel like your brand.",
  intro: [
    "We develop bespoke e-commerce websites and branded online shops for retailers, product brands and businesses that sell services, digital products or experiences. From a first online store to a more connected retail website, we plan the shopping experience, product catalogue, checkout and operational integrations around how you sell.",
    "A successful store needs more than attractive product pages. Customers need to find what they want, understand what they are buying, know the price and availability, and complete their purchase with confidence. Your team needs a reliable way to look after products, orders, payments and fulfilment.",
  ],
  heroImage: "/web-dev/ecommerce-retail.jpg",
  heroImageAlt:
    "Independent British retail workspace preparing curated homeware and artisan products in minimalist kraft packaging on a stone counter",
  heroCaption: "Branded online stores, catalogues & retail operations",
  capabilitiesHeading: "Create an online shopping experience that works",
  capabilities: [
    {
      title: "Branded storefronts",
      copy: "Express your brand across home, category, collection and product pages. Make browsing intuitive, with clear navigation, product imagery, useful descriptions and a mobile-friendly purchase journey.",
    },
    {
      title: "Product catalogues and collections",
      copy: "Organise products into categories and collections, with searchable or filterable listings where appropriate. Manage names, descriptions, images, prices, options and variants such as size, colour or pack size. Consider related products and featured collections as part of the merchandising plan.",
    },
    {
      title: "Shopping and checkout",
      copy: "Design a clear journey from product selection to basket and checkout. Integrate a suitable payment and commerce provider that meets the agreed business, security and customer requirements. The chosen checkout solution determines supported payment methods, currencies and tax handling.",
    },
    {
      title: "Stock and availability",
      copy: "Display meaningful availability states, such as in stock, unavailable or made to order, where supported by the chosen catalogue and stock systems. We can scope integration with existing inventory management to help keep website availability aligned with operational stock records.",
    },
    {
      title: "Orders and fulfilment",
      copy: "Plan order confirmations, order records, preparation, despatch or collection and customer updates. Where needed, connect the storefront to existing order management or fulfilment services. Returns, refunds, delivery pricing and shipping providers are specified according to your business model.",
    },
    {
      title: "Customer accounts",
      copy: "Offer a suitable account experience for customers who need to see their orders, update their information or access agreed benefits. Guest checkout, account requirements and access are determined by the chosen commerce solution and customer journey.",
    },
    {
      title: "Promotions and merchandising",
      copy: "Use campaign pages, featured collections, promotional pricing or supported discount options to introduce products and encourage purchase. Combine a store with consented customer communications and product launch campaigns where appropriate.",
    },
    {
      title: "Store content and media",
      copy: "Maintain product photography, descriptions, featured products and editorial content through an appropriate catalogue and content management experience. Preview and controlled publication can be included where the chosen system supports it.",
    },
  ] satisfies TitledCopy[],
  operations: {
    heading: "Connect online sales to the rest of your operation",
    intro:
      "For businesses that also sell in person, the website can be part of a wider retail journey. Depending on the systems you use and the project's integration scope, we can explore:",
    points: [
      "Inventory and stock availability across locations.",
      "Point of sale and in-store or counter sales connections.",
      "Product catalogues, supplier and purchasing systems.",
      "Click and collect, delivery, fulfilment and customer notifications, where supported.",
      "Order reporting, reconciliation and authorised business-system exports.",
    ],
    closing:
      "These connections are designed around the established systems that own the records. We agree which system is responsible for stock, orders and payment status, and how information should flow between them. We do not suggest replacing a working commerce operation without a good business reason.",
  },
  moreThanPhysical: {
    heading: "More than physical products",
    intro: "The right e-commerce experience depends on what you sell.",
    items: [
      {
        title: "Retail and direct-to-consumer brands",
        copy: "Clothing, accessories, gifts, homeware, specialist products and curated collections.",
      },
      {
        title: "Food and hospitality",
        copy: "Menus, order-ahead experiences, collection or delivery options, subject to the relevant ordering and fulfilment arrangements.",
      },
      {
        title: "Professional services and training",
        copy: "Clearly defined service packages, courses and registrations, with a purchase or enquiry process suited to how the service is delivered.",
      },
      {
        title: "Digital products and creators",
        copy: "Product information, appropriate payment and authorised access or delivery of digital materials.",
      },
      {
        title: "Experiences, attractions and workshops",
        copy: "Booking, registration or ticket purchase journeys using suitable reservations or ticketing services. Depending on the provider and your requirements, plan capacity, ticket or registration confirmations, check-in and admissions.",
      },
      {
        title: "Membership businesses",
        copy: "Where a supported membership and billing solution is appropriate, connect the join or purchase journey to a suitable member experience.",
      },
    ] satisfies TitledCopy[],
  },
  illustrativeJourney: {
    heading: "From discovery to fulfilment",
    label: "Illustrative journey: an independent retail brand",
    copy: "A customer discovers a collection through a campaign, filters the catalogue, selects a product option and completes checkout with the chosen payment provider. The business receives the confirmed order, prepares it for despatch or collection and provides the customer with the relevant updates. Where the integration has been agreed, stock and reporting can reflect the order through the business systems responsible for those records.",
    note: "This is the journey we design around. The exact checkout, order and stock functionality depends on the selected commerce platform and integrations.",
    stages: [
      { step: "01", title: "Discovery", detail: "Customer lands on a collection from search or a campaign" },
      { step: "02", title: "Catalogue & Options", detail: "Filters products, checks availability and chooses a variant" },
      { step: "03", title: "Checkout", detail: "Completes purchase through the chosen payment provider" },
      { step: "04", title: "Order & Fulfilment", detail: "Team prepares despatch or click-and-collect and sends updates" },
      { step: "05", title: "Stock & Reporting", detail: "Agreed systems reflect the confirmed order record" },
    ],
  },
  performance: {
    heading: "Know how your store is performing",
    paragraphs: [
      "With appropriate measurement in place, we can help you understand which products and landing pages attract attention, where customers drop out of the purchase journey, which campaigns generate confirmed sales where attribution is available, and where the shopping experience can be improved.",
      "Our digital growth service can support your store through search visibility, product content, campaigns and regular performance reviews. A click or checkout attempt is not the same thing as a completed sale; reporting should reflect what the connected sources can establish.",
    ],
  },
  related: [
    { label: "Bookings & Reservations", href: "/web-development/bookings" },
    { label: "Customer Management & Portals", href: "/web-development/customer-portals" },
    { label: "Custom Business Solutions", href: "/web-development/business-solutions" },
    { label: "Digital Marketing & Growth", href: "/web-development/digital-growth" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about e-commerce websites",
  faqs: [
    {
      question: "Can you build an online shop for my business?",
      answer:
        "Yes. We can scope a branded storefront, product catalogue, basket, checkout and order and fulfilment experience. The suitable commerce platform and payment provider depend on what you sell and how you operate.",
    },
    {
      question: "Can my online store connect to my stock and point of sale system?",
      answer:
        "We can assess integration with existing inventory and POS systems, including product records, stock availability and order information. We first confirm which system owns each record and whether it offers suitable supported interfaces.",
    },
    {
      question: "Can I offer click and collect as well as delivery?",
      answer:
        "Where your commerce platform and operating process support it, we can design a collection option alongside despatch or delivery. Collection locations, availability, order preparation and customer notifications are agreed as part of the scope.",
    },
    {
      question: "Can I manage products, prices and promotions myself?",
      answer:
        "An appropriate catalogue management experience can let authorised staff manage agreed product descriptions, images, variants, prices and supported promotional options. The exact editing controls depend on the system selected.",
    },
    {
      question: "Can you sell digital products, services or tickets online?",
      answer:
        "We can design purchase or registration journeys for these offerings using appropriate commerce, access or ticketing services. Delivery, entitlements, capacity and payment requirements are assessed separately from physical product fulfilment.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Let's talk about what you want to sell.",
    copy: "Tell us about your products or services, catalogue size, existing stock and order systems, payment requirements and how customers receive what they buy. We'll help define the right storefront, checkout and operational connections for your project.",
  },
};

export const rwd04 = {
  id: "RWD-04",
  path: "/web-development/bookings",
  serviceParam: "bookings",
  seoTitle: "Online Booking & Reservation Systems | Rolodex Rebels",
  metaDescription:
    "Custom online booking systems for appointments, space and equipment hire, classes and reservations, with availability, enquiries, quotations and scheduling.",
  eyebrow: "Web & Digital Solutions / Bookings & Reservations",
  h1: "Online Booking & Reservation Systems",
  supportingHeadline: "Make it easier to book. Make it easier to manage.",
  intro: [
    "We develop online booking and reservation systems for businesses that sell time, services, spaces or equipment. From an appointment calendar to a quotation-led hire or venue booking website, we design the customer experience and the staff scheduling process around the same agreed availability and confirmation rules.",
    "If bookings are scattered between email, phone calls, calendars and spreadsheets, it can become difficult to know who is waiting for a reply, what is available and which reservations are confirmed. Your website can help bring structure to that process.",
  ],
  heroImage: "/web-dev/bookings-studio.jpg",
  heroImageAlt:
    "Contemporary London photography and creative hire studio with lighting stands, backdrop and acoustic timber panels ready for a booking",
  heroCaption: "Availability, enquiries, quotations & scheduling",
  firstEnquiry: {
    heading: "From someone's first enquiry to a confirmed booking",
    paragraphs: [
      "Some businesses want customers to request an appointment that staff confirm. Others need quotations, provisional holds or more detailed requirements before they can accept a booking. Some use a suitable online booking provider for immediate confirmation.",
      "We help identify the right model for your business. Every step should tell customers what has happened and what comes next, without confusing a request or temporary hold with a confirmed reservation.",
    ],
  },
  capabilitiesHeading: "Booking capabilities shaped around your business",
  capabilities: [
    {
      title: "Branded enquiry and booking forms",
      copy: "Ask the questions your team actually needs, whether that is the service, preferred date, duration, number of guests or participants, location or specific requirements. Forms can be tailored to a service and connected to an agreed enquiry workflow.",
    },
    {
      title: "Availability calendars",
      copy: "Present available times, rooms, staff capacity or equipment where supported by the scheduling system. Let customers see appropriate availability without revealing private details about other bookings.",
    },
    {
      title: "Resource and schedule management",
      copy: "Plan the resources you need to deliver each booking, including spaces, staff, equipment, duration, opening hours and agreed buffers between services. Design conflict handling around your scheduling rules to reduce the risk of overlapping reservations.",
    },
    {
      title: "Enquiry inbox and follow-up",
      copy: "Bring structured booking requests into an appropriate work inbox, with status, follow-up ownership and customer details. Help your team identify new requests, outstanding work and what needs attention.",
    },
    {
      title: "Quotations and options",
      copy: "For services that must be priced individually, use a quotation workflow that can capture requirements, options and agreed revisions. Distinguish a quoted service from an accepted booking and keep the relevant details together.",
    },
    {
      title: "Provisional holds and confirmations",
      copy: "Where the operating model calls for it, reserve a suitable time or resource provisionally while the customer considers a quotation. Apply agreed hold-expiry, confirmation, amendment or cancellation rules. Instant booking and online deposits are separate requirements, not assumptions.",
    },
    {
      title: "Customer records and booking history",
      copy: "Connect requests and agreed bookings to appropriate customer records, so staff can understand enquiries and previous activity without searching through unrelated correspondence.",
    },
    {
      title: "Communications and reminders",
      copy: "Plan acknowledgements, booking confirmations, changes and reminders with an appropriate communication integration. Agree which messages are automatic, who receives them and which actions require a member of staff.",
    },
    {
      title: "Operational visibility",
      copy: "Give staff the appropriate schedule and work views for upcoming activity. Where supported, reporting can help explain demand, booking volumes, enquiry conversion and resource utilisation, along with their data coverage.",
    },
  ] satisfies TitledCopy[],
  whoCanBenefitHeading: "Who can benefit?",
  whoCanBenefit: [
    {
      title: "Health, beauty and wellness businesses",
      copy: "Appointment requests, service selection and availability based on appropriate scheduling and privacy requirements.",
    },
    {
      title: "Photography, recording and creative studios",
      copy: "Space hire, project enquiries, time slots, quotations and booking confirmations.",
    },
    {
      title: "Equipment and resource hire",
      copy: "Availability, hire periods, item/resource selection and quotation-based reservations.",
    },
    {
      title: "Fitness and training providers",
      copy: "Class schedules, registrations and capacity management with a suitable booking or ticketing service.",
    },
    {
      title: "Professional services",
      copy: "Consultation requests, appointment scheduling and customer follow-up.",
    },
    {
      title: "Hospitality and venues",
      copy: "Space bookings, group enquiries, reservations and service requirements.",
    },
  ] satisfies TitledCopy[],
  illustrativeJourney: {
    heading: "A booking workflow that reflects your business",
    label: "Illustrative journey: an equipment hire business",
    steps: [
      "A customer browses equipment options and submits the dates and requirements that matter to them.",
      "The team sees a structured request and checks resource availability and existing reservations.",
      "A quotation is prepared, and the relevant equipment may be held provisionally under the agreed rules.",
      "When the customer accepts and any required terms are satisfied, the booking can be confirmed and reflected in the team's schedule.",
      "The business can manage changes, prepare the hire and communicate with the customer through the agreed workflow.",
    ],
    note: "This example illustrates a quotation-led model. An appointment business might instead offer a simpler available-slot request, while an attraction could use a ticketing or reservation provider for immediate purchase.",
  },
  connectBookings: {
    heading: "Connect bookings with the rest of your business",
    paragraphs: [
      "We can explore appropriate links between booking requests, customer records, payments or deposits, calendars, service delivery and performance reporting. Before agreeing the integration, we establish who controls the availability record, what counts as a confirmed booking, what information can be shown publicly, and how cancellations or changes should be handled.",
      "Start with a website enquiry and scheduling experience, or discuss a more connected workflow as part of your project.",
    ],
  },
  related: [
    { label: "Business Websites", href: "/web-development/business-websites" },
    { label: "Customer Management & Portals", href: "/web-development/customer-portals" },
    { label: "E-commerce & Retail", href: "/web-development/ecommerce" },
    { label: "Custom Business Solutions", href: "/web-development/business-solutions" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about online booking systems",
  faqs: [
    {
      question: "Can customers check availability and book through my website?",
      answer:
        "We can provide a customer-facing availability or booking journey, depending on the scheduling system. Businesses can choose a request-and-confirm model or scope an immediate confirmation journey with a suitable booking provider.",
    },
    {
      question: "Can I take booking enquiries and issue quotations instead of accepting instant bookings?",
      answer:
        "Yes. A quotation-led workflow can capture the customer's requirements, check resource availability, record options and revisions, and confirm the booking once the agreed conditions are met.",
    },
    {
      question: "Can one booking system manage multiple rooms, staff or equipment items?",
      answer:
        "We can scope resource-specific availability, duration, capacity and scheduling rules. The project defines how conflicts, provisional holds, buffers and cancellations are handled by the responsible scheduling system.",
    },
    {
      question: "Can customers pay a deposit when booking?",
      answer:
        "A deposit or online payment may be included through a suitable provider. Payment timing, confirmation rules, refunds and cancellations need to be agreed; a submitted request must not be presented as a confirmed booking.",
    },
    {
      question: "Can a booking system help my team manage reminders and schedules?",
      answer:
        "We can scope staff schedule views, structured request management and relevant notifications or reminders through agreed integrations. Access and communication rules depend on your business process.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Tell us how bookings work in your business.",
    copy: "What do you book? How many people or resources are involved? How do you confirm availability and manage requests today? Tell us what you want customers and staff to be able to do, and we can discuss the right solution.",
  },
};

export const rwd05 = {
  id: "RWD-05",
  path: "/web-development/customer-portals",
  serviceParam: "customer-portals",
  seoTitle: "Custom Customer Portals & Client Management | Rolodex Rebels",
  metaDescription:
    "Bespoke customer and client portals, secure accounts, enquiry management, membership resources, order history and integrated customer workflows.",
  eyebrow: "Web & Digital Solutions / Customer Management & Portals",
  h1: "Custom Customer Portals & Client Management",
  supportingHeadline: "Build better relationships beyond the first enquiry.",
  intro: [
    "We develop custom customer portals and client management experiences for businesses that want to give customers a useful signed-in space. Whether you need structured enquiry management, client accounts, member resources or access to service and order information, we design the experience around the information your customers and staff are authorised to use.",
    "Customers often need more than a public website. They may need to submit a request, check the progress of a service, access a document, update their details or return to information you have shared with them. Your team may need to see the relevant customer history and keep track of what needs to happen next.",
  ],
  heroImage: "/web-dev/customer-portals.jpg",
  heroImageAlt:
    "Professional services consultant and client discussing a project at an oak table in a bright modern London office",
  heroCaption: "Signed-in accounts, client resources & role permissions",
  moreUseful: {
    heading: "Make every customer interaction more useful",
    paragraphs: [
      "When important information is scattered across inboxes, spreadsheets and disconnected tools, customers can find themselves repeating details they have already provided. Your team may spend time locating correspondence or checking the progress of a request.",
      "A well-designed customer experience brings the right information and actions together. Customers should know how to make a request, where to find the information they need and what happens next. Staff should have a practical way to manage the work behind those interactions.",
    ],
  },
  capabilitiesHeading: "Customer-facing and staff-facing capabilities",
  capabilities: [
    {
      title: "Customer and contact records",
      copy: "Organise the customer information your business genuinely needs, such as contact details, company relationships, enquiry history and agreed service activity. Design around appropriate access, consent and retention requirements rather than collecting information without a clear purpose.",
    },
    {
      title: "Enquiry and request management",
      copy: "Capture structured enquiries from your website and direct them to the agreed team or workflow. Include categories, status, follow-up responsibilities and relevant customer context where required, so your team can see which requests need attention.",
    },
    {
      title: "Secure customer accounts",
      copy: "Give customers a suitable signed-in space, using an agreed authentication and account-recovery approach. Show information relevant to that individual or organisation, with appropriate account and staff permissions.",
    },
    {
      title: "Service and order information",
      copy: "Depending on the systems involved, a portal can provide information about a customer's submitted requests, bookings, agreed services, order history or progress. Present accurate status from the responsible system, rather than asking customers to interpret an internal workflow.",
    },
    {
      title: "Documents and resources",
      copy: "Make appropriate documents, guides, quotations, downloads or other agreed materials available to authorised customers. Design access and publication controls around what each customer is entitled to see.",
    },
    {
      title: "Membership and exclusive experiences",
      copy: "Explore member registration, restricted content, account-based resources and tailored benefits. The appropriate membership, entitlement, renewal or payment service is selected according to the project rather than assumed to be available in every portal.",
    },
    {
      title: "Communication and engagement",
      copy: "Connect relevant acknowledgements, customer updates and opted-in communications to approved sending channels. Keep service information separate from marketing preferences so customers have a clear experience.",
    },
    {
      title: "Staff and organisation access",
      copy: "Define the roles staff need to manage content, customers, enquiries or authorised reports. Staff who need one part of the system should not automatically be able to access unrelated customer or financial information.",
    },
  ] satisfies TitledCopy[],
  portalJourney: {
    heading: "A portal that reflects your customer journey",
    intro:
      "The right solution could be a straightforward account area, a client service portal, a member resource website or a specialist customer experience connected to your existing systems.",
    label: "Illustrative journey: a training provider",
    copy: "A customer discovers a course on the public website, submits an enquiry or registers through the agreed system. Once the appropriate account or access entitlement is established, they can sign in to see the information they are permitted to access, such as their course details, resources or communications. The training team can track relevant enquiries and follow-up activity within its authorised workflow.",
    closing:
      "The benefit is not another login screen. It is a digital service that is easier to use from the first interaction through to the customer's ongoing relationship with the business.",
  },
  connectWithoutRebuilding: {
    heading: "Connect the experience without rebuilding your business systems",
    paragraphs: [
      "If you already have customer management, booking, membership, commerce or document systems, we explore how the website or portal can work with them. We establish which records and operations the existing systems own, which data can be displayed and which actions should be available to customers or staff.",
      "A portal is a separate level of functionality from a public marketing website. Its permissions, information, integrations and ongoing support are agreed and tested as part of the individual project.",
    ],
  },
  related: [
    { label: "Bookings & Reservations", href: "/web-development/bookings" },
    { label: "E-commerce & Retail", href: "/web-development/ecommerce" },
    { label: "Custom Business Solutions", href: "/web-development/business-solutions" },
    { label: "Digital Marketing & Growth", href: "/web-development/digital-growth" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about customer portals",
  faqs: [
    {
      question: "What is a customer portal?",
      answer:
        "A customer portal is a signed-in area where customers can access relevant information or services, for example their requests, bookings, resources or order history. It is designed around the actions and information available to that customer.",
    },
    {
      question: "Can customers view their documents or service progress online?",
      answer:
        "We can scope authorised documents, downloads and service-status views from suitable systems. The portal must show only information the signed-in customer is entitled to access; secure access and data ownership are agreed and tested.",
    },
    {
      question: "Can you create a membership website with restricted resources?",
      answer:
        "Yes, where appropriate. We can plan member registration, account access and restricted resources around suitable membership and entitlement services. Renewal, billing and access rules are separate scoped requirements.",
    },
    {
      question: "Can the portal connect to our current CRM or booking system?",
      answer:
        "We assess the existing system's supported interfaces and permissions before recommending a connection. We agree the source of customer records and the actions that the portal should allow.",
    },
    {
      question: "Do I need a portal if I only want to manage website enquiries?",
      answer:
        "Not necessarily. A structured enquiry form, appropriate inbox and staff follow-up process may be all you need. A signed-in portal makes sense when customers need to return, view information or carry out further actions.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Tell us what you want your customers to be able to do.",
    copy: "Whether you are managing enquiries manually or looking for a more useful signed-in customer experience, we can discuss your current process, the information your customers need and the right scope for your website or portal.",
  },
};

export const rwd06 = {
  id: "RWD-06",
  path: "/web-development/business-solutions",
  serviceParam: "business-solutions",
  seoTitle: "Custom Business Software & Website Integrations | Rolodex Rebels",
  metaDescription:
    "Tailored business web applications and website integrations connecting customer enquiries, bookings, stock, commerce, service workflows and reporting.",
  eyebrow: "Web & Digital Solutions / Custom Business Solutions",
  h1: "Custom Business Software & Website Integrations",
  supportingHeadline: "Technology that works the way your business works.",
  intro: [
    "We develop tailored web applications and website integrations for businesses that need to connect customer-facing activity to their existing software or operational workflows. Whether your challenge is repeated data entry, disconnected sales and stock, complicated service requests or approvals, we start by understanding the process and what a practical solution needs to do.",
    "Not every business challenge can be solved by a standard website, and not every business needs another piece of software.",
  ],
  heroImage: "/web-dev/business-solutions.jpg",
  heroImageAlt:
    "Independent business operations workspace with organised studio equipment, shelving and a clean timber workstation",
  heroCaption: "Connected workflows, integrations & tailored web apps",
  startWithProblem: {
    heading: "Start with the problem, not the software",
    paragraphs: [
      "Does your website capture requests that staff then re-enter into another system? Are sales, stock and fulfilment information difficult to reconcile? Are quotations, bookings and customer communications spread across several tools? Do people need to call you simply to find out the status of their own request?",
      "These are business problems. The right technology should make the process clearer for customers and staff, reduce unnecessary manual work where possible and preserve the systems that already serve your business well.",
    ],
  },
  capabilitiesHeading: "Connect the capabilities your business needs",
  capabilities: [
    {
      title: "Enquiries and workflows",
      copy: "Turn website submissions into structured work that your team can manage. Define what information is required, which team receives it, what action comes next and how customers are kept informed. Scope rules for assignment, reminders and follow-up where they add value.",
    },
    {
      title: "Scheduling and service delivery",
      copy: "Connect service requirements, availability, quotations and booking activity to appropriate planning systems. For more complex or recurring services, explore repeat requests, request revisions, approval steps, service sessions, supplier assignments, operational instructions and printable service sheets where supported by the selected solution.",
    },
    {
      title: "Commerce and payments",
      copy: "Connect an online store, purchase or service booking experience to an appropriate checkout, order and payment provider. Define confirmed transactions, order status, fulfilment and the relevant reporting needs. Use supported integrations instead of building unnecessary payment infrastructure.",
    },
    {
      title: "Inventory and retail operations",
      copy: "Explore links to stock records, catalogues, purchasing, suppliers, receiving, fulfilment and point of sale when the business requires them. Agree which system is responsible for each type of record to avoid conflicting stock or sales information.",
    },
    {
      title: "Customer portals and permissions",
      copy: "Create secure customer or staff experiences that expose agreed requests, resources, documents and actions. Design access around business roles and the information each person is permitted to see.",
    },
    {
      title: "Communication and notifications",
      copy: "Connect customer acknowledgements, updates, opted-in newsletters and campaign journeys to suitable communication services. Agree triggers, delivery channel, consent and ownership before automating a message.",
    },
    {
      title: "Reporting and business intelligence",
      copy: "Bring together relevant website and operational measures through appropriate authorised data connections. Identify what the business needs to understand, from campaign response and enquiries to service activity, orders or reconciled reporting. Where financial reporting is required, scope appropriate read-only reports or authorised exports and reconciliation integrations rather than creating a new financial ledger.",
    },
    {
      title: "Specialist web applications, API and CRM integrations",
      copy: "If your business already uses established third-party software, we assess its available interfaces and identify whether to connect it, retain a manual handoff or commission a targeted development. We agree supported functions, permissions, reliability and maintenance before committing the integration.",
    },
  ] satisfies TitledCopy[],
  workflowTable: {
    heading: "See the difference in a real-world workflow",
    label: "Illustrative journey: a studio and event-space hire business",
    rows: [
      {
        customer: "Explore the spaces, equipment, facilities and availability.",
        business: "Manage the approved content, images and available resources.",
      },
      {
        customer: "Submit event or project dates and requirements.",
        business: "Receive a structured enquiry and check conflicts or capacity.",
      },
      {
        customer: "Receive a tailored quotation.",
        business: "Prepare options, record changes and hold the appropriate resource when required.",
      },
      {
        customer: "Accept the agreed offer and complete any required steps.",
        business: "Confirm the booking according to the agreed rules and update the operational schedule.",
      },
      {
        customer: "Receive relevant information before the visit.",
        business: "Prepare the service, coordinate staff or suppliers and send authorised updates.",
      },
    ],
    closing:
      "Where appropriate, connect measurement so the business can understand which pages and channels generate enquiries and what becomes a confirmed booking. This example illustrates the kind of connected process we can design; the exact integrations and automated steps are defined for each project.",
  },
  fitsToday: {
    heading: "A solution that fits today and has room to develop",
    paragraphs: [
      "We start by understanding the current process, the systems and people involved, the data that moves between them and the outcome you need. From there, we define the simplest reliable solution, identify which existing capabilities can be reused and decide where bespoke development is genuinely justified.",
      "We agree the customer experience, business rules, information boundaries, required integrations and how the completed journey will be tested. If a dependency cannot yet support a requirement, we discuss a suitable alternative rather than promising functionality the system cannot deliver.",
    ],
  },
  related: [
    { label: "Business Websites", href: "/web-development/business-websites" },
    { label: "E-commerce & Retail", href: "/web-development/ecommerce" },
    { label: "Bookings & Reservations", href: "/web-development/bookings" },
    { label: "Customer Management & Portals", href: "/web-development/customer-portals" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about business software and integrations",
  faqs: [
    {
      question: "Can you connect my website to our existing business software?",
      answer:
        "We can assess supported integrations, including customer, booking, commerce and stock systems. We first establish access, data ownership and the actions that each system permits, then agree a reliable integration approach.",
    },
    {
      question: "What is the difference between a bespoke website and custom business software?",
      answer:
        "A website primarily presents information and gives visitors a way to act. A business web application can also support processes behind those interactions, such as request handling, approvals, scheduling and reporting. We scope only the functions your business requires.",
    },
    {
      question: "Can you help automate a manual workflow?",
      answer:
        "We can review tasks such as re-entering website enquiries, assigning requests or sending updates and identify which steps are appropriate to automate. Staff approval, record ownership, permissions and exceptions are part of the design.",
    },
    {
      question: "Do we need to replace our current systems?",
      answer:
        "Not necessarily. We prefer to retain systems that serve you well and connect them where suitable interfaces exist. If a system cannot support a requirement, we discuss alternatives rather than assume it must be replaced.",
    },
    {
      question: "Can we begin with a single process?",
      answer:
        "Yes. We can define a focused first project around a specific customer or staff journey, agree its acceptance criteria and consider additional integrations later.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Tell us what is not working as well as it should.",
    copy: "You do not need to know the technical answer. Explain the process, where effort is being wasted or where customers struggle, and what you want to achieve. We'll work with you to establish the requirements for a practical digital solution.",
  },
};

export const rwd07 = {
  id: "RWD-07",
  path: "/web-development/digital-growth",
  serviceParam: "digital-growth",
  seoTitle: "SEO, Digital Marketing & Growth Intelligence | Rolodex Rebels",
  metaDescription:
    "Website SEO, search visibility, digital campaigns, conversion tracking, website analytics and practical growth reporting for businesses.",
  eyebrow: "Web & Digital Solutions / Digital Marketing & Growth",
  h1: "SEO, Digital Marketing & Growth Intelligence",
  supportingHeadline: "Get discovered. Understand what works. Keep growing.",
  intro: [
    "We help businesses improve website discovery and understand what their digital marketing achieves through search engine optimisation (SEO), campaign content, website analytics and growth reporting. Whether you are launching a new site or improving an existing one, we focus on the pages, search queries, customer journeys and outcomes that matter to your business.",
    "A great website is the beginning, not the end. If the right people cannot find it, understand what you offer or take the next step, its potential is limited.",
  ],
  heroImage: "/web-dev/digital-growth.jpg",
  heroImageAlt:
    "Two digital strategists sketching a customer journey and search structure on paper beside a laptop in a bright studio",
  heroCaption: "Search visibility, campaigns & actionable analytics",
  findYou: {
    heading: "Make it easier for the right customers to find you",
    items: [
      {
        title: "Search strategy and SEO",
        copy: "Understand the services, topics, products and questions that matter to your potential customers. Plan relevant pages and useful content, with clear titles, descriptions, structured navigation and internal linking. Where appropriate, research search demand, track relevant keyword and page movement, compare search performance and identify gaps in the website's content.",
      },
      {
        title: "Technical website performance and SEO audits",
        copy: "Review mobile usability, indexing, page speed, Core Web Vitals where available, broken journeys and other technical issues that can affect access to the site or how search engines understand it. Prioritise improvements to the pages and problems that matter to your business, rather than treating a technical score as an outcome on its own.",
      },
      {
        title: "Local and service discovery",
        copy: "Where your business serves specific locations or communities, establish relevant service and location information and appropriate online profiles. Focus on useful, accurate content that helps potential customers understand what you offer, rather than publishing repetitive pages for search engines.",
      },
      {
        title: "Content and editorial planning",
        copy: "Identify subjects and customer questions worth addressing, from service explanations and product guides to news, resources and relevant campaigns. Give each piece of content a purpose: discovery, consideration, enquiry, booking, purchase or retention.",
      },
    ] satisfies TitledCopy[],
  },
  campaigns: {
    heading: "Create campaigns with a destination and a purpose",
    intro:
      "Marketing becomes more useful when it connects to a clear customer journey. A campaign should have something meaningful for people to discover or do when they arrive.",
    items: [
      {
        title: "Campaign and launch websites",
        copy: "Design focused landing pages, microsites and branded promotional experiences for product launches, seasonal promotions, events or business campaigns. Compact branded link pages and digital business cards can give customers a single destination for your key services, contact details, offers and social channels. Plan the message, content, offer and desired action together.",
      },
      {
        title: "Customer communications",
        copy: "Build relevant content and opted-in newsletter journeys that keep customers informed, introduce products and services, and encourage return visits. Use appropriate communication tools and consent controls.",
      },
      {
        title: "Social and digital promotion",
        copy: "Plan creative assets, messaging, landing pages and the connection between organic or paid activity and the website. Campaign management and advertising spend are agreed separately when required.",
      },
      {
        title: "Email, campaign and channel measurement",
        copy: "When appropriate data sources are connected, review campaign responses, newsletter engagement and how website activity differs by source, campaign, page and audience context. Understand what can be attributed, what is only an observed response and where further evidence is needed.",
      },
    ] satisfies TitledCopy[],
  },
  businessTerms: {
    heading: "Understand your website in business terms",
    intro:
      "Reports should support decisions, not simply present a collection of numbers. With authorised analytics, search and other appropriate data connections (such as Google Analytics 4 and Google Search Console where available), we can help you examine:",
    rows: [
      {
        question: "How are people finding us?",
        evidence: "Traffic sources, search impressions and clicks, campaigns, referrals and landing pages.",
      },
      {
        question: "What are people interested in?",
        evidence: "Search queries, popular pages, product or service interest and engagement.",
      },
      {
        question: "Is the website working well?",
        evidence: "Technical quality, indexing, page performance, mobile experience and broken customer journeys.",
      },
      {
        question: "Are visitors taking the next step?",
        evidence: "Measured calls to action, enquiry submissions, bookings or confirmed sales where supported.",
      },
      {
        question: "Which marketing activity is useful?",
        evidence: "Campaign and channel performance, outcomes where attributable, and clearly identified gaps in the data.",
      },
      {
        question: "What should we improve next?",
        evidence: "Prioritised content, search, performance and conversion opportunities, with a way to measure the result.",
      },
    ],
    closing:
      "We distinguish a visit, a button click, an enquiry, a booking and a confirmed purchase. They are different business outcomes. Reporting should reflect the source, coverage and limitations of the information available, not assume that everything can be attributed to a campaign.",
  },
  cycle: {
    heading: "From reports to practical improvements",
    steps: [
      {
        title: "Measure",
        copy: "Establish the agreed website goals and a reliable baseline using the available data.",
      },
      {
        title: "Understand",
        copy: "Identify where visitors are coming from, which pages and campaigns are moving, and where the journey may be falling short. Separate supported findings from ideas that still need testing.",
      },
      {
        title: "Act",
        copy: "Recommend focused improvements to the content, search setup, campaigns, calls to action or technical experience.",
      },
      {
        title: "Review",
        copy: "Assess the result over an appropriate period and decide what to improve next. Not every change will have an immediate or measurable impact; we use the evidence to refine the approach.",
      },
    ] satisfies TitledCopy[],
  },
  illustrativeJourney: {
    heading: "Example: growing enquiries for a service business",
    label: "Illustrative journey",
    copy: "A business has carefully designed service pages, but prospective customers are not finding the right ones. Search and website data may reveal that people are finding related pages or searching for questions the website does not yet answer. We can recommend relevant content, improve the links between pages and clarify the enquiry path. With suitable measurement, subsequent performance can help establish whether the changes were useful.",
    closing:
      "That is the purpose of ongoing growth support: not a promise of a particular ranking or revenue result, but a structured way to discover opportunities and keep improving.",
  },
  related: [
    { label: "Business Websites", href: "/web-development/business-websites" },
    { label: "E-commerce & Retail", href: "/web-development/ecommerce" },
    { label: "Website Management & Support", href: "/web-development/website-management" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about SEO and digital growth",
  faqs: [
    {
      question: "Can you help my business website appear in search results?",
      answer:
        "We can review search visibility, content, indexing, site structure and relevant search queries, then prioritise improvements. No provider can guarantee a particular search ranking or that a page will be indexed.",
    },
    {
      question: "Can you review an existing website before we rebuild it?",
      answer:
        "Yes. A scoped review can examine available search and analytics data, important landing pages, technical issues and enquiry or purchase journeys. The findings can help decide whether targeted improvements or a redesign are needed.",
    },
    {
      question: "Can you help us understand which campaigns generate enquiries and sales?",
      answer:
        "Where authorised measurement and business outcome data are available, we can connect campaign and website activity to relevant conversions. We distinguish clicks and attempts from completed enquiries, bookings or sales and identify attribution gaps.",
    },
    {
      question: "What information can a digital growth report include?",
      answer:
        "Depending on connected sources, reporting can cover search impressions, clicks and queries, landing pages, traffic sources, website performance, campaign or newsletter engagement and measured conversions. We explain coverage and recommend practical actions.",
    },
    {
      question: "Can you help with discovery through AI-assisted search?",
      answer:
        "We can improve clear service explanations, relevant content, crawlable pages and accurate business information so search systems can better understand the website. We treat this as part of useful search optimisation, not a promise of inclusion in any particular AI answer.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Let's build a growth plan around your business.",
    copy: "Whether you are launching a website, improving an existing one or looking for more useful marketing reporting, tell us your objectives, customers, current activities and what you want to measure. We can scope an initial review, a project or an ongoing growth service around those requirements.",
  },
};

export const rwd08 = {
  id: "RWD-08",
  path: "/web-development/website-management",
  serviceParam: "website-management",
  seoTitle: "Website Hosting, Maintenance & Support | Rolodex Rebels",
  metaDescription:
    "Business website hosting, ongoing maintenance, security updates, content support, performance monitoring and backup planning tailored to your site.",
  eyebrow: "Web & Digital Solutions / Website Management & Support",
  h1: "Website Hosting, Maintenance & Support",
  supportingHeadline: "Your website should keep working for you after launch.",
  intro: [
    "We offer business website hosting, maintenance and ongoing support arrangements for new and eligible existing websites. From keeping service pages and images current to coordinating technical updates, integrations and recovery planning, we agree responsibilities around the website your business relies on.",
    "Your business changes. Your services evolve, products change, new opportunities emerge and customers expect information to be up to date. Your website needs to stay useful throughout that process.",
  ],
  heroImage: "/web-dev/website-management.jpg",
  heroImageAlt:
    "Business owner and digital specialist calmly reviewing a website on a laptop together at a clean desk in a sunlit office",
  heroCaption: "Hosting, technical upkeep, content care & recovery",
  capabilitiesHeading: "Look after the website, not just its appearance",
  capabilities: [
    {
      title: "Hosting, website migration and domain coordination",
      copy: "Agree appropriate hosting, domain and DNS responsibilities, access arrangements and renewal ownership. Where a project includes managed hosting, establish which services are included and what happens if requirements change.",
    },
    {
      title: "Software updates and maintenance",
      copy: "Plan appropriate updates and compatibility checks for the website and its supported integrations. Monitor relevant dependencies and coordinate maintenance where required, while considering the impact on live customer journeys.",
    },
    {
      title: "Security and access management",
      copy: "Agree responsibility for website administration, accounts, permissions and security-related updates. Use appropriately scoped access and define the support arrangements for security incidents or account changes. Security and recovery responsibilities are specific to the agreed solution.",
    },
    {
      title: "Content updates and publishing",
      copy: "Keep designated service descriptions, team information, portfolios, news, images and campaign pages current. If your website includes content management, we can support your team in using it or agree assistance with routine edits and publishing. More substantial design or functionality changes are scoped separately.",
    },
    {
      title: "Media and asset management",
      copy: "Help maintain the approved images, graphics and downloadable content your website uses. Organise new assets, check appropriate formats and dimensions, and consider image optimisation, accessibility and usage rights as part of the content workflow.",
    },
    {
      title: "Technical health and usability",
      copy: "Review important journeys, broken links and forms, mobile layouts, performance and appropriate indexing signals. Identify problems that might affect customers and agree how they should be prioritised, rather than treating cosmetic changes as a substitute for a working website.",
    },
    {
      title: "Integration care",
      copy: "Where your site connects to bookings, commerce, customer accounts or other business systems, agree the scope of monitoring, dependency changes and escalation. Explain which provider or system is responsible for any particular issue and avoid claiming control over services outside the support arrangement.",
    },
    {
      title: "Backups and recovery planning",
      copy: "Where the hosting and application arrangement supports it, agree backup, restore and recovery responsibilities. Confirm the appropriate recovery approach for both website content and connected data rather than assuming that a website backup includes every business system.",
    },
  ] satisfies TitledCopy[],
  supportLevels: {
    heading: "Choose the level of support that suits your team",
    tiers: [
      {
        title: "Managed website",
        copy: "For businesses that prefer a partner to look after agreed technical upkeep, hosting coordination, maintenance and support.",
      },
      {
        title: "Self-managed content with assistance",
        copy: "For businesses that want to update agreed content themselves, with access to suitable guidance and an agreed route to request support.",
      },
      {
        title: "Website management and growth",
        copy: "For businesses that want technical care alongside search, website analytics, content performance and recommendations for improvements. Our Digital Marketing & Growth service can be scoped alongside ongoing website management.",
      },
    ] satisfies TitledCopy[],
    closing:
      "The scope, responsibilities, response arrangements and costs are agreed individually. You should know what is included, what you can manage yourself and how more substantial developments will be estimated and approved.",
  },
  illustrativeExample: {
    heading: "A practical ongoing relationship",
    label: "Illustrative example",
    copy: "A professional services company launches a new website. Its team updates agreed project and service information, while scheduled checks help identify issues with links, forms or technical performance. When a new campaign or service is planned, the website partner can assess the required content or development change. Where growth reporting is included, the business can review how the website is performing and agree priorities for the next period.",
    closing:
      "The objective is to keep the website relevant, useful and maintainable, with a clear distinction between routine care and new project work.",
  },
  related: [
    { label: "Business Websites", href: "/web-development/business-websites" },
    { label: "E-commerce & Retail", href: "/web-development/ecommerce" },
    { label: "Digital Marketing & Growth", href: "/web-development/digital-growth" },
    { label: "Custom Business Solutions", href: "/web-development/business-solutions" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about website maintenance",
  faqs: [
    {
      question: "Can you maintain a website that someone else built?",
      answer:
        "We can assess an existing website, its hosting, access arrangements, dependencies and technical condition. We agree the work we can reasonably support before taking responsibility.",
    },
    {
      question: "Can you arrange hosting and transfer my website?",
      answer:
        "We can scope hosting and domain/DNS coordination or a migration. The transition plan identifies access, dependencies, content, redirects, testing and responsibilities before changes take place.",
    },
    {
      question: "What does ongoing website maintenance include?",
      answer:
        "The agreed arrangement can include technical updates, compatibility checks, relevant security and access tasks, health checks and support for integrations. The precise frequency, scope and response arrangements depend on your website and agreement.",
    },
    {
      question: "Can I ask you to update content on my website?",
      answer:
        "Yes. We can agree assistance with routine updates to service information, images, news and other designated content, or support your team in making those updates. New features and major changes are scoped separately.",
    },
    {
      question: "Will my website be backed up and recoverable?",
      answer:
        "We agree backup and recovery responsibilities based on the hosting and application setup. We confirm what is covered, including whether connected data needs separate protection, and how recovery should be handled.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Let's agree the right arrangement for your website.",
    copy: "Tell us about your website, the systems it uses, what your team manages today and where you need help. We can discuss ongoing support for an eligible existing website or define a suitable management arrangement as part of your new build.",
  },
};
