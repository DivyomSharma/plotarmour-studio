/**
 * The eight client-facing service departments, from the owner's capability
 * portfolio (2026-12). Every capability group carries its honest delivery
 * readiness; do not upgrade a label without the owner confirming it.
 */
export type Readiness = "Core" | "Project-based" | "Emerging" | "With partners" | "With specialists";

export const READINESS_NOTE: Record<Readiness, string> = {
  Core: "We deliver this today.",
  "Project-based": "Scoped and staffed per project.",
  Emerging: "A growing capability, usually started as a pilot.",
  "With partners": "Delivered with partner companies.",
  "With specialists": "Requires qualified specialists we bring in.",
};

export const DEPARTMENT_NAMES = [
  "Engineering",
  "Enterprise",
  "Intelligence",
  "Automation",
  "Creative",
  "Commerce",
  "Growth",
  "Operations",
] as const;

export type DepartmentName = (typeof DEPARTMENT_NAMES)[number];

export interface CapabilityGroup {
  title: string;
  readiness: Readiness;
  items: string[];
}

export interface Department {
  slug: string;
  name: DepartmentName;
  purpose: string;
  intro: string;
  /** Blueprint cover reused as the department image. */
  cover: string;
  groups: CapabilityGroup[];
}

const g = (title: string, readiness: Readiness, items: string): CapabilityGroup => ({
  title,
  readiness,
  items: items.split("; "),
});

export const DEPARTMENTS: Department[] = [
  {
    slug: "engineering",
    name: "Engineering",
    purpose: "Software, websites, applications and platforms.",
    intro: "Bespoke digital products, from a first prototype to the platform a business runs on.",
    cover: "cloud-migration",
    groups: [
      g("Web and mobile", "Core", "Corporate websites and landing pages; Web applications, portals and dashboards; Android, iOS and cross-platform apps; Installable and offline-capable web apps"),
      g("Products and platforms", "Core", "MVPs and startup products; Subscription and multi-tenant SaaS; Community, marketplace and service platforms; White-label software"),
      g("Backend and upkeep", "Core", "Databases, APIs and authentication; Systems integration; Replacing legacy software and spreadsheets; Maintenance and feature development"),
      g("Cloud and infrastructure", "Project-based", "Hosting, CI/CD and containers; On-premises and hybrid setups; Role-based access and single sign-on; Backups, monitoring and recovery planning"),
      g("Certified security work", "With specialists", "Formal penetration testing; Security certification; Regulatory audits"),
    ],
  },
  {
    slug: "enterprise",
    name: "Enterprise",
    purpose: "Digitise and run business operations.",
    intro: "Business systems shaped around how your operation actually works, instead of a generic package you must adapt to.",
    cover: "factory-erp",
    groups: [
      g("Custom business software", "Core", "CRM, leads and quotations; Sales orders and customer portals; Internal tools and approval workflows; Owner and departmental dashboards"),
      g("Production and inventory", "Project-based", "Work orders, job cards and bills of material; Shop-floor tracking and quality control; Barcode and QR stock tracking; Warehouse transfers and dispatch"),
      g("Procurement, people and finance", "Project-based", "Requisitions, purchase orders and vendors; Attendance, shifts and wage calculation; Invoicing, receivables and reconciliation; Accounting integrations"),
      g("Projects, service and compliance", "Project-based", "Project milestones and field service; Service contracts and technician allocation; Document repositories and audit trails; Renewal reminders"),
    ],
  },
  {
    slug: "intelligence",
    name: "Intelligence",
    purpose: "AI, analytics and computer vision.",
    intro: "AI used where it removes real work, with a person kept in charge of decisions that matter.",
    cover: "private-knowledge-search",
    groups: [
      g("Assistants and integrations", "Core", "Business assistants and employee copilots; Chatbots for support and sales; AI features inside existing software; Search across business documents"),
      g("Agents, documents and private AI", "Project-based", "Tool-using agents with approvals; Invoice extraction and classification; Knowledge systems grounded in your files; Local and private model deployment"),
      g("Voice, prediction and recommendation", "Project-based", "Voice booking and enquiry handling; Recommendation and matching systems; Forecasting and custom models"),
      g("Data and business intelligence", "Project-based", "Pipelines, migration and cleaning; Spreadsheet digitisation; Sales and customer analytics; Automated management reports"),
      g("Computer vision", "Emerging", "Safety gear and restricted-area alerts; Visual defect inspection and counting; Number plate and gate intelligence; Footfall and queue analysis"),
      g("Physical AI data", "Emerging", "Factory sourcing for data collection; Onboarding consenting participants; Egocentric data collection coordination; Annotation coordination"),
      g("IoT and industrial hardware", "With partners", "Equipment monitoring; Sensor dashboards; Industrial camera integration"),
    ],
  },
  {
    slug: "automation",
    name: "Automation",
    purpose: "Connect systems and automate workflows.",
    intro: "Repetitive work across sales, support, finance and operations, handled by connected systems.",
    cover: "whatsapp-lead-qualifier",
    groups: [
      g("Business process automation", "Core", "Lead capture, CRM updates and follow-ups; Invoice processing and payment reminders; Onboarding and document collection; Task assignment, approvals and reports"),
      g("WhatsApp and messaging", "Core", "WhatsApp Business API and catalogues; Automated customer conversations; Shared team inboxes; Email, SMS and transactional notifications"),
      g("Customer journeys", "Project-based", "Appointment scheduling and ticketing; Onboarding and feedback collection; Self-service portals; Loyalty and retention systems"),
      g("Integrations", "Core", "APIs and webhooks; Data sync between tools; Forms and document generation"),
    ],
  },
  {
    slug: "creative",
    name: "Creative",
    purpose: "Brands, products and digital experiences.",
    intro: "Identity, interface and production design, made by the same team that builds the product and prints the merchandise.",
    cover: "brand-identity-kit",
    groups: [
      g("Brand identity", "Core", "Strategy, naming and messaging; Logos, type and colour systems; Corporate stationery; Brand guidelines"),
      g("Digital product design", "Core", "User journeys and wireframes; Interface design and prototypes; Design systems; Interactive websites"),
      g("Collateral and production", "Core", "Packaging, labels and print; Brochures, decks and company profiles; Social posts and ad creative; Mockups, renders and motion"),
      g("Games and interactive", "Project-based", "Browser games and multiplayer prototypes; Simulations and training experiences; Gamified learning and loyalty; Product configurators"),
      g("Large-scale 3D, AR and VR", "With specialists", "Advanced 3D production; AR and VR experiences; Large game production"),
    ],
  },
  {
    slug: "commerce",
    name: "Commerce",
    purpose: "Sales channels, merchandise and commerce infrastructure.",
    intro: "Selling online and putting product in people's hands, backed by our merchandise and clothing experience.",
    cover: "d2c-storefront",
    groups: [
      g("Online commerce", "Core", "D2C and wholesale stores; Payments, catalogue and variants; Order tracking, shipping and returns; Dealer portals and negotiated pricing"),
      g("Marketplaces and retail", "Project-based", "Multi-vendor marketplaces; Seller onboarding; Billing and POS integration; Memberships and recurring orders"),
      g("Merchandise and apparel", "Core", "T-shirts, polos, hoodies and jackets; DTF, screen, puff print and embroidery; College, corporate and event orders; Samples, sizing and quality checks"),
      g("Manufacturing coordination", "With partners", "Private-label apparel; Garment and fabric sourcing; Custom tags and packaging; Export coordination, subject to requirements"),
    ],
  },
  {
    slug: "growth",
    name: "Growth",
    purpose: "Customer acquisition and sales systems.",
    intro: "Measurable execution and infrastructure for finding customers. We do not guarantee revenue.",
    cover: "performance-lead-funnel",
    groups: [
      g("Sales infrastructure", "Project-based", "Prospect research and lead databases; CRM pipelines and reporting; Email and LinkedIn outreach workflows; Lead nurturing and segmentation"),
      g("Search and local presence", "Project-based", "Technical and on-page SEO; Google Business Profile; Review and feedback collection"),
      g("Campaigns and content", "Project-based", "Meta and Google campaigns; Social strategy and publishing; Landing pages and testing"),
      g("Research and measurement", "Project-based", "Competitor and market mapping; Attribution and conversion reporting"),
    ],
  },
  {
    slug: "operations",
    name: "Operations",
    purpose: "Procurement, workforce and implementation.",
    intro: "Help carrying a plan into the real world: suppliers, people, sites and rollout.",
    cover: "warehouse-stock-scan",
    groups: [
      g("Consulting and implementation", "Project-based", "Digitisation roadmaps and process mapping; Technology and build-or-buy advice; Preliminary technology due diligence; Implementation management"),
      g("Procurement and suppliers", "With partners", "Vendor sourcing and quotations; Product and material procurement; Contract manufacturing connections"),
      g("Pilots and partnerships", "Project-based", "Local execution of technology pilots; Training and adoption; Entry support for overseas companies in India"),
      g("Workforce coordination", "With partners", "Recruitment support and screening; Project-based and hospitality staffing coordination; Field onboarding and deployment"),
    ],
  },
];
