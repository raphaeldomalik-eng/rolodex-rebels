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
    "Bespoke business websites, online shops, bookings and customer accounts. Build a website that works the way your business works.",
  eyebrow: "Web & Digital Solutions",
  h1: "Bespoke Web Development & Digital Solutions",
  supportingHeadline: "Websites that do more than look good.",
  intro: [
    "We build websites for businesses that want to attract more customers, sell online, take bookings and make everyday work easier. Every website is designed around your brand and what you need it to do.",
    "Whether you're opening your first online shop, launching a new business or replacing a website you've outgrown, we can help you find the right solution. We also offer optional hosting, ongoing website care and digital marketing support for the websites we build.",
  ],
  heroImage: "/web-dev/hub-hero.jpg",
  heroImageAlt:
    "Independent business owner working at an architectural studio desk with a laptop and smartphone in natural daylight",
  heroCaption: "Bespoke web development & connected digital solutions",
  workingTogether: {
    heading: "Your website. Your business. Working together.",
    paragraphs: [
      "A great website should do more than tell people what you offer. It should help them find what they need and take the next step, whether that's buying a product, making a booking or getting in touch.",
      "It should work just as well for your team. Enquiries should reach the right people. You should be able to keep agreed content up to date, and where your website connects to other business tools, you should spend less time entering the same information in different places.",
      "We start by understanding how your business works and what you want to improve.",
    ],
  },
  servicesHeading: "What we can build for your business",
  featuredServices: [
    {
      number: "01",
      title: "E-commerce & Retail",
      tagline: "Sell online with confidence.",
      copy: "Online shops with product ranges, shopping baskets, checkout, orders and delivery or collection options. Where possible, connect your shop to your stock and till systems.",
      ctaLabel: "Explore E-commerce",
      href: "/web-development/ecommerce",
      highlights: ["Online shops", "Product ranges", "Checkout & orders", "Stock & till options"],
    },
    {
      number: "02",
      title: "Bookings & Reservations",
      tagline: "Make it easier to book.",
      copy: "Let customers check availability, request appointments, ask for a quote or make a booking. Help your team manage the requests and the people, spaces or equipment they need.",
      ctaLabel: "Explore Bookings",
      href: "/web-development/bookings",
      highlights: ["Availability calendars", "Booking enquiries", "Quotes & holds", "Team scheduling"],
    },
  ],
  otherServices: [
    {
      number: "03",
      title: "Business Websites",
      tagline: "Make the right first impression.",
      copy: "A website designed around your brand, with useful service pages, examples of your work, content you can update and easy ways for customers to contact you.",
      ctaLabel: "Explore Business Websites",
      href: "/web-development/business-websites",
    },
    {
      number: "04",
      title: "Customer Management & Portals",
      tagline: "Build better customer relationships.",
      copy: "Give customers their own secure accounts, access to their information, bookings, documents or membership benefits. Make it easier for staff to manage customer requests and follow up.",
      ctaLabel: "Explore Customer Portals",
      href: "/web-development/customer-portals",
    },
    {
      number: "05",
      title: "Custom Business Solutions",
      tagline: "Make your website work with your business.",
      copy: "Connect enquiries, sales, bookings and customer accounts to suitable business tools, or build features specific to the website you need.",
      ctaLabel: "Explore Custom Business Solutions",
      href: "/web-development/business-solutions",
    },
    {
      number: "06",
      title: "Digital Marketing & Growth",
      tagline: "Help your new website get noticed.",
      copy: "We can help people discover the website we build for you, plan campaigns, measure visits and enquiries, and find ways to improve results.",
      ctaLabel: "Explore Digital Growth",
      href: "/web-development/digital-growth",
    },
    {
      number: "07",
      title: "Website Management & Support",
      tagline: "We're here after launch.",
      copy: "Optional hosting, updates, content help, maintenance and performance checks for websites built by Rolodex.",
      ctaLabel: "Explore Website Support",
      href: "/web-development/website-management",
    },
  ],
  businessTypesHeading: "Built for different types of businesses",
  businessTypes: [
    {
      title: "Service businesses",
      copy: "Show what you do, explain your expertise and make it easy for people to ask for a quote or arrange a consultation.",
    },
    {
      title: "Retailers and brands",
      copy: "Showcase and sell products online. Connect your shop to the tools you use to manage stock and orders where possible.",
    },
    {
      title: "Studios, spaces and equipment hire",
      copy: "Show what's available, receive rental enquiries, prepare quotes and keep track of bookings.",
    },
    {
      title: "Hospitality, training and experiences",
      copy: "Help people explore what's on offer, register for a course, reserve a space or book an experience.",
    },
    {
      title: "Businesses with more complex requirements",
      copy: "Give customers a secure place to manage their requests, or connect your new website to systems your staff already use.",
    },
  ] satisfies TitledCopy[],
  illustrativeJourney: {
    heading: "See what a connected website can do",
    label: "Illustrative example: a studio hire business",
    steps: [
      "A customer finds the studio online and looks at the facilities.",
      "They check available times and send the details of their project.",
      "The studio team receives the enquiry, checks availability and prepares a quote.",
      "Once everything is agreed, the team confirms the booking and updates its schedule.",
      "With suitable reporting in place, the business can see which pages and promotions are bringing in enquiries.",
    ],
    closing:
      "We choose the features and booking process that suit your business. You don't need every feature at once.",
  },
  uniqueDesign: {
    heading: "Unique design. Practical functionality.",
    paragraphs: [
      "No two businesses are the same. We design your website to reflect your brand and give customers the features they actually need.",
      "Start with a simple website if that's enough for now. We can plan for a shop, bookings, customer accounts or other features as your business grows. If business tools you already use can work with your new site, we'll explore how to connect them.",
    ],
  },
  howWeWork: {
    heading: "How we work with you",
    steps: [
      {
        title: "Understand",
        copy: "Tell us what you do, who you want to reach and what you want people to be able to do.",
      },
      {
        title: "Design",
        copy: "We agree how your website will look, what pages it needs and how customers will use it.",
      },
      {
        title: "Build and connect",
        copy: "We develop the website and check which features and business connections will work for your project.",
      },
      {
        title: "Launch",
        copy: "We test the agreed features and prepare your website for its launch.",
      },
      {
        title: "Support and grow",
        copy: "Choose optional hosting, website care or marketing support for the website we've built for you.",
      },
    ] satisfies TitledCopy[],
  },
  faqsHeading: "Frequently asked questions about bespoke web development",
  faqs: [
    {
      question: "What is bespoke web development?",
      answer:
        "It's a website designed and built around your business, rather than simply choosing an off-the-shelf design. It could be a company website, an online shop or a site with more specialised features such as bookings or customer accounts.",
    },
    {
      question: "Do you work with businesses outside music?",
      answer:
        "Yes. We help businesses in different industries, including independent retailers, professional services, hire businesses, training providers and hospitality. We work out what each business needs.",
    },
    {
      question: "Can I start with a simple website and add features later?",
      answer:
        "Yes. We can plan a website that covers what you need now and leaves room for new features later.",
    },
    {
      question: "How much does a bespoke website cost?",
      answer:
        "It depends on the design, pages, features and ongoing help you need. We'll discuss your requirements and agree what's included before preparing a quote.",
    },
    {
      question: "Can you replace my existing website?",
      answer:
        "Yes. If you're ready for a new website, we can review what you have and agree what to keep, improve or replace. We can also check whether your existing business software can connect to the new website.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Ready to build something that works for your business?",
    copy: "Tell us what you want to achieve. You don't need to know how to build a website or have every detail worked out before getting in touch.",
  },
};

export const rwd02 = {
  id: "RWD-02",
  path: "/web-development/business-websites",
  serviceParam: "business-websites",
  seoTitle: "Custom Business Website Design & Development | Rolodex Rebels",
  metaDescription:
    "Custom business website design, pages you can update, portfolios, contact forms and search-friendly websites. New websites and replacement builds.",
  eyebrow: "Web & Digital Solutions / Business Websites",
  h1: "Custom Business Website Design & Development",
  supportingHeadline: "A website as individual as your business.",
  intro: [
    "Your website is often the first place a potential customer gets to know you. We design and build business websites that show who you are, explain what you offer and make it easy for people to get in touch.",
    "Whether you need your first website or want to replace an existing one, we'll help you create a site your customers enjoy using and your team can look after.",
  ],
  heroImage: "/web-dev/business-websites.jpg",
  heroImageAlt:
    "Design and architecture studio colleagues reviewing printed brand layouts and material swatches on a timber worktable",
  heroCaption: "Bespoke design, editable pages & search-friendly structure",
  chooseYou: {
    heading: "Give people a reason to choose you",
    paragraphs: [
      "Good design builds confidence. Clear information helps customers decide. A simple enquiry process makes it easier for them to take the next step.",
      "We'll plan useful pages around the questions your customers ask: what do you offer, who do you help, what does your work look like and how can they contact you?",
    ],
  },
  capabilitiesHeading: "What we can build into your website",
  capabilities: [
    {
      title: "A design that's yours",
      copy: "Create a distinctive look that reflects your brand, with layouts that work on phones, tablets and computers.",
    },
    {
      title: "Company and service pages",
      copy: "Introduce your team, explain your services and packages, show why customers should choose you and guide them towards an enquiry.",
    },
    {
      title: "Portfolios, projects and galleries",
      copy: "Showcase your completed work and approved photographs. Make it easy to add new projects, case studies and examples over time.",
    },
    {
      title: "Content you can update",
      copy: "If you want to look after your website yourself, we can include a content management system (CMS). This lets you change agreed text, images and news without needing to write code. Depending on your project, you can preview changes before making them live and recover earlier versions.",
    },
    {
      title: "Images, video and downloads",
      copy: "Bring your approved photographs, graphics, videos and brochures together. Make sure they look good, load well and are easy for visitors to use.",
    },
    {
      title: "News, blogs and useful resources",
      copy: "Share stories, advice and updates. Organise articles or guides so customers can find the information they want.",
    },
    {
      title: "Contact forms and enquiries",
      copy: "Ask the right questions when someone gets in touch. If needed, connect the forms to an appropriate customer inbox or the system your team uses to follow up.",
    },
    {
      title: "Built to be found",
      copy: "We'll plan clear page names, useful content and links that help people and search engines find your services. We'll consider how quickly the website loads and how easy it is to use on a phone.",
    },
  ] satisfies TitledCopy[],
  newOrBetter: {
    heading: "A new website or a fresh start",
    options: [
      {
        title: "Starting from scratch?",
        copy: "We'll help you decide which pages, content and features you need to get your business online.",
      },
      {
        title: "Replacing an existing website?",
        copy: "We'll look at the useful pages, photographs, links and search performance of your current site as part of planning the new website. We'll agree how to move content and manage address changes, so customers can still find you.",
      },
    ] satisfies TitledCopy[],
  },
  growWithYou: {
    heading: "A website that can grow with you",
    intro:
      "Start with a strong online presence. If you need them later, we can discuss adding an online shop, bookings, client accounts or new campaign pages to the website we built.",
    journeyLabel: "Illustrative example: a professional services firm",
    journeyCopy:
      "Someone searches for advice, finds the firm's service page, looks at examples of its work and requests a consultation. The team receives the enquiry and follows up. They can update their service information and add new projects without needing a new website every time.",
  },
  approach: {
    heading: "How we look after your project",
    firstParagraph:
      "We agree your design, pages, content, features and launch requirements with you. Then we build and test the website around what customers and staff need to do.",
  },
  related: [
    { label: "E-commerce & Retail", href: "/web-development/ecommerce" },
    { label: "Bookings & Reservations", href: "/web-development/bookings" },
    { label: "Customer Management & Portals", href: "/web-development/customer-portals" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about business website design",
  faqs: [
    {
      question: "Can you design a website for a small business?",
      answer:
        "Yes. We'll focus on the pages and features you need and avoid asking you to pay for things you don't need.",
    },
    {
      question: "Will I be able to edit my own website?",
      answer:
        "We can include tools for your team to update agreed text, pictures, news and projects. We'll explain what you can change yourself and which changes need our help.",
    },
    {
      question: "Can you redesign my existing company website?",
      answer:
        "Yes. We can build a replacement website, using the useful parts of your current site and planning how to move your content and links.",
    },
    {
      question: "Will my website work on phones and be easy to find online?",
      answer:
        "Yes. We design for different screen sizes and include search-friendly pages and navigation. We cannot promise a particular search ranking, but we can help give your site a good foundation.",
    },
    {
      question: "Can my website help me receive more useful enquiries?",
      answer:
        "We can design service-specific forms and clear contact options. Where suitable, we can also connect those enquiries to the way your team manages customers and measure how many forms are successfully received.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Let's create a website that makes your business easier to discover.",
    copy: "Tell us about your business and what you'd like your website to do.",
  },
};

export const rwd03 = {
  id: "RWD-03",
  path: "/web-development/ecommerce",
  serviceParam: "ecommerce",
  seoTitle: "E-commerce Website Development & Online Stores | Rolodex Rebels",
  metaDescription:
    "Bespoke online shops with products, checkout, orders, click and collect and optional connections to your stock and till systems.",
  eyebrow: "Web & Digital Solutions / E-commerce & Retail",
  h1: "E-commerce Website Development & Online Stores",
  supportingHeadline: "Make shopping online feel like your brand.",
  intro: [
    "We build online shops for retailers, product brands and businesses that sell services, digital products or experiences. Your shop should make it easy for customers to find what they want, buy with confidence and know what happens next.",
    "Behind the scenes, your team needs to look after products, prices, orders and stock. We'll plan the website around how you sell, whether you're opening your first online store or replacing an existing one.",
  ],
  heroImage: "/web-dev/ecommerce-retail.jpg",
  heroImageAlt:
    "Independent British retail workspace preparing curated homeware and artisan products in minimalist kraft packaging on a stone counter",
  heroCaption: "Branded online shops, orders & retail connections",
  capabilitiesHeading: "Create an online shop that works for your customers",
  capabilities: [
    {
      title: "Your branded online shop",
      copy: "Design welcoming shop, collection and product pages with a clear layout and a shopping experience that works on phones.",
    },
    {
      title: "Product ranges and options",
      copy: "Organise products by category or collection, help customers search or filter, and show names, descriptions, photographs, prices and options such as colour, size or pack size.",
    },
    {
      title: "Shopping baskets and checkout",
      copy: "Give customers a simple way to choose products and pay through a suitable payment provider. We'll agree the payment methods, currencies and any tax requirements your store needs.",
    },
    {
      title: "Stock availability",
      copy: "Help customers know whether an item is in stock, unavailable or made to order. Where your stock system supports it, we can connect the shop to your existing stock records.",
    },
    {
      title: "Order management and fulfilment",
      copy: "Plan how staff receive orders, prepare products, arrange delivery or collection and keep customers informed. We'll agree how delivery costs, returns and refunds work for your business.",
    },
    {
      title: "Customer accounts",
      copy: "Give customers a place to see their order history, update their details or access agreed benefits. We can also consider shopping without an account.",
    },
    {
      title: "Promotions and featured products",
      copy: "Highlight new ranges, seasonal offers, featured products and discounts that your shop supports. Plan product launch pages and newsletters customers have chosen to receive.",
    },
    {
      title: "Keep your shop up to date",
      copy: "Give your team the right tools to manage product pictures, descriptions, prices and featured collections, depending on the shop system we choose.",
    },
  ] satisfies TitledCopy[],
  operations: {
    heading: "Connect online sales with your physical shop",
    intro:
      "For businesses that sell online and in person, we can explore connections with the systems you already use, including:",
    points: [
      "Stock levels across shops or locations.",
      "Tills and point-of-sale (POS) systems.",
      "Product lists, suppliers and purchasing records.",
      "Click and collect, delivery and customer order updates.",
      "Sales reports and information your team needs to check orders and payments.",
    ],
    closing:
      "We'll check what your systems can support before agreeing the build. The aim is to make the information your team needs easier to manage, not to replace tools that already work well.",
  },
  moreThanPhysical: {
    heading: "More than physical products",
    items: [
      {
        title: "Retailers and product brands",
        copy: "Clothing, gifts, homeware, accessories and specialist products.",
      },
      {
        title: "Food and hospitality",
        copy: "Menus, order-ahead options, local delivery or collection, where suitable ordering tools are available.",
      },
      {
        title: "Professional services and training",
        copy: "Service packages, classes, courses and registrations, with a way to buy or enquire that suits the service.",
      },
      {
        title: "Creators and digital products",
        copy: "Sell digital materials and arrange suitable access or delivery.",
      },
      {
        title: "Experiences and attractions",
        copy: "Help customers register, book or buy tickets using a suitable service. Plan capacity, confirmations and check-in where required.",
      },
      {
        title: "Membership businesses",
        copy: "Let people join and access member benefits, with suitable membership and payment services where agreed.",
      },
    ] satisfies TitledCopy[],
  },
  illustrativeJourney: {
    heading: "From shopping to order fulfilment",
    label: "Illustrative example: an independent retail brand",
    copy: "A customer sees a promotion, visits the shop, finds a product in their size and checks out. The business receives the confirmed order, prepares it for delivery or collection and sends the customer an update. If the shop is connected to a suitable stock system, the order can also be reflected in stock records.",
    note: "We'll agree exactly how the shop, payments, orders and stock will work before we build it.",
    stages: [
      { step: "01", title: "Discovery", detail: "Customer sees a promotion and visits your online shop" },
      { step: "02", title: "Product & Options", detail: "Finds a product, checks availability and chooses their size" },
      { step: "03", title: "Checkout", detail: "Completes payment through your chosen payment provider" },
      { step: "04", title: "Order & Fulfilment", detail: "Team prepares delivery or click and collect and sends updates" },
      { step: "05", title: "Stock & Records", detail: "Where connected, your stock system reflects the confirmed order" },
    ],
  },
  performance: {
    heading: "Know how your online shop is performing",
    firstParagraph:
      "We can help you see which products attract interest, where people leave without buying and which promotions lead to orders when the relevant information is available.",
  },
  related: [
    { label: "Bookings & Reservations", href: "/web-development/bookings" },
    { label: "Customer Management & Portals", href: "/web-development/customer-portals" },
    { label: "Custom Business Solutions", href: "/web-development/business-solutions" },
    { label: "Website Management & Support", href: "/web-development/website-management" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about e-commerce websites",
  faqs: [
    {
      question: "Can you build an online shop for my business?",
      answer:
        "Yes. We'll plan your branded shop, products, checkout and order process, then choose suitable tools to support what you sell.",
    },
    {
      question: "Can my shop connect to my stock and till system?",
      answer:
        "We can check how your existing stock and point-of-sale systems work and whether they can connect to the online shop we're building for you.",
    },
    {
      question: "Can I offer click and collect as well as delivery?",
      answer:
        "Yes, where the shop and order systems support it. We'll agree collection locations, delivery choices, order preparation and customer updates.",
    },
    {
      question: "Can I manage products, prices and promotions myself?",
      answer:
        "We can include agreed tools for your team to update product details, photographs, prices, options and promotions. The exact features depend on the system chosen.",
    },
    {
      question: "Can I sell digital products, services or tickets online?",
      answer:
        "We can build ways to buy or register for these on your website, using suitable payment, ticketing or membership services. We'll agree how customers receive what they've bought.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Let's talk about what you want to sell.",
    copy: "Tell us what you sell, how you manage orders today and what you would like your new online store to do.",
  },
};

export const rwd04 = {
  id: "RWD-04",
  path: "/web-development/bookings",
  serviceParam: "bookings",
  seoTitle: "Online Booking & Reservation Systems | Rolodex Rebels",
  metaDescription:
    "Booking websites for appointments, space and equipment hire, courses and reservations, with availability, enquiries, quotes and scheduling.",
  eyebrow: "Web & Digital Solutions / Bookings & Reservations",
  h1: "Online Booking & Reservation Systems",
  supportingHeadline: "Make it easier to book. Make it easier to manage.",
  intro: [
    "We build websites that help customers check availability, request appointments, book services or reserve spaces and equipment. Your team gets a clearer way to organise enquiries, quotes and bookings.",
    "If you're juggling emails, phone calls, calendars and spreadsheets, we'll help you plan a booking experience that fits how you actually work.",
  ],
  heroImage: "/web-dev/bookings-studio.jpg",
  heroImageAlt:
    "Contemporary London photography and creative hire studio with lighting stands, backdrop and acoustic timber panels ready for a booking",
  heroCaption: "Availability, enquiries, quotes & scheduling",
  firstEnquiry: {
    heading: "From someone's first enquiry to a confirmed booking",
    paragraphs: [
      "Not every service can be booked in the same way. Some businesses let people book an available time. Others need to understand a customer's requirements, prepare a quote or check equipment before confirming.",
      "We'll agree the right approach for your website. Customers should always know whether they have requested a booking, are waiting for a reply or have a confirmed reservation.",
    ],
  },
  capabilitiesHeading: "Booking features shaped around your business",
  capabilities: [
    {
      title: "Enquiry and booking forms",
      copy: "Ask for the information your team needs, such as the service, date, duration, number of people, location and special requirements.",
    },
    {
      title: "Availability calendars",
      copy: "Show available times, rooms, staff or equipment where your booking system supports it. Keep other customers' details private.",
    },
    {
      title: "Manage people, spaces and equipment",
      copy: "Plan opening hours, service lengths, the resources each booking needs and time between bookings. Help avoid two customers booking the same resource at the same time.",
    },
    {
      title: "Manage enquiries",
      copy: "Give your team a place to see new requests, who is looking after them and what needs a reply.",
    },
    {
      title: "Quotations",
      copy: "Prepare a price based on the customer's requirements, offer different options and keep track of changes before the customer decides.",
    },
    {
      title: "Temporary reservations and confirmations",
      copy: "If appropriate, hold a time, space or item while a customer considers a quote. We'll agree how long holds last, when a booking is confirmed and how changes or cancellations are handled. Instant booking and online deposits depend on the agreed booking and payment services.",
    },
    {
      title: "Customer records and booking history",
      copy: "Keep relevant customer details and previous bookings together so your team can follow up more easily.",
    },
    {
      title: "Messages and reminders",
      copy: "Plan enquiry acknowledgements, confirmations, booking changes and reminders, using suitable communication tools.",
    },
    {
      title: "See what's happening",
      copy: "Give your staff a schedule and a view of outstanding enquiries. Where reporting is supported, understand demand, booked times and how well rooms, equipment or other resources are being used.",
    },
  ] satisfies TitledCopy[],
  whoCanBenefitHeading: "Who can benefit?",
  whoCanBenefit: [
    {
      title: "Health, beauty and wellness",
      copy: "Appointments, available times and service selection.",
    },
    {
      title: "Photography, recording and creative studios",
      copy: "Space hire, project enquiries, time slots and quotes.",
    },
    {
      title: "Equipment hire",
      copy: "Choose items, request hire dates and receive a quote.",
    },
    {
      title: "Fitness and training",
      copy: "Class schedules, registrations and available places.",
    },
    {
      title: "Professional services",
      copy: "Consultations, appointment requests and customer follow-up.",
    },
    {
      title: "Hospitality and venues",
      copy: "Space bookings, group requests and service requirements.",
    },
  ] satisfies TitledCopy[],
  illustrativeJourney: {
    heading: "A booking process that works like your business",
    label: "Illustrative example: an equipment hire business",
    steps: [
      "A customer browses equipment and requests the dates they need.",
      "The team checks what is available and whether other bookings conflict.",
      "The team prepares a quote and may hold the equipment while the customer decides.",
      "Once the customer accepts the quote and completes the agreed steps, the team confirms the booking.",
      "Staff prepare the hire and keep the customer informed.",
    ],
    note: "We can plan a simpler appointment process or a more detailed quotation and booking process, depending on your business.",
  },
  connectBookings: {
    heading: "Connect bookings with the rest of your business",
    paragraphs: [
      "We can explore connections with suitable calendars, customer records, payments, deposits and reports as part of your new website. We'll agree who manages availability and how bookings are confirmed before building those connections.",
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
      question: "Can customers check availability and book online?",
      answer:
        "Yes, where the chosen booking system supports it. You can choose a request that your staff confirm, or an immediate booking where the necessary services are available.",
    },
    {
      question: "Can I send quotes instead of accepting instant bookings?",
      answer:
        "Yes. We can design a process where customers send their requirements, your team checks availability and prepares a quote, and the booking is confirmed once everything is agreed.",
    },
    {
      question: "Can one website manage bookings for multiple rooms, staff or equipment items?",
      answer:
        "We can plan for different resources, opening hours, booking lengths and available places. We'll check how your scheduling system handles overlapping bookings, temporary holds and changes.",
    },
    {
      question: "Can customers pay a deposit when booking?",
      answer:
        "This can be included with a suitable payment provider. We'll agree when the deposit is taken, what confirms a booking and how refunds or cancellations work.",
    },
    {
      question: "Can it help my team manage schedules and reminders?",
      answer:
        "We can include agreed schedule views, enquiry management and customer reminders where the chosen systems support them.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Tell us how bookings work in your business.",
    copy: "What do you book, and what would make life easier for your staff and customers? Let's plan a website around it.",
  },
};

export const rwd05 = {
  id: "RWD-05",
  path: "/web-development/customer-portals",
  serviceParam: "customer-portals",
  seoTitle: "Custom Customer Portals & Client Management | Rolodex Rebels",
  metaDescription:
    "Give customers secure accounts to see requests, bookings, orders, documents and membership resources through a website built for your business.",
  eyebrow: "Web & Digital Solutions / Customer Management & Portals",
  h1: "Custom Customer Portals & Client Management",
  supportingHeadline: "Build better relationships beyond the first enquiry.",
  intro: [
    "We build websites that give customers a useful, private place to sign in and access the services they need. They could check a booking, find a document, see an order or manage a request.",
    "We'll design the customer account area, often called a customer portal, around your business and the information customers are allowed to see. Give your team an easier way to keep track of customer requests and follow up.",
  ],
  heroImage: "/web-dev/customer-portals.jpg",
  heroImageAlt:
    "Professional services consultant and client discussing a project at an oak table in a bright modern London office",
  heroCaption: "Private customer accounts, resources & staff follow-up",
  moreUseful: {
    heading: "Make every customer interaction more useful",
    paragraphs: [
      "If customer information is spread across emails, spreadsheets and different systems, staff may spend time looking for details and customers may need to ask the same questions repeatedly.",
      "A well-designed customer account area makes it easier for people to see what's happening and helps your team know what needs attention.",
    ],
  },
  capabilitiesHeading: "Features for your customers and your team",
  capabilities: [
    {
      title: "Customer and contact records",
      copy: "Keep the useful details your team needs, including contact information, enquiries, business relationships and service history. Agree what information can be collected, who can see it and how long it is kept.",
    },
    {
      title: "Enquiries and requests",
      copy: "Send website enquiries to the right person or team. Help staff see new requests, who is managing them and which need a follow-up.",
    },
    {
      title: "Secure customer accounts",
      copy: "Give customers their own sign-in and a safe way to recover access. Each customer sees only the information they are allowed to access.",
    },
    {
      title: "Services, bookings and orders",
      copy: "Customers can view relevant requests, bookings, agreed services, previous orders or progress, where your existing systems support it.",
    },
    {
      title: "Documents and resources",
      copy: "Share the right guides, quotes, downloads and documents with the customers who should see them.",
    },
    {
      title: "Member areas",
      copy: "Let members register, sign in and find exclusive content or resources. We can explore suitable membership, renewal and payment options if your project needs them.",
    },
    {
      title: "Customer communications",
      copy: "Keep people up to date with requests, bookings or service information. Customers can choose whether they want to receive marketing emails separately.",
    },
    {
      title: "Staff access",
      copy: "Give different staff access to the tools and information they need for their jobs, rather than giving everyone access to all customer or financial information.",
    },
  ] satisfies TitledCopy[],
  portalJourney: {
    heading: "A customer account area that suits your business",
    label: "Illustrative example: a training provider",
    copy: "A customer finds a course on your website and registers through the agreed booking or registration system. Once their account is set up, they can sign in to find their course details, resources and relevant updates. Staff can see enquiries and follow up with the appropriate people.",
    closing:
      "Whether you need a simple account area or a more specialised member website, we'll work out which features are useful.",
  },
  connectWithoutRebuilding: {
    heading: "Work with the systems you already use",
    paragraphs: [
      "If you have a customer management, booking, membership, shop or document system, we'll check how it can connect to the website we're building for you. We'll agree what customers and staff need to see and do, and test that they can only access the appropriate information.",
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
        "It's a private part of your website where customers sign in to find information or use services, such as checking requests, bookings, documents or orders.",
    },
    {
      question: "Can customers view documents or see the progress of a service online?",
      answer:
        "Yes, where suitable systems support it. We'll agree what customers are allowed to see and make sure those documents and updates are kept private.",
    },
    {
      question: "Can you create a membership website with exclusive resources?",
      answer:
        "Yes. We can plan member sign-in, registration and private content. We'll agree any membership payments, renewals or access rules separately.",
    },
    {
      question: "Can the website connect to our existing customer management or booking system?",
      answer:
        "We can explore that as part of the website build. We'll check which information and actions your existing tools can safely share.",
    },
    {
      question: "Do I need a portal just to manage website enquiries?",
      answer:
        "Not necessarily. A good enquiry form and a clear staff inbox may be enough. A customer portal is useful when people need to come back and access information or services themselves.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Tell us what you want your customers to be able to do.",
    copy: "Let's discuss the website or private customer area you need, and how it can make everyday work easier.",
  },
};

export const rwd06 = {
  id: "RWD-06",
  path: "/web-development/business-solutions",
  serviceParam: "business-solutions",
  seoTitle: "Custom Website Features & Business Integrations | Rolodex Rebels",
  metaDescription:
    "Build a website that connects to your business tools, with custom features for enquiries, bookings, sales, stock, customer accounts and reporting.",
  eyebrow: "Web & Digital Solutions / Custom Business Solutions",
  h1: "Custom Website Features & Business Integrations",
  supportingHeadline: "Technology that works the way your business works.",
  intro: [
    "Some businesses need more than a website that explains their services. They need customers to place orders, book resources, request quotes or see the progress of their work online — while their team can manage the activity behind the scenes.",
    "We build websites with features that fit your business and connect to suitable tools you already use. We focus on the work you want your website to help you do, not on selling you another piece of software.",
  ],
  heroImage: "/web-dev/business-solutions.jpg",
  heroImageAlt:
    "Independent business operations workspace with organised studio equipment, shelving and a clean timber workstation",
  heroCaption: "Custom website features & connected business tools",
  startWithProblem: {
    heading: "Start with the problem, not the software",
    paragraphs: [
      "Do staff have to copy enquiries from email into another system? Is it difficult to keep track of sales, stock or bookings? Are customers calling just to find out the progress of a request?",
      "Tell us where time is being wasted or customers are getting stuck. We'll look at what your new website could do to make things easier.",
    ],
  },
  capabilitiesHeading: "Make your website work with your business",
  capabilities: [
    {
      title: "Enquiries and follow-up",
      copy: "Collect the right information in your website forms and direct it to the right person. Let staff see who's looking after each request and what needs to happen next. Where helpful, set up reminders.",
    },
    {
      title: "Bookings and service delivery",
      copy: "Connect requests, availability, quotes and schedules. More complex services might use repeat bookings, changes to requests, approvals, staff or supplier assignments, preparation instructions and printable service sheets, where the chosen systems support them.",
    },
    {
      title: "Online sales and payments",
      copy: "Connect a shop or booking experience to suitable checkout and payment services. Help your team manage confirmed orders, delivery, collections and relevant reports.",
    },
    {
      title: "Stock and retail",
      copy: "Explore links to product lists, stock, suppliers, purchasing, goods received and tills. Agree which tools keep the stock and sales records so your team isn't managing different versions of the same information.",
    },
    {
      title: "Customer accounts",
      copy: "Build private areas where customers or staff can see the right requests, resources, documents and actions for their jobs.",
    },
    {
      title: "Messages and updates",
      copy: "Connect website acknowledgements, service updates, reminders and newsletters to appropriate communication tools. Agree which messages should be sent automatically and which need staff approval.",
    },
    {
      title: "Business reports",
      copy: "Help your team see useful information about website enquiries, marketing, bookings, orders and service activity. Where appropriate, connect existing authorised financial reports or exports rather than building a new accounting or payment system.",
    },
    {
      title: "Connect existing business tools",
      copy: "Check whether your current customer management, scheduling or other business software can work with the new website. If it can't, we'll discuss a practical alternative rather than promise a connection that won't work.",
    },
  ] satisfies TitledCopy[],
  workflowTable: {
    heading: "See how it could work in practice",
    label: "Illustrative example: a studio and event-space hire business",
    rows: [
      {
        customer: "Looks at the spaces, equipment, facilities and available times.",
        business: "Keeps the website's approved pictures and details up to date.",
      },
      {
        customer: "Sends the dates and requirements for an event.",
        business: "Reviews the enquiry and checks availability.",
      },
      {
        customer: "Receives a tailored quote.",
        business: "Prepares options, records changes and holds a space if needed.",
      },
      {
        customer: "Accepts the quote and completes the agreed steps.",
        business: "Confirms the booking and updates the schedule.",
      },
      {
        customer: "Receives information before the visit.",
        business: "Prepares the space, coordinates staff or suppliers and sends updates.",
      },
    ],
    closing:
      "With suitable reporting, the business can also see which promotions and website pages generate enquiries and which become bookings.",
  },
  fitsToday: {
    heading: "A solution that fits your business today",
    paragraphs: [
      "We'll agree what's important, what your existing tools can do and where your website needs a custom feature. We can start with a small set of useful features and plan further work as your business grows.",
      "Custom features and business connections are offered as part of the websites we build.",
    ],
  },
  related: [
    { label: "Business Websites", href: "/web-development/business-websites" },
    { label: "E-commerce & Retail", href: "/web-development/ecommerce" },
    { label: "Bookings & Reservations", href: "/web-development/bookings" },
    { label: "Customer Management & Portals", href: "/web-development/customer-portals" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about website integrations",
  faqs: [
    {
      question: "Can you connect my new website to our existing software?",
      answer:
        "We can look at your existing customer, booking, shop or stock systems and check what connections they support before agreeing the website project.",
    },
    {
      question: "What is the difference between a standard website and a connected business website?",
      answer:
        "A standard business website explains what you do and helps customers get in touch. A connected website can also help your team handle tasks such as enquiries, approvals, bookings, orders and reporting.",
    },
    {
      question: "Can you help reduce the manual work our team does?",
      answer:
        "Where suitable, yes. For example, we can plan a way for a website enquiry to reach the right person without staff having to type the details in again. We'll agree what should happen automatically and what staff need to check.",
    },
    {
      question: "Do we need to replace our existing business systems?",
      answer:
        "Not necessarily. We prefer to keep the systems that work well and connect them where possible. If a particular connection won't work, we'll explain the alternatives.",
    },
    {
      question: "Can we start with one feature and add more later?",
      answer:
        "Yes. We can plan a new website around the most important customer or staff task first, with room for agreed additions as needed.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Tell us what you wish your website could do.",
    copy: "You don't need to explain the technical solution. Tell us where your business could save time or make life easier for customers.",
  },
};

export const rwd07 = {
  id: "RWD-07",
  path: "/web-development/digital-growth",
  serviceParam: "digital-growth",
  seoTitle: "Digital Marketing & SEO for Websites We Build | Rolodex Rebels",
  metaDescription:
    "Optional SEO, digital marketing, campaigns and helpful website reports for websites built by Rolodex. Help more customers discover your new site.",
  eyebrow: "Web & Digital Solutions / Digital Marketing & Growth",
  h1: "Digital Marketing & SEO for Websites We Build",
  supportingHeadline: "Get discovered. Understand what works. Keep growing.",
  intro: [
    "Building a great website is only the beginning. The right people need to find it, understand what you offer and take the next step.",
    "For websites we build, we offer optional digital marketing and search engine optimisation (SEO) support to help customers discover your business. We can also help you understand how your website is performing and where it could improve.",
  ],
  heroImage: "/web-dev/digital-growth.jpg",
  heroImageAlt:
    "Two digital strategists sketching a customer journey and search structure on paper beside a laptop in a bright studio",
  heroCaption: "Optional SEO, campaigns & clear reporting for websites we build",
  findYou: {
    heading: "Help the right customers find your website",
    items: [
      {
        title: "Search engine optimisation (SEO)",
        copy: "Understand what customers search for and plan useful pages around their needs. Improve how pages are named, written and linked together, and review which searches and pages bring people to your website.",
      },
      {
        title: "Website performance",
        copy: "Check that pages load well, work on phones, have working links and can be found by search engines. Focus on improvements that make a difference for customers.",
      },
      {
        title: "Local discovery",
        copy: "If your business serves particular areas, help customers find accurate information about your services and locations.",
      },
      {
        title: "Useful content",
        copy: "Plan service explanations, product guides, articles and answers to common questions that help customers choose your business.",
      },
    ] satisfies TitledCopy[],
  },
  campaigns: {
    heading: "Create campaigns that lead somewhere",
    items: [
      {
        title: "Campaign and launch pages",
        copy: "Create focused pages on your Rolodex-built website, or a separately agreed new campaign website, for product launches, seasonal promotions or events. Make it clear what people should do next.",
      },
      {
        title: "Digital business cards and link pages",
        copy: "Give customers one branded place to find your key services, contact details, offers and social links.",
      },
      {
        title: "Email newsletters",
        copy: "Plan useful updates, product news or offers for customers who've chosen to hear from you. Use suitable communication tools and respect their preferences.",
      },
      {
        title: "Social and digital promotion",
        copy: "Plan the words, imagery, website pages and customer actions around a promotion. Campaign management and advertising costs are agreed before any work or spend.",
      },
      {
        title: "See how campaigns perform",
        copy: "With the right information available, review newsletter responses, website visits and the actions customers take afterwards.",
      },
    ] satisfies TitledCopy[],
  },
  businessTerms: {
    heading: "Understand your website in business terms",
    intro:
      "We use the information available from the websites we build to help answer practical questions. Instead of giving you a report full of complicated numbers, we'll explain what the results mean and what you could do next.",
    rows: [
      {
        question: "How are people finding us?",
        evidence: "Search results, social media, emails, other websites and campaign links.",
      },
      {
        question: "What are people interested in?",
        evidence: "The pages, products, services and searches attracting attention.",
      },
      {
        question: "Is the website working well?",
        evidence: "How quickly pages load, phone usability, whether pages can be found and whether links and forms work.",
      },
      {
        question: "Are visitors taking the next step?",
        evidence: "Enquiries, bookings and completed purchases where we can measure them.",
      },
      {
        question: "Which marketing is helping?",
        evidence: "Visits and results linked to campaigns or newsletters where the information supports it.",
      },
      {
        question: "What should we improve next?",
        evidence: "Changes to content, pages or campaigns that could help more customers find you or take action.",
      },
    ],
    closing:
      "We make a clear distinction between a website visit, a click, an enquiry, a booking and a completed sale. Sometimes the available information can't show exactly how a customer found you, and we'll say so.",
  },
  cycle: {
    heading: "From reports to practical improvements",
    steps: [
      {
        title: "Measure",
        copy: "Agree what you want to achieve and start with the information we have.",
      },
      {
        title: "Understand",
        copy: "Look at where people come from, which pages they use and where they may need more help.",
      },
      {
        title: "Improve",
        copy: "Recommend changes that could help customers find your business or take the next step.",
      },
      {
        title: "Review",
        copy: "Check whether the changes have helped over time.",
      },
    ] satisfies TitledCopy[],
  },
  illustrativeJourney: {
    heading: "Example: growing enquiries for a service business",
    label: "Illustrative example",
    copy: "Imagine we build a website for a company with several services. Search and website results may show that people are looking for a particular service but struggling to find the right page. We can suggest clearer information, links or a simpler way to make an enquiry. Over time we can review whether those changes helped.",
    closing:
      "We cannot guarantee a particular search position or sales result. Our aim is to give you useful information and help you make practical improvements.",
  },
  related: [
    { label: "Business Websites", href: "/web-development/business-websites" },
    { label: "E-commerce & Retail", href: "/web-development/ecommerce" },
    { label: "Website Management & Support", href: "/web-development/website-management" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about SEO and digital marketing",
  faqs: [
    {
      question: "Can you help my new website appear in search results?",
      answer:
        "Yes. We include search-friendly pages in our website projects. If you choose ongoing SEO support for the website we build, we can review how people find it and look for ways to improve. No one can guarantee a particular search ranking.",
    },
    {
      question: "Do you offer SEO or marketing support for a website built by someone else?",
      answer:
        "Our Web & Digital Solutions marketing and growth support is only available for websites we build. If you're considering a replacement website, we can look at the useful content and search information from your current site as part of planning that project.",
    },
    {
      question: "Can you tell me which marketing brings enquiries or sales?",
      answer:
        "Where the right information is available, we can help you see which campaigns and website pages bring enquiries or completed sales. We'll explain when we can't establish the connection rather than guess.",
    },
    {
      question: "What will a performance report tell me?",
      answer:
        "Depending on the website and available information, it can show searches, visits, popular pages, newsletter responses, enquiries, sales or bookings — and suggest what to improve next.",
    },
    {
      question: "Can you help people discover my website through AI search tools?",
      answer:
        "We can make the website we build clear, useful and easy for search services to understand, including AI-assisted search. We cannot promise that a particular search or AI answer will mention your business.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Build a website with room to grow.",
    copy: "Planning a new website with Rolodex? Let's discuss how you want customers to find it and what ongoing help you'd like.",
  },
};

export const rwd08 = {
  id: "RWD-08",
  path: "/web-development/website-management",
  serviceParam: "website-management",
  seoTitle: "Website Hosting, Maintenance & Support | Rolodex Rebels",
  metaDescription:
    "Optional hosting, updates, content support, website maintenance and backup arrangements exclusively for websites built by Rolodex.",
  eyebrow: "Web & Digital Solutions / Website Management & Support",
  h1: "Website Hosting, Maintenance & Support",
  supportingHeadline: "Your website should keep working for you after launch.",
  intro: [
    "When we build your website, we can also look after it for you.",
    "Our hosting, maintenance and ongoing website care are exclusively available for websites built by Rolodex. It's a natural extension of the work we do to design and build your site, helping you keep it useful, up to date and working well as your business changes.",
  ],
  heroImage: "/web-dev/website-management.jpg",
  heroImageAlt:
    "Business owner and digital specialist calmly reviewing a website on a laptop together at a clean desk in a sunlit office",
  heroCaption: "Optional hosting & care exclusively for websites we build",
  capabilitiesHeading: "Look after your website after launch",
  capabilities: [
    {
      title: "Website hosting and domain care",
      copy: "We can arrange hosting for the website we build, help you manage its website address (domain) and agree who looks after renewals. If we're replacing your existing site, we'll plan how to move what you need to the new one.",
    },
    {
      title: "Updates and maintenance",
      copy: "Keep agreed website software up to date, check that important features still work after changes and plan maintenance with your business in mind.",
    },
    {
      title: "Security and access",
      copy: "Agree how website administration is managed, who can access it and how security-related issues or account changes will be handled.",
    },
    {
      title: "Content updates",
      copy: "Keep agreed service information, team details, projects, news, images and campaign pages current. We can help your team use the website's editing tools or agree that we make routine changes for you. Major design changes and new features are separate projects.",
    },
    {
      title: "Images and downloads",
      copy: "Help keep photographs, graphics and documents organised, correctly sized, easy to use and approved for your website.",
    },
    {
      title: "Website health",
      copy: "Check that important pages load, links and forms work, and the site remains easy to use on phones. Identify issues that could affect customers.",
    },
    {
      title: "Connected features",
      copy: "If we've built a shop, bookings or customer accounts, we'll agree how those website connections are supported and who helps if an outside service has an issue.",
    },
    {
      title: "Backups and recovery",
      copy: "Agree what will be backed up and how the website can be restored if something goes wrong. External business systems may need their own backup arrangements.",
    },
  ] satisfies TitledCopy[],
  supportLevels: {
    heading: "Choose the support that suits your team",
    closing:
      "We'll agree what's included, who is responsible and what it costs. You should know what your team can manage, what we look after and when a bigger change needs a separate quote.",
  },
  illustrativeExample: {
    heading: "A practical ongoing relationship",
    label: "Illustrative example: a professional services business",
    copy: "Imagine we've built the company's new website. Its staff can keep agreed service and project information up to date. Where agreed, we check that important pages and forms work. When a new service or campaign is planned, we can discuss what needs changing and how to help customers find it.",
    closing: "The aim is a website that remains useful long after launch.",
  },
  related: [
    { label: "Business Websites", href: "/web-development/business-websites" },
    { label: "E-commerce & Retail", href: "/web-development/ecommerce" },
    { label: "Digital Marketing & Growth", href: "/web-development/digital-growth" },
    { label: "Custom Business Solutions", href: "/web-development/business-solutions" },
  ] satisfies RelatedLink[],
  faqsHeading: "Frequently asked questions about website hosting and maintenance",
  faqs: [
    {
      question: "Do you host or maintain websites built by someone else?",
      answer:
        "No. We provide hosting, maintenance, content support and ongoing website care only for websites we build. If you'd like us to design and build a replacement for your current website, we can discuss care for the new site.",
    },
    {
      question: "Can you arrange hosting and move my old website over?",
      answer:
        "As part of building a replacement website, we can agree how to move useful content, manage its address and arrange hosting for the new site. We don't offer standalone hosting or website transfers.",
    },
    {
      question: "What does ongoing website maintenance include?",
      answer:
        "Depending on the arrangement for your Rolodex-built website, it can include agreed software updates, security-related checks, testing links and forms, and support for the website's connections. We'll agree what's included and how support works.",
    },
    {
      question: "Can you help me update content on my website?",
      answer:
        "Yes, for websites we've built. We can agree help with routine content updates such as service details, images and news, or show your team how to make those changes.",
    },
    {
      question: "Will my website be backed up?",
      answer:
        "We'll agree backup and recovery arrangements for the site we build. We'll explain what's covered and whether other business systems need separate backups.",
    },
  ] satisfies FaqItem[],
  closing: {
    heading: "Let's discuss your new website and how to look after it.",
    copy: "If you're planning a website with Rolodex, tell us what you need from the site and how much ongoing help you would like. If we have already built your website, get in touch through our existing contact route to discuss your agreed support.",
  },
};
