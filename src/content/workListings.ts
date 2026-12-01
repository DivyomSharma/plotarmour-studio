/**
 * Blueprints: systems and services the Studio can scope. They are not past client
 * projects, so they carry no client names, delivery status or results. Readiness
 * follows the owner's capability portfolio; see departments.ts.
 */
import { DEPARTMENT_NAMES, type DepartmentName, type Readiness } from "./departments";

export const BLUEPRINT_CATEGORIES = DEPARTMENT_NAMES;
export type BlueprintCategory = DepartmentName;

export interface Blueprint {
  /** Also the cover file name: /images/work/<slug>.webp (768x512). */
  slug: string;
  name: string;
  category: BlueprintCategory;
  readiness: Readiness;
  summary: string;
  features: [string, string, string];
  stack: string[];
}

type Row = [slug: string, name: string, summary: string, features: Blueprint["features"], stack: string[]];

const group = (category: BlueprintCategory, readiness: Readiness, rows: Row[]): Blueprint[] =>
  rows.map(([slug, name, summary, features, stack]) => ({ slug, name, category, readiness, summary, features, stack }));

export const BLUEPRINTS: Blueprint[] = [
  ...group("Engineering", "Core", [
    ["saas-subscription-platform", "Subscription SaaS platform", "A multi-tenant product with sign up, plans, billing and an admin view, ready for your first customers.", ["Tenant separation", "Plans and billing", "Admin console"], ["Next.js", "PostgreSQL", "Payment gateway"]],
    ["marketplace-platform", "Marketplace platform", "Brings sellers and buyers onto one platform with listings, orders and payouts you can follow.", ["Seller onboarding", "Listings and orders", "Payout records"], ["Next.js", "PostgreSQL", "Redis"]],
    ["legacy-modernisation", "Legacy software replacement", "Replaces spreadsheets and ageing desktop tools with a web system your whole team can use.", ["Process mapping", "Data migration", "Phased switchover"], ["React", "Node.js", "PostgreSQL"]],
  ]),
  ...group("Engineering", "Project-based", [
    ["cloud-migration", "Cloud migration", "Moves an ageing application to managed cloud hosting with automated releases and a rollback plan.", ["Readiness review", "Release pipeline", "Monitoring"], ["Docker", "GitHub Actions", "AWS or GCP"]],
  ]),
  ...group("Enterprise", "Core", [
    ["property-crm", "Property CRM", "Tracks leads, site visits, units and payments for developers and brokerages.", ["Lead pipeline", "Unit inventory", "Payment schedule"], ["Next.js", "PostgreSQL", "WhatsApp API"]],
  ]),
  ...group("Enterprise", "Project-based", [
    ["factory-erp", "Factory ERP", "Connects orders, purchase, production, quality and dispatch around how the floor actually works.", ["Job tracking", "Quality checks", "Dispatch and billing"], ["React", "Node.js", "PostgreSQL"]],
    ["school-erp", "School and college ERP", "Handles admissions, fees, attendance and results with separate views for staff, students and parents.", ["Admissions", "Fee collection", "Parent updates"], ["Next.js", "PostgreSQL", "Payment gateway"]],
    ["clinic-lab-system", "Clinic and lab system", "Runs registration, samples, reports and billing for clinics and diagnostic labs.", ["Sample tracking", "Report approval", "Billing"], ["React", "Node.js", "PostgreSQL"]],
    ["field-service-app", "Field service app", "Assigns jobs to technicians, works on weak networks and closes each visit with photo proof.", ["Job assignment", "Offline use", "Photo sign off"], ["Flutter", "SQLite", "FastAPI"]],
    ["inventory-warehouse", "Inventory and warehouse system", "Tracks stock by location with barcode scanning, transfers and dispatch from one record.", ["QR and barcode stock", "Transfers", "Dispatch notes"], ["Flutter", "Node.js", "PostgreSQL"]],
    ["procurement-desk", "Procurement desk", "Moves purchase requests through approval to order and receipt, with vendor history beside them.", ["Requisition approvals", "Purchase orders", "Vendor records"], ["React", "FastAPI", "PostgreSQL"]],
    ["hr-payroll", "Workforce and wages system", "Keeps attendance, shifts and wage calculation together, including piece rate work.", ["Shift planning", "Attendance", "Wage calculation"], ["Next.js", "PostgreSQL", "Mobile app"]],
    ["project-amc-tracker", "Project and service contract tracker", "Follows milestones, service visits and renewals so contracts do not lapse unnoticed.", ["Milestones", "Visit schedule", "Renewal reminders"], ["React", "Node.js", "PostgreSQL"]],
    ["garment-production", "Garment production system", "Follows fabric from stock through cutting, stitching and packing with costing per order.", ["Fabric inventory", "Stage tracking", "Order costing"], ["React", "FastAPI", "PostgreSQL"]],
  ]),
  ...group("Intelligence", "Core", [
    ["private-knowledge-search", "Private knowledge search", "Lets your team ask questions across manuals and procedures, on infrastructure you control.", ["Answers with sources", "Role based access", "Self hosted option"], ["Qdrant", "Open weight LLM", "Docker"]],
  ]),
  ...group("Intelligence", "Project-based", [
    ["gst-invoice-capture", "GST invoice capture", "Reads supplier invoices, checks GSTIN and totals, and prepares entries for your accounting software.", ["Field extraction", "Total and tax checks", "Tally export"], ["OCR", "Python", "Tally XML"]],
    ["transport-bilty-reader", "Transport bilty reader", "Turns lorry receipts and gate challans into structured records your dispatch team can search.", ["Mixed layouts", "Correction screen", "ERP handoff"], ["OCR", "FastAPI", "PostgreSQL"]],
    ["kyc-document-intake", "KYC document intake", "Collects identity documents, reads their fields and queues anything unclear for manual checking.", ["Guided upload", "Field extraction", "Access controlled storage"], ["OpenCV", "Python", "Object storage"]],
    ["contract-review-assistant", "Contract review assistant", "Pulls out dates, obligations and termination terms so a reviewer knows where to look first.", ["Clause finding", "Key date list", "Source highlighted"], ["LLM", "PyMuPDF", "Next.js"]],
    ["recommendation-engine", "Recommendation engine", "Suggests products from browsing and order history to shoppers on your store or app.", ["Related items", "Reorder prompts", "Test and compare"], ["Python", "Redis", "scikit-learn"]],
    ["owner-bi-dashboard", "Owner dashboard", "Brings sales, stock, collections and dispatch from separate tools into one daily view.", ["Source connectors", "Branch comparison", "Morning summary"], ["PostgreSQL", "dbt", "React"]],
  ]),
  ...group("Intelligence", "Emerging", [
    ["site-safety-vision", "Site safety vision", "Watches existing cameras for missing protective gear and entry into restricted zones, then alerts the supervisor.", ["Helmet and vest checks", "Restricted zone alerts", "Photo log of every event"], ["Python", "YOLO", "FastAPI"]],
    ["number-plate-gate", "Number plate gate control", "Reads vehicle plates at the gate, matches them to expected arrivals and keeps an entry register.", ["Plate reading", "Allow and hold lists", "Searchable gate log"], ["Python", "OpenCV", "PostgreSQL"]],
    ["line-defect-inspection", "Line defect inspection", "Checks parts on a production line for visible faults and sets doubtful pieces aside for a person to judge.", ["Camera station setup", "Pass, fail and review queue", "Defect trends by shift"], ["PyTorch", "OpenCV", "React"]],
    ["retail-footfall-insights", "Retail footfall insights", "Turns store camera feeds into visitor counts and heatmaps, without identifying individuals.", ["Entry counting", "Aisle heatmaps", "Daily store summary"], ["Python", "DeepStream", "Metabase"]],
    ["warehouse-stock-scan", "Warehouse stock scan", "Reads shelf labels and barcodes from a handheld or fixed camera and flags gaps against stock records.", ["Barcode and label reading", "Empty bin detection", "Count mismatch list"], ["Flutter", "Python", "PostgreSQL"]],
    ["physical-ai-data", "Physical AI data collection", "Coordinates sites and consenting participants to record first person task footage for robotics teams.", ["Site sourcing", "Consent records", "Annotation coordination"], ["Capture rigs", "Object storage", "Review tool"]],
  ]),
  ...group("Intelligence", "With partners", [
    ["machine-sensor-dashboard", "Machine monitoring dashboard", "Collects readings from equipment and raises an alert when a machine drifts from normal.", ["Sensor intake", "Threshold alerts", "Uptime view"], ["MQTT", "TimescaleDB", "Grafana"]],
  ]),
  ...group("Automation", "Core", [
    ["whatsapp-lead-qualifier", "WhatsApp lead qualifier", "Greets new enquiries, asks the questions your sales team would, and hands over the ready ones.", ["Hindi and English flows", "CRM sync", "Human handover"], ["WhatsApp Cloud API", "Node.js", "PostgreSQL"]],
    ["order-tracking-assistant", "Order tracking assistant", "Lets customers ask where an order is, start a return or reach a person, all inside WhatsApp.", ["Live order status", "Return requests", "Escalation to support"], ["WhatsApp Cloud API", "Node.js", "Redis"]],
    ["clinic-appointment-bot", "Clinic appointment assistant", "Books, moves and cancels appointments over chat and reminds patients before the visit.", ["Doctor wise slots", "Reminders", "Front desk view"], ["WhatsApp Cloud API", "Python", "PostgreSQL"]],
    ["student-helpdesk-bot", "Student helpdesk assistant", "Answers course, fee and deadline questions from your own documents and passes the rest to staff.", ["Answers from your material", "Deadline reminders", "Staff handover"], ["LLM with retrieval", "Next.js", "pgvector"]],
    ["payment-reminder-automation", "Payment follow up automation", "Sends polite payment reminders on schedule and shows which accounts need a call.", ["Reminder schedule", "Reconciliation list", "Escalation"], ["WhatsApp Cloud API", "Email", "PostgreSQL"]],
    ["shared-team-inbox", "Shared team inbox", "Puts customer messages from several channels in one queue with owners and status.", ["Assignment", "Quick replies", "Response history"], ["Next.js", "WhatsApp Cloud API", "Redis"]],
    ["employee-onboarding-flow", "Employee onboarding workflow", "Collects documents, assigns first week tasks and shows HR what is still pending.", ["Document collection", "Task checklist", "Status view"], ["Next.js", "Webhooks", "PostgreSQL"]],
  ]),
  ...group("Automation", "Project-based", [
    ["voice-booking-agent", "Voice booking agent", "Answers calls, takes bookings in Hindi or English and writes them into your calendar.", ["Call answering", "Calendar booking", "Call transcript"], ["LiveKit", "Whisper", "FastAPI"]],
    ["candidate-screening-bot", "Candidate screening assistant", "Runs a first round of questions with applicants and gives recruiters a summary to review.", ["Role based questions", "Voice or text answers", "Recruiter makes the decision"], ["LiveKit", "FastAPI", "PostgreSQL"]],
    ["loyalty-retention", "Loyalty and retention system", "Rewards repeat customers and reaches out when a regular goes quiet.", ["Points and rewards", "Segments", "Win back messages"], ["Node.js", "PostgreSQL", "Messaging APIs"]],
  ]),
  ...group("Creative", "Core", [
    ["brand-identity-kit", "Brand identity kit", "Builds the name system, logo, colour, type and templates a new company needs to look consistent.", ["Logo and usage rules", "Social and print templates", "Packaging and merchandise"], ["Figma", "Print production", "Design tokens"]],
    ["packaging-design", "Packaging and label design", "Designs boxes, labels and tags that are consistent with the brand and ready for print.", ["Dielines", "Label system", "Print ready files"], ["Figma", "Illustrator", "Print production"]],
    ["pitch-deck-studio", "Pitch and company profile design", "Turns your story and numbers into a clear deck and company profile your team can reuse.", ["Narrative structure", "Chart design", "Editable templates"], ["Figma", "PowerPoint", "Brand system"]],
    ["product-visualisation", "Product visualisation", "Produces mockups, catalogue images and renders before the physical sample exists.", ["Mockups", "Catalogue imagery", "Short motion clips"], ["Blender", "Figma", "Generative imaging"]],
  ]),
  ...group("Creative", "Project-based", [
    ["training-simulation-game", "Training simulation", "A browser based scenario that lets staff practise decisions and see where they went wrong.", ["Scenario design", "Scoring", "Progress reports"], ["TypeScript", "Three.js", "PostgreSQL"]],
  ]),
  ...group("Commerce", "Core", [
    ["d2c-storefront", "Direct to consumer storefront", "A fast online store with catalogue, checkout and the tracking your campaigns need.", ["Product pages", "Checkout and payments", "Order management"], ["Next.js", "Headless commerce", "Razorpay"]],
    ["b2b-ordering-portal", "B2B ordering portal", "Gives dealers their own prices, catalogue and order history, so orders stop living in phone calls.", ["Dealer pricing", "Credit limits", "Order status"], ["Next.js", "PostgreSQL", "Redis"]],
    ["corporate-merch-kits", "Corporate and welcome kits", "Curates, brands and packs employee and client kits to a fixed delivery date.", ["Item curation", "Branding approvals", "Packing and dispatch"], ["DTF and screen print", "Embroidery", "Packaging"]],
    ["campus-event-merch", "Event and campus merchandise", "Runs merchandise for fests, clubs and conferences with size collection and bulk delivery.", ["Artwork", "Size collection", "Bulk delivery"], ["DTF and screen print", "Order form", "Logistics"]],
  ]),
  ...group("Commerce", "Project-based", [
    ["retail-pos", "Retail billing and stock", "Connects counter billing to inventory and customer records across your stores.", ["Billing", "Live stock", "Customer history"], ["React", "PostgreSQL", "POS hardware"]],
  ]),
  ...group("Commerce", "With partners", [
    ["private-label-apparel", "Private label apparel", "Develops a clothing line under your brand through production partners, from sample to delivery.", ["Fabric and fit sampling", "Labels and tags", "Quality checks"], ["Garment sourcing", "Printing", "Partner production"]],
  ]),
  ...group("Growth", "Project-based", [
    ["performance-lead-funnel", "Performance lead funnel", "Pairs search and social ads with landing pages and tracking so each enquiry has a known source.", ["Campaign structure", "Landing pages", "Source tracking"], ["Google Ads", "Meta Ads", "GA4"]],
    ["local-search-presence", "Local search presence", "Fixes your business listing, site basics and review collection so nearby customers can find you.", ["Business Profile setup", "On page fixes", "Review requests"], ["Search Console", "GA4", "Business Profile"]],
    ["b2b-prospect-intelligence", "B2B prospect research", "Builds a researched list of companies and decision makers that match who you sell to.", ["Target definition", "Company research", "CRM import"], ["Research workflow", "Enrichment tools", "CRM"]],
    ["outreach-system", "Outreach and follow up system", "Organises personalised email and LinkedIn follow ups with replies tracked in your pipeline.", ["Message sequences", "Reply tracking", "Consent and opt out"], ["CRM", "Email", "Automation tools"]],
  ]),
  ...group("Operations", "Project-based", [
    ["digital-transformation-roadmap", "Digitisation roadmap", "Maps how work flows today and sets out what to automate first, what to buy and what to build.", ["Process mapping", "Build or buy advice", "Phased plan"], ["Workshops", "Process maps", "Architecture review"]],
    ["pilot-implementation", "Technology pilot execution", "Runs a pilot on a real site with local coordination, training and a clear report at the end.", ["Site selection", "Training", "Findings report"], ["Project plan", "Field team", "Reporting"]],
  ]),
  ...group("Operations", "With partners", [
    ["vendor-sourcing-desk", "Vendor sourcing", "Finds and compares suppliers or contract manufacturers and lays out quotations side by side.", ["Requirement brief", "Shortlist", "Quotation comparison"], ["Partner network", "Sample review", "Documentation"]],
  ]),
];
