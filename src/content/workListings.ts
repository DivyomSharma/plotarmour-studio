/**
 * Blueprints: systems the Studio can build. They are not past client projects, so
 * they carry no client names, delivery status or results.
 */
export const BLUEPRINT_CATEGORIES = [
  "Computer vision",
  "WhatsApp and voice",
  "Document AI",
  "Data and AI",
  "Business software",
  "Cloud, growth and brand",
] as const;

export type BlueprintCategory = (typeof BLUEPRINT_CATEGORIES)[number];

export interface Blueprint {
  /** Also the cover file name: /images/work/<slug>.webp (768x512). */
  slug: string;
  name: string;
  category: BlueprintCategory;
  summary: string;
  features: [string, string, string];
  stack: string[];
}

type Row = [slug: string, name: string, summary: string, features: Blueprint["features"], stack: string[]];

const group = (category: BlueprintCategory, rows: Row[]): Blueprint[] =>
  rows.map(([slug, name, summary, features, stack]) => ({ slug, name, category, summary, features, stack }));

export const BLUEPRINTS: Blueprint[] = [
  ...group("Computer vision", [
    ["site-safety-vision", "Site safety vision", "Watches existing cameras for missing protective gear and entry into restricted zones, then alerts the supervisor.", ["Helmet and vest checks", "Restricted zone alerts", "Photo log of every event"], ["Python", "YOLO", "FastAPI"]],
    ["number-plate-gate", "Number plate gate control", "Reads vehicle plates at the gate, matches them to expected arrivals and keeps an entry register.", ["Plate reading", "Allow and hold lists", "Searchable gate log"], ["Python", "OpenCV", "PostgreSQL"]],
    ["line-defect-inspection", "Line defect inspection", "Checks parts on a production line for visible faults and sets doubtful pieces aside for a person to judge.", ["Camera station setup", "Pass, fail and review queue", "Defect trends by shift"], ["PyTorch", "OpenCV", "React"]],
    ["retail-footfall-insights", "Retail footfall insights", "Turns store camera feeds into visitor counts and heatmaps, without identifying individuals.", ["Entry counting", "Aisle heatmaps", "Daily store summary"], ["Python", "DeepStream", "Metabase"]],
    ["warehouse-stock-scan", "Warehouse stock scan", "Reads shelf labels and barcodes from a handheld or fixed camera and flags gaps against stock records.", ["Barcode and label reading", "Empty bin detection", "Count mismatch list"], ["Flutter", "Python", "PostgreSQL"]],
  ]),
  ...group("WhatsApp and voice", [
    ["whatsapp-lead-qualifier", "WhatsApp lead qualifier", "Greets new enquiries, asks the questions your sales team would, and hands over the ready ones.", ["Hindi and English flows", "CRM sync", "Human handover"], ["WhatsApp Cloud API", "Node.js", "PostgreSQL"]],
    ["voice-booking-agent", "Voice booking agent", "Answers calls, takes bookings in Hindi or English and writes them into your calendar.", ["Call answering", "Calendar booking", "Call transcript"], ["LiveKit", "Whisper", "FastAPI"]],
    ["order-tracking-assistant", "Order tracking assistant", "Lets customers ask where an order is, start a return or reach a person, all inside WhatsApp.", ["Live order status", "Return requests", "Escalation to support"], ["WhatsApp Cloud API", "Node.js", "Redis"]],
    ["clinic-appointment-bot", "Clinic appointment assistant", "Books, moves and cancels appointments over chat and reminds patients before the visit.", ["Doctor wise slots", "Reminders", "Front desk view"], ["WhatsApp Cloud API", "Python", "PostgreSQL"]],
    ["student-helpdesk-bot", "Student helpdesk assistant", "Answers course, fee and deadline questions from your own documents and passes the rest to staff.", ["Answers from your material", "Deadline reminders", "Staff handover"], ["LLM with retrieval", "Next.js", "pgvector"]],
    ["candidate-screening-bot", "Candidate screening assistant", "Runs a first round of questions with applicants and gives recruiters a summary to review.", ["Role based questions", "Voice or text answers", "Recruiter makes the decision"], ["LiveKit", "FastAPI", "PostgreSQL"]],
  ]),
  ...group("Document AI", [
    ["gst-invoice-capture", "GST invoice capture", "Reads supplier invoices, checks GSTIN and totals, and prepares entries for your accounting software.", ["Field extraction", "Total and tax checks", "Tally export"], ["OCR", "Python", "Tally XML"]],
    ["transport-bilty-reader", "Transport bilty reader", "Turns lorry receipts and gate challans into structured records your dispatch team can search.", ["Mixed layouts", "Correction screen", "ERP handoff"], ["OCR", "FastAPI", "PostgreSQL"]],
    ["kyc-document-intake", "KYC document intake", "Collects identity documents, reads their fields and queues anything unclear for manual checking.", ["Guided upload", "Field extraction", "Access controlled storage"], ["OpenCV", "Python", "Object storage"]],
    ["contract-review-assistant", "Contract review assistant", "Pulls out dates, obligations and termination terms so a reviewer knows where to look first.", ["Clause finding", "Key date list", "Source highlighted"], ["LLM", "PyMuPDF", "Next.js"]],
  ]),
  ...group("Data and AI", [
    ["private-knowledge-search", "Private knowledge search", "Lets your team ask questions across manuals and procedures, on infrastructure you control.", ["Answers with sources", "Role based access", "Self hosted option"], ["Qdrant", "Open weight LLM", "Docker"]],
    ["recommendation-engine", "Recommendation engine", "Suggests products from browsing and order history to shoppers on your store or app.", ["Related items", "Reorder prompts", "Test and compare"], ["Python", "Redis", "scikit-learn"]],
    ["owner-bi-dashboard", "Owner dashboard", "Brings sales, stock, collections and dispatch from separate tools into one daily view.", ["Source connectors", "Branch comparison", "Morning summary"], ["PostgreSQL", "dbt", "React"]],
  ]),
  ...group("Business software", [
    ["property-crm", "Property CRM", "Tracks leads, site visits, units and payments for developers and brokerages.", ["Lead pipeline", "Unit inventory", "Payment schedule"], ["Next.js", "PostgreSQL", "WhatsApp API"]],
    ["factory-erp", "Factory ERP", "Connects orders, purchase, production, quality and dispatch around how the floor actually works.", ["Job tracking", "Quality checks", "Dispatch and billing"], ["React", "Node.js", "PostgreSQL"]],
    ["school-erp", "School and college ERP", "Handles admissions, fees, attendance and results with separate views for staff, students and parents.", ["Admissions", "Fee collection", "Parent updates"], ["Next.js", "PostgreSQL", "Payment gateway"]],
    ["field-service-app", "Field service app", "Assigns jobs to technicians, works on weak networks and closes each visit with photo proof.", ["Job assignment", "Offline use", "Photo sign off"], ["Flutter", "SQLite", "FastAPI"]],
    ["b2b-ordering-portal", "B2B ordering portal", "Gives dealers their own prices, catalogue and order history, so orders stop living in phone calls.", ["Dealer pricing", "Credit limits", "Order status"], ["Next.js", "PostgreSQL", "Redis"]],
    ["clinic-lab-system", "Clinic and lab system", "Runs registration, samples, reports and billing for clinics and diagnostic labs.", ["Sample tracking", "Report approval", "Billing"], ["React", "Node.js", "PostgreSQL"]],
    ["d2c-storefront", "Direct to consumer storefront", "A fast online store with catalogue, checkout and the tracking your campaigns need.", ["Product pages", "Checkout and payments", "Order management"], ["Next.js", "Headless commerce", "Razorpay"]],
  ]),
  ...group("Cloud, growth and brand", [
    ["cloud-migration", "Cloud migration", "Moves an ageing application to managed cloud hosting with automated releases and a rollback plan.", ["Readiness review", "Release pipeline", "Monitoring"], ["Docker", "GitHub Actions", "AWS or GCP"]],
    ["performance-lead-funnel", "Performance lead funnel", "Pairs search and social ads with landing pages and tracking so each enquiry has a known source.", ["Campaign structure", "Landing pages", "Source tracking"], ["Google Ads", "Meta Ads", "GA4"]],
    ["brand-identity-kit", "Brand identity kit", "Builds the name system, logo, colour, type and templates a new company needs to look consistent.", ["Logo and usage rules", "Social and print templates", "Packaging and merchandise"], ["Figma", "Print production", "Design tokens"]],
  ]),
];
