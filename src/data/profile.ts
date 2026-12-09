// Single source of truth for everything the site says about Shubham.
// The page, the command menu and the terminal all read from here.

export const profile = {
  name: "Shubham Sale",
  initials: "SS",
  role: "Full stack developer",
  location: "Nashik, Maharashtra (open to Pune or remote)",
  email: "saleshubham2121@gmail.com",
  github: "https://github.com/sale-shubham",
  githubHandle: "sale-shubham",
  linkedin: "https://www.linkedin.com/in/shubham-sale28",
  linkedinHandle: "shubham-sale28",
  resume: "https://drive.google.com/file/d/1xzY3gnylgyLoDIxgKuh4FAiowR0YPhHY/view?usp=sharing",
  whatsapp: "917709295725",
  whatsappDisplay: "+91 77092 95725",
  tagline: "I build the software businesses run on.",
  intro:
    "3+ years shipping ERPs, SaaS products and real-time apps with React, Next.js, Node.js and NestJS, from database design to deployment on AWS.",
  status: "Open to full-time roles in Pune or remote, and freelance projects.",
  about: [
    "I'm Shubham, a full stack developer in Nashik. For over three years at AI Alpha Tech I've built production systems: a multi-tenant cloud ERP, ERPs for manufacturers, a housing-society SaaS, clinic software, and plant tools that read weighbridges. On my own I built NobleBid, a live auction marketplace you can try.",
    "I'm open to full-time roles where I can own features end to end, and I take on freelance projects for businesses that need custom software. Either way, you get one person who can plan the system, design the database, build the web app and APIs, and run it on AWS.",
  ],
  aboutHeading: "One developer, from database to deployment.",
} as const;

export const DEFAULT_WHATSAPP_TEXT = "Hi Shubham, I'd like to discuss a project.";

/** Link to a WhatsApp chat with Shubham, optionally with a prefilled message. */
export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${profile.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/**
 * Gmail web compose link to Shubham, optionally with a subject and body.
 * Used instead of mailto: because mailto: needs a desktop mail app, and many
 * visitors (laptops with only Gmail in the browser) have none set up.
 */
export function emailLink(subject?: string, body?: string): string {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: profile.email });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

/** Plain mailto: link to Shubham, for visitors who want their default mail app. */
export function mailtoLink(subject?: string, body?: string): string {
  const parts: string[] = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${profile.email}${parts.length ? `?${parts.join("&")}` : ""}`;
}

export type Service = {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  examples: string;
};

export const services: Service[] = [
  {
    id: "business-software",
    title: "Custom business software and ERP",
    description:
      "Replace spreadsheets and paper with a system built around how your business actually works: inventory, purchases, sales, production, ledgers and approvals.",
    deliverables: ["Inventory and stock ledgers", "Purchase and sales flows", "Multi-location stock and transfers", "Roles and approvals", "Audit trail"],
    examples: "Like Mosaic ERP, Unikorn Coatings ERP and the Taparia Tools systems",
  },
  {
    id: "saas",
    title: "Web apps and SaaS products",
    description:
      "Multi-user platforms with sign-up, subscriptions, role-based access and admin panels, ready to grow from your first customers to many.",
    deliverables: ["User accounts and roles", "Subscriptions and payments", "Admin panel", "Multi-tenant data"],
    examples: "Like Mosaic ERP, Chairman Saheb and NobleBid",
  },
  {
    id: "dashboards",
    title: "Dashboards and internal tools",
    description:
      "Clear dashboards and reports for the numbers you check every day, with exports to Excel, PDF and Tally.",
    deliverables: ["Charts and KPIs", "Excel and PDF exports", "Tally exports", "Search and filters"],
    examples: "Like the production and carton dashboards for Taparia Tools",
  },
  {
    id: "integrations",
    title: "APIs, integrations and automation",
    description:
      "Connect your software to the tools you already use: payment gateways, WhatsApp, email, Google Sheets, AI and even hardware on the shop floor.",
    deliverables: ["REST APIs", "Razorpay payments", "WhatsApp and email alerts", "Hardware and OCR"],
    examples: "Like the HCON weighbridge integration",
  },
  {
    id: "websites",
    title: "Business websites",
    description: "Fast, search-friendly websites with a clear message, contact forms and pages you can update.",
    deliverables: ["Responsive design", "SEO setup", "Contact and enquiry forms", "Content pages"],
    examples: "Like the Unikorn Coatings and Rise Vitalis websites",
  },
  {
    id: "cloud",
    title: "Cloud deployment and support",
    description:
      "Your app set up properly on AWS with automatic deploys, backups and monitoring, plus fixes and new features after launch.",
    deliverables: ["AWS Lambda and Amplify", "CI/CD pipelines", "Custom domains and SSL", "Ongoing maintenance"],
    examples: "Every project above runs on AWS",
  },
];

export const processSteps: { title: string; description: string }[] = [
  {
    title: "Discovery call",
    description:
      "We talk through your business, the problem and what a good result looks like. You get an honest view of what to build first.",
  },
  {
    title: "Scope and proposal",
    description:
      "A written scope with features, timeline and cost, so you know exactly what you're getting before work starts.",
  },
  {
    title: "Build in short cycles",
    description: "Regular demos on a live staging link, so you see progress and can change direction early.",
  },
  {
    title: "Launch and support",
    description:
      "I deploy to AWS, hand over access and documentation, and can stay on for fixes and new features.",
  },
];

export type FlowNode = { title: string; detail: string };

export type Project = {
  slug: string;
  name: string;
  client: string;
  tagline: string;
  summary: string;
  points: string[];
  stack: string[];
  credit: string;
  role: string;
  /** Each inner array is one stage of the flow, left to right. Titles and details must be 18 characters or fewer. */
  flow: FlowNode[][];
  flowLabel: string;
  /** The first link is the primary "try it" link. */
  links?: { label: string; url: string }[];
  /** Replaces the dialog's default footer text. */
  footer?: string;
};

const CREDIT = "Built at AI Alpha Tech";
const ROLE = "Full stack developer";
const PERSONAL = "Personal project";
const MAIN = "Main developer";

export const projects: Project[] = [
  {
    slug: "noblebid",
    name: "NobleBid",
    client: "Personal project, online auctions",
    tagline: "A live auction marketplace you can try: bid in real time, set a max bid and pay with Razorpay.",
    summary:
      "A real-time online auction marketplace where one member account can both buy and sell. Bids update live over WebSockets, auctions close on a schedule, and winners pay through Razorpay. I rebuilt an older MERN app on my own as a Next.js PWA on a serverless AWS API.",
    points: [
      "Live bidding over WebSockets, with max (proxy) bids, hidden reserve prices and Buy It Now.",
      "A scheduled Lambda closes auctions every minute; winners check out through Razorpay Route, with seller payouts and commissions.",
      "Trust features: seller reviews, lot Q&A, report moderation, bid deposits, strikes for winners who don't pay, and shill-bid risk scans.",
      "Money is stored as BigInt paise, with an admin-set price ceiling.",
      "Email and web push alerts go through an SQS worker with a dead-letter queue.",
      "150+ Vitest test files and Playwright end-to-end specs. The code is public on GitHub.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "WebSockets", "Razorpay", "AWS Lambda", "SQS"],
    credit: PERSONAL,
    role: "Solo developer",
    links: [
      { label: "Try the app", url: "https://bidsapp.shubsale.in" },
      { label: "Website", url: "https://noblebids.shubsale.in" },
      { label: "App code", url: "https://github.com/sale-shubham/bids-app" },
      { label: "API code", url: "https://github.com/sale-shubham/bids-api" },
      { label: "Website code", url: "https://github.com/sale-shubham/bids-website" },
    ],
    footer: "Personal project. The app is live, so sign up and place a bid. The code is public on GitHub.",
    flowLabel: "How a bid becomes a sale",
    flow: [
      [{ title: "Member", detail: "buys and sells" }],
      [{ title: "Live bidding", detail: "WebSockets" }],
      [{ title: "Close and pay", detail: "Razorpay Route" }],
      [{ title: "Alerts", detail: "SQS, web push" }],
    ],
  },
  {
    slug: "mosaic",
    name: "Mosaic ERP",
    client: "Multi-tenant SaaS ERP",
    tagline: "One ERP that every company uses as its own: its own modules, fields, roles and brand.",
    summary:
      "A multi-tenant cloud ERP and AI Alpha Tech's own product. Each company switches on the modules it needs, adds its own fields and roles, and sees its own logo and colours. PostgreSQL row-level security keeps every company's data apart, and each business area runs as its own AWS Lambda.",
    points: [
      "Main developer, across the API and the Next.js web app.",
      "Tenant isolation inside PostgreSQL with row-level security, across 16 Lambda services and 13 shared packages.",
      "Finance books: vouchers, bank reconciliation, GST summaries, TDS registers, statements and year-end close.",
      "GST invoice and credit-note PDFs made with PDFKit and emailed through Amazon SES, from an event-driven SQS and EventBridge outbox.",
      "Inventory with batches, serials, expiry and recalls, plus gate weighments read from weighbridges and photos.",
      "Per-company feature switches enforced in the API and the database, with a role-permission catalogue and audit logs.",
      "460+ API test files on real PostgreSQL, 160+ web test files and 30+ Playwright specs, deployed through GitHub Actions.",
    ],
    stack: ["TypeScript", "Bun", "ElysiaJS", "PostgreSQL", "TypeORM", "Next.js", "TanStack Query", "AWS Lambda", "SQS", "EventBridge", "Cognito"],
    credit: CREDIT,
    role: MAIN,
    footer: "AI Alpha Tech's own product. Shown with credit to the company; code is private.",
    flowLabel: "How a company's request moves through Mosaic",
    flow: [
      [{ title: "Company users", detail: "Next.js, own brand" }],
      [{ title: "Sign-in and roles", detail: "Cognito, RBAC" }],
      [{ title: "Module Lambdas", detail: "Bun, ElysiaJS" }],
      [{ title: "Data and events", detail: "Postgres RLS, SQS" }],
    ],
  },
  {
    slug: "chairman-saheb",
    name: "Chairman Saheb",
    client: "Housing society SaaS",
    tagline: "Society management for chairmen, residents and watchmen, on web and mobile.",
    summary:
      "A subscription SaaS for Indian housing societies. Chairmen run maintenance billing, finances, notices and meetings; residents pay dues and book amenities; watchmen manage visitor entry. It runs as a Flutter mobile app and a Next.js web panel on one API.",
    points: [
      "Ran a security audit across the API, web panel and Flutter app. It found 43 issues, 3 critical, and I fixed the critical and high ones.",
      "The critical bugs were unauthenticated society deletion, an unauthenticated structure rewrite and mass assignment of bank details. I also fixed a cross-society role leak.",
      "Added financial-year GST invoice numbering for society billing.",
      "Maintenance billing, receipts and statements. Residents pay by UPI or bank transfer and upload proof; admins verify.",
      "Societies pay for plans through Razorpay. Ad leads import from Google Sheets into a built-in CRM.",
      "About 600 Playwright tests in 53 specs run nightly in GitHub Actions.",
    ],
    stack: ["Next.js", "Flutter", "Node.js", "Express", "MongoDB", "Razorpay", "AWS Lambda", "Playwright"],
    credit: CREDIT,
    role: ROLE,
    flowLabel: "How a society's data moves through the platform",
    flow: [
      [{ title: "Society members", detail: "Flutter, Next.js" }],
      [{ title: "Secure API", detail: "JWT, society roles" }],
      [{ title: "Data & payments", detail: "MongoDB, Razorpay" }],
      [{ title: "Cloud & QA", detail: "Lambda, Playwright" }],
    ],
  },
  {
    slug: "unikorn",
    name: "Unikorn Coatings ERP",
    client: "Powder coatings manufacturer",
    tagline: "Inventory, purchases, sales and ledgers for a powder-coatings maker, plus its public website.",
    summary:
      "A custom ERP for a powder-coatings manufacturer in Nashik with several plants and warehouses: purchases, sales, multi-location stock and party ledgers. The company's public website was rebuilt too, with a full RAL colour catalogue.",
    points: [
      "Stock across plants and warehouses, with append-only ledgers and transfers the receiver must accept.",
      "Conditional stock updates and unique ledger keys stop overselling and double posting.",
      "Purchases with freight and packing charges, invoiced and non-invoiced sales, returns and gapless GST invoice numbers per financial year.",
      "Party ledgers, expenses and maker-checker payment approvals, with Tally-style ledger PDFs, a Tally stock-item export and Excel reports.",
      "Custom roles with a permission grid, an audit trail and real-time notifications.",
      "A public website with the 216-shade RAL Classic catalogue and a contact form.",
    ],
    stack: ["Next.js", "React", "Node.js", "Express", "PostgreSQL", "Prisma", "AWS Lambda", "AWS Amplify"],
    credit: CREDIT,
    role: ROLE,
    flowLabel: "How the ERP turns daily work into ledgers",
    flow: [
      [{ title: "Staff ERP app", detail: "Next.js, React" }],
      [{ title: "Secure API", detail: "Express on Lambda" }],
      [{ title: "Ledger database", detail: "Postgres, Prisma" }],
      [{ title: "Alerts & website", detail: "WebSocket, S3" }],
    ],
  },
  {
    slug: "hcon",
    name: "HCON weighbridge system",
    client: "Ready-mix concrete plants",
    tagline: "An offline-first plant app that reads truck weights from a photo.",
    summary:
      "Plant operations for a ready-mix concrete business with two plants: inward raw material, outward concrete challans and live stock. Operators photograph the weighbridge display and number plate, and AI pre-fills the fields for them to confirm. It works offline and syncs later.",
    points: [
      "Offline-first: saves queue in an IndexedDB outbox and sync later. Idempotency keys mean retries never create duplicates.",
      "Operators photograph the weighbridge display and number plate. GPT-4o reads them, pre-fills the form and the operator confirms.",
      "Inward is one form that completes when gross and tare are in, then stock posts automatically. Slips export as JPEG.",
      "Outward concrete is recorded in cubic metres by grade and delivery mode, on two-copy A4 PDF challans.",
      "An atomic stock ledger and a role builder with fine-grained permissions.",
      "A Python RS232 agent is built and ready to integrate. It serves only stable, fresh readings.",
    ],
    stack: ["React", "TypeScript", "Python", "Node.js", "Express", "PostgreSQL", "Prisma", "AWS Lambda"],
    credit: CREDIT,
    role: ROLE,
    flowLabel: "How a truck photo becomes a challan",
    flow: [
      [{ title: "Photo capture", detail: "Photo, GPT-4o" }],
      [{ title: "Record weighment", detail: "React, outbox" }],
      [{ title: "Process & store", detail: "Lambda, Postgres" }],
      [{ title: "Challans & reports", detail: "PDF, Excel, S3" }],
    ],
  },
  {
    slug: "rise-vitalis",
    name: "Rise Vitalis",
    client: "Rehabilitation clinics",
    tagline: "Practice management for rehab doctors, built with India's DPDP data protection law in mind.",
    summary:
      "A multi-tenant platform where rehabilitation doctors manage patients, specialty follow-ups, appointments and finances, while a super admin approves doctors and manages site content.",
    points: [
      "Doctor self-registration with an approval pipeline, and per-device sessions with JWT and OTP.",
      "Patient records with documents, a same-day queue and specialty follow-ups such as paediatric OT, MSK, neuro and oncology.",
      "Recurring appointments on a calendar, session and package billing, and PDF summaries.",
      "WhatsApp reminders through Meta's Cloud API, queued on SQS with retries and a dead-letter queue, plus a delivery log.",
      "DPDP work: doctor-confirmed consent stamped on the server, guardian details for minors, audit logs, a breach register, and patient records and files erased in one transaction.",
      "A security review that fixed tenant-isolation and privilege-escalation holes.",
    ],
    stack: ["Next.js", "React", "Material UI", "Node.js", "Express", "MongoDB", "AWS Lambda", "SQS", "WhatsApp API"],
    credit: CREDIT,
    role: ROLE,
    flowLabel: "How a clinic's day flows through the system",
    flow: [
      [{ title: "Public site", detail: "Next.js" }],
      [{ title: "Doctor onboarding", detail: "Super admin, JWT" }],
      [{ title: "Clinical workflow", detail: "Follow-ups, visits" }],
      [{ title: "Billing & alerts", detail: "PDF, WhatsApp" }],
    ],
  },
  {
    slug: "pms",
    name: "Production management system",
    client: "Taparia Tools, manufacturing",
    tagline: "Factory output to incentive pay, without the manual payroll work.",
    summary:
      "Tracks daily production and workforce activity on the factory floor, and works out incentive pay for temporary and permanent staff from configurable factory rules.",
    points: [
      "Main developer. Automated incentive calculations from configurable business rules and versioned rate tables, replacing manual payroll work.",
      "SAP quantity import and efficiency per department and operation, with safe recalculation of a whole pay cycle after a rate change, with a preview.",
      "Added idle-time tracking and shift validation so payroll matches what happened on the floor.",
      "Built dashboards and reports for workforce productivity, machine utilization and output.",
      "Tuned REST APIs and MSSQL queries to handle large volumes of production records.",
    ],
    stack: ["NestJS", "TypeScript", "TypeORM", "MSSQL", "Next.js", "Material UI", "React Hook Form", "Zod"],
    credit: CREDIT,
    role: MAIN,
    flowLabel: "How a production entry becomes incentive pay",
    flow: [
      [{ title: "Production entry", detail: "Next.js, Zod" }],
      [{ title: "Shift validation", detail: "NestJS, RBAC" }],
      [{ title: "Incentive engine", detail: "factory rules" }],
      [{ title: "Payroll reports", detail: "MSSQL, TypeORM" }],
    ],
  },
  {
    slug: "cms",
    name: "Carton management system",
    client: "Taparia Tools, packaging",
    tagline: "Carton planning for mixed orders, worked out by the system.",
    summary:
      "Decides which cartons to use for standard and assorted orders, replacing carton planning that used to be done by hand. It packs products in 3D within a 24 kg limit per carton and prints labels and challans.",
    points: [
      "Improved the carton optimizer: longest side first, fit each product into open cartons before opening a new one, and a 24 kg limit fix.",
      "Utilization is calculated per carton, and the packer prefers cartons at least 40% full.",
      "Built order import from the ERP's Excel export, with errors reported per row.",
      "Built master carton management, with configurable carton specifications and product-to-carton mappings.",
      "Built the first label PDFs with QR codes and delivery challans that group identical cartons into case ranges.",
      "Fixed the nightly backup so completed orders are never deleted without a confirmed backup.",
    ],
    stack: ["NestJS", "TypeScript", "TypeORM", "MSSQL", "Next.js", "Material UI", "React Hook Form", "Zod"],
    credit: CREDIT,
    role: MAIN,
    flowLabel: "How an order becomes labels and challans",
    flow: [
      [{ title: "Order import", detail: "Excel, Next.js" }],
      [{ title: "Packing rules", detail: "NestJS, mappings" }],
      [{ title: "Carton optimizer", detail: "3D fit, 24 kg" }],
      [{ title: "Labels, challan", detail: "PDF, QR" }],
    ],
  },
  {
    slug: "p2x",
    name: "P2X B2B marketplace",
    client: "B2B buying and selling platform",
    tagline: "Verified members, with seller details behind subscription plans.",
    summary:
      "A B2B marketplace where members buy and sell. Razorpay subscription plans decide which seller details, such as price, city and contact, a member can see.",
    points: [
      "Built OTP login with JWT sessions for members, where one member can both buy and sell, and for platform admins.",
      "Implemented Razorpay recurring subscriptions. Each plan is a set of feature flags that decide which seller details a member sees.",
      "Built search and filtering, and buying requirements that sellers answer through in-app chat over WebSockets and web push.",
      "Added GST verification through the GST portal's OTP.",
      "Built admin dashboards for subscriptions, listing moderation and platform analytics.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Razorpay", "AWS Lambda"],
    credit: CREDIT,
    role: ROLE,
    flowLabel: "How a member reaches seller data",
    flow: [
      [
        { title: "Member", detail: "buys and sells" },
        { title: "Admin", detail: "moderates" },
      ],
      [{ title: "Auth and roles", detail: "OTP, JWT" }],
      [{ title: "Plan check", detail: "feature flags" }],
      [{ title: "Seller listings", detail: "Postgres, Prisma" }],
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["TypeScript", "JavaScript (ES6+)", "React", "Next.js", "TanStack Query", "Zustand", "Material UI", "Tailwind CSS", "React Hook Form", "Zod", "PWA", "HTML", "CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "Express", "ElysiaJS", "Bun", "REST APIs", "WebSockets", "JWT auth", "RBAC", "Microservices", "Event-driven architecture"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "SQL Server", "MongoDB", "Prisma", "TypeORM", "Row-level security"],
  },
  {
    group: "Cloud and DevOps",
    items: ["AWS Lambda", "S3", "SQS", "EventBridge", "SES", "Cognito", "CloudFront", "Amplify", "Serverless Framework", "Docker", "GitHub Actions"],
  },
  {
    group: "Testing",
    items: ["Jest", "Vitest", "Playwright", "Supertest"],
  },
  {
    group: "Integrations",
    items: ["Razorpay", "WhatsApp Cloud API", "OpenAI GPT-4o", "Web Push"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "Postman", "DBeaver", "MongoDB Compass", "VS Code", "Figma"],
  },
  {
    group: "AI tools",
    items: ["Claude Code", "ChatGPT", "Cursor"],
  },
];

export type JourneyItem = {
  id: string;
  period: string;
  title: string;
  org: string;
  summary: string;
  points?: string[];
};

export const journey: JourneyItem[] = [
  {
    id: "ai-alpha",
    period: "Aug 2023 – Present",
    title: "Full Stack Developer",
    org: "AI Alpha Tech Pvt. Ltd., Nashik",
    summary:
      "Main developer on a multi-tenant cloud ERP and on manufacturing systems, and full stack developer on SaaS, healthcare and B2B products, with React, Next.js, Node.js, NestJS and TypeScript.",
    points: [
      "Delivered 7+ production systems end to end: database, APIs, web apps and AWS deployment.",
      "Ran a security audit of a housing-society SaaS that found 43 issues (3 critical), and fixed all critical and high-risk ones.",
      "Built about 600 Playwright end-to-end tests in 53 specs, run nightly in GitHub Actions.",
      "Built event-driven services on AWS Lambda, SQS and EventBridge, with tenant isolation through PostgreSQL row-level security.",
      "Built offline-first PWAs with IndexedDB outboxes and idempotent sync, and GPT-4o photo reading of weighbridge displays.",
    ],
  },
  {
    id: "mcs",
    period: "2021 – 2023",
    title: "Master of Computer Science",
    org: "Samarth College of Computer Science, Belhe (SPPU)",
    summary: "Graduated with a CGPA of 8.68.",
  },
  {
    id: "bcs",
    period: "2018 – 2021",
    title: "Bachelor of Computer Science",
    org: "Hon. B. J. College, Ale (SPPU)",
    summary: "Graduated with 84.1%.",
  },
];

export const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
