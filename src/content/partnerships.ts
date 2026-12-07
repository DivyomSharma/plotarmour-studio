/**
 * Partner-led revenue programmes (owner brief, 2026-12-02).
 *
 * These are programmes PlotArmour is building with partners, not delivered
 * client work: no prices, no revenue promises, no scores. The internal research
 * document (docs/partner-led-revenue-research.md) keeps the proposed price
 * ranges, which are untested guesses and must not appear on public pages.
 */

export type EngineId = "passport" | "concierge" | "membership" | "commerce" | "verification" | "operations";

export interface Engine {
  id: EngineId;
  name: string;
  summary: string;
  powers: string[];
}

export const ENGINES: Engine[] = [
  { id: "passport", name: "Asset Passport", summary: "QR or NFC identity, ownership, documents, warranties, maintenance records and service history for a physical product.", powers: ["Machinery", "Jewellery", "Properties", "Vehicles", "Furniture"] },
  { id: "concierge", name: "Concierge", summary: "Customer requests, verified service providers, quotations, scheduling, payment and fulfilment tracking.", powers: ["Weddings", "Hotels", "Real estate", "Travel", "Home services"] },
  { id: "membership", name: "Membership", summary: "Recurring billing, service entitlements, renewals, scheduling and verified fulfilment.", powers: ["Workshops", "Retailers", "Gyms", "Equipment dealers"] },
  { id: "commerce", name: "Private Commerce", summary: "Partner-branded storefronts with procurement, personalisation, manufacturing and delivery.", powers: ["Schools", "Events", "Hotels", "Corporates", "Boutiques"] },
  { id: "verification", name: "Verification", summary: "Verified identities, institutional records, assessments, inspections and evidence-based documentation.", powers: ["Education", "Recruitment", "Logistics", "Manufacturing"] },
  { id: "operations", name: "Connected Operations", summary: "Device integration, telemetry, alerts, field-service coordination and operational reporting.", powers: ["Factories", "Solar", "Electric vehicles", "Buildings"] },
];

export const PARTNER_MODELS = [
  { name: "Subscription by customer count", body: "Your tier is based on how many active customer accounts your new product or service serves, not the size of your entire customer list." },
  { name: "Separately scoped services", body: "We quote maintenance, support, hosting and integrations separately based on what your launch needs." },
  { name: "Your sales stay yours", body: "You use your own brand and domain, set what customers pay, and keep the customer relationships and all sales revenue. PlotArmour takes no percentage of your sales or profit." },
];

export const PARTNER_TESTS = [
  { name: "New revenue", body: "The partner can charge its customers for something new." },
  { name: "Existing customers", body: "The partner already has the people who would buy it." },
  { name: "Not a do-it-yourself job", body: "A customer could not rebuild the whole service with a general chatbot or design tool." },
  { name: "Small enough to test", body: "We can put one offer in front of real buyers before committing to a full build." },
  { name: "No new department", body: "The partner does not have to set up a team to offer it." },
  { name: "Fits a purchase", body: "It follows naturally from something the customer already buys." },
];

export interface Offering {
  partner: string;
  name: string;
  summary: string;
  engine: EngineId;
}

export interface PartnerIndustry {
  slug: string;
  name: string;
  /** Short phrase naming the partners, used in headings and descriptions. */
  partners: string;
  intro: string;
  /** Existing cover in /images/work, reused. */
  cover: string;
  /** Description of the cover for the page's main image. */
  coverAlt: string;
  note?: string;
  faq: { q: string; a: string };
  offerings: Offering[];
}

type Row = string;
const rows = (lines: Row[]): Offering[] =>
  lines.map((line) => {
    const [partner, name, summary, engine] = line.split(" | ");
    return { partner, name, summary, engine: engine as EngineId };
  });

export const PARTNER_INDUSTRIES: PartnerIndustry[] = [
  {
    slug: "weddings-events",
    name: "Weddings, celebrations and events",
    partners: "wedding planners, venues, photographers and exhibition organisers",
    intro: "Weddings and events already bring together hundreds of guests, suppliers and memories. These programmes add services guests and organisers pay for, run on top of the planner's existing relationships.",
    cover: "campus-event-merch",
    coverAlt: "Guests at a night celebration wearing matching hoodies",
    faq: { q: "Why not just use an invitation or gallery app?", a: "Digital invitations and galleries are widely available. These programmes centre on things an app cannot do alone: moving guests, producing personalised goods, storing and printing family albums and matching exhibitors with buyers." },
    offerings: rows([
      "Wedding planners | Wedding guest concierge | Airport pickups, stays, room allocation, itineraries and guest requests handled as one managed guest experience. | concierge",
      "Wedding planners and venues | Personalised guest commerce | Guests choose personalised gifts, apparel and hampers from a private event storefront while PlotArmour coordinates production and delivery. | commerce",
      "Wedding photographers | Family memory vault | Private long-term storage of original photographs and videos, with printed album fulfilment. | membership",
      "Exhibition organisers | Exhibition business exchange | Exhibitor lead capture, buyer and seller matchmaking, meeting scheduling, verified visitor profiles and follow-up after the event. | verification",
    ]),
  },
  {
    slug: "real-estate-interiors",
    name: "Real estate, construction and interiors",
    partners: "builders, brokers, architects and interior designers",
    intro: "A property sale ends at handover, yet the owner's biggest spending starts after it. These programmes keep the partner involved in move-in, upkeep and absentee ownership.",
    cover: "property-crm",
    coverAlt: "Architectural scale model of apartment towers beside keys",
    faq: { q: "Who is the customer for a property passport?", a: "The property owner is the end customer. The builder, architect or broker offers the passport at handover so records, warranties and service contacts stay with the home." },
    offerings: rows([
      "Builders and property brokers | Home possession concierge | A move-in package covering movers, broadband, cleaning, furnishings, appliance installation and verified service providers. | concierge",
      "Architects and builders | Digital property passport | A permanent record of floor plans, electrical layouts, warranties, installed equipment, maintenance history and service contacts. | passport",
      "Real estate brokers | Remote property assurance | Scheduled inspections with photographic evidence, maintenance coordination and tenant handover for absentee owners and NRIs. | concierge",
      "Interior designers | Interior aftercare membership | Furniture servicing, warranty tracking, replacement sourcing, annual maintenance and renovation support after completion. | membership",
    ]),
  },
  {
    slug: "manufacturing-industrial",
    name: "Manufacturing and industrial businesses",
    partners: "machinery manufacturers, equipment makers and factories",
    intro: "A machine's value to its maker continues for years after delivery. These programmes turn installed equipment into a continuing relationship with maintenance, spares and service.",
    cover: "machine-sensor-dashboard",
    coverAlt: "Industrial sensor with a green light clamped to an electric motor",
    note: "Physical AI data programmes depend on informed consent from every participant and written agreements with factories.",
    faq: { q: "Can a manufacturer add this to machines already sold?", a: "Yes in principle. A serial-linked record can be attached to installed machines, though the history and documents available for older units will limit what the passport shows." },
    offerings: rows([
      "Machinery and equipment manufacturers | Industrial product passport | Every machine gets a serial-linked record with installation history, documents, warranties, spare parts and service requests. | passport",
      "Machinery OEMs | Connected equipment subscription | Optional remote monitoring, maintenance scheduling, usage reports and service coordination sold alongside the equipment. | operations",
      "Industrial manufacturers | Spare parts commerce network | Customers identify compatible parts from machine serial numbers, request quotations and reorder from authorised suppliers. | commerce",
      "Factories and industrial contractors | Physical AI data partnerships | Authorised robotics training-data programmes coordinated with AI companies, with contract-based revenue sharing for participating factories. | verification",
    ]),
  },
  {
    slug: "automotive-mobility",
    name: "Automotive and mobility",
    partners: "car dealerships, workshops, rental companies, driving schools and fleet operators",
    intro: "Vehicle businesses hold records, workshops and equipment that no generic tool can reproduce. These programmes build services on that physical access.",
    cover: "number-plate-gate",
    coverAlt: "Truck stopped at a night gate barrier beside a pole camera",
    faq: { q: "What makes a vehicle history more than a certificate?", a: "It is tied to real inspection and service records captured by the partner's own workshop or dealership, so a buyer can check where each entry came from." },
    offerings: rows([
      "Used-car dealerships | Verified vehicle history | A digital history with inspection and maintenance records that a buyer can check. | passport",
      "Car dealerships | Ownership concierge | Accessories, detailing and servicing arranged for new owners. | concierge",
      "Car workshops | Annual maintenance membership | A yearly plan that works across partner workshops. | membership",
      "EV dealerships | Charger installation and management | Home or site charger installation and equipment management. | operations",
      "Car rental companies | Corporate mobility subscription | A subscription for businesses with consolidated billing. | membership",
      "Detailing studios | Coating warranty passport | A warranty record for paint protection and coatings, with periodic inspections. | passport",
      "Driving schools | Driving assessment records | Telematics-assisted driving assessment and practical training records for each student. | verification",
      "Fleet operators | Client vehicle monitoring | Client-facing vehicle monitoring and service assurance. | operations",
    ]),
  },
  {
    slug: "hospitality-travel",
    name: "Hotels, hospitality and tourism",
    partners: "hotels, resorts, homestays, travel agencies and tour operators",
    intro: "Guests spend far more around a stay than on the room. These programmes let hospitality and travel businesses capture that spending with real bookings and fulfilment.",
    cover: "voice-booking-agent",
    coverAlt: "Reception desk with headset and appointment diary",
    faq: { q: "Is this a booking engine?", a: "No. Booking engines already exist. These programmes cover what surrounds a booking: concierge services, curated products, memberships and group logistics with human follow-through." },
    offerings: rows([
      "Hotels | Private guest concierge | Local experiences and verified bookings arranged for guests. | concierge",
      "Boutique hotels | In-room product storefront | A curated product shop for guests with delivery to their home. | commerce",
      "Resorts | Guest photography and merchandise | Photographs of the stay and personalised merchandise, fulfilled after checkout. | commerce",
      "Travel agencies | Travel assistance membership | International trip assistance with escalation to a person. | membership",
      "Tour operators | Group travel hub | A shared space for a group's transport and itinerary coordination. | concierge",
      "Homestays | Local experience marketplace | Local food, activities and transport offered to guests. | commerce",
      "Banquet halls | Guest logistics packages | Event experience packages that handle how guests arrive, stay and move. | concierge",
      "Corporate travel agents | Employee travel desk | A subscription travel desk for a company's staff. | membership",
    ]),
  },
  {
    slug: "restaurants-cafes",
    name: "Restaurants, cafes and cloud kitchens",
    partners: "restaurants, cafes, bakeries, caterers and cloud kitchens",
    intro: "Most food businesses earn only when someone walks in or orders. These programmes create recurring and corporate revenue around the same kitchen.",
    cover: "loyalty-retention",
    coverAlt: "Hand holding a plain loyalty card at a cafe counter",
    faq: { q: "How is this different from a QR menu or ordering app?", a: "A menu or ordering app serves orders the restaurant already gets. These programmes sell things such as memberships, meal plans and event orders that the restaurant would otherwise not capture." },
    offerings: rows([
      "Premium restaurants | Prepaid dining memberships | Annual memberships with real reservation privileges. | membership",
      "Cafes | Coffee subscriptions and merchandise | Branded coffee subscriptions and merchandise. | commerce",
      "Restaurants | Corporate meal plans | Office catering and meal subscriptions for companies. | membership",
      "Bakeries | Celebration packages | Scheduled celebration packages with recurring deliveries. | membership",
      "Caterers | Managed event ordering | Event ordering with live consumption-based billing. | concierge",
      "Restaurant chains | Franchise-ready infrastructure | Systems packaged for franchisees to adopt. | operations",
      "Cloud kitchens | Corporate food programmes | Employee meal credits and company food programmes. | membership",
      "Fine-dining venues | Private chef coordination | Curated home dining with a private chef. | concierge",
    ]),
  },
  {
    slug: "education-institutions",
    name: "Education, schools and coaching institutes",
    partners: "schools, colleges, coaching institutes, training centres and study-abroad consultants",
    intro: "Institutions hold trusted records and a captive community. These programmes focus on verified achievement, physical delivery and institutional access, not generated study notes.",
    cover: "school-erp",
    coverAlt: "Empty college classroom at dusk with one desk lit",
    faq: { q: "Why does verification matter in education?", a: "A credential is only worth something if an employer or university can check it with the institution that issued it. These programmes keep that link intact." },
    offerings: rows([
      "Schools | Annual school merchandise and student kits | Personalised yearly kits and merchandise for every student. | commerce",
      "Schools | Student achievement portfolio | A verified portfolio backed by the school's own records. | verification",
      "Colleges | Campus merchandise storefronts | Campus stores and graduation packages. | commerce",
      "Engineering colleges | Remote practical labs | Practical labs connected to real equipment. | operations",
      "Coaching institutes | Supervised testing and assessment | Supervised tests with verified performance records. | verification",
      "Training centres | Skills passports | Practical assessments and employer-verifiable skills records. | verification",
      "Study-abroad consultants | Relocation and arrival assistance | Managed support for students arriving abroad. | concierge",
      "Student clubs | Sponsorship marketplace and event merchandise | A marketplace to find sponsors, plus event merchandise. | commerce",
      "Preschools | Childhood memory archive | A private archive with printed annual albums. | membership",
    ]),
  },
  {
    slug: "healthcare-wellness",
    name: "Healthcare and wellness",
    partners: "clinics, laboratories, hospitals, veterinary practices, gyms and elder-care providers",
    intro: "Care providers already hold patient and client relationships. These programmes cover non-clinical coordination and infrastructure around that care.",
    cover: "clinic-lab-system",
    coverAlt: "Rack of sample tubes beside a microscope in a laboratory",
    note: "PlotArmour supplies infrastructure and non-clinical coordination only. Every programme needs patient consent, data protection, qualified providers and clinical oversight.",
    faq: { q: "Does PlotArmour provide medical advice or treatment?", a: "No. Clinical decisions stay with qualified providers. PlotArmour provides records, scheduling, reminders, equipment fulfilment and coordination, with consent and data protection built in." },
    offerings: rows([
      "Dental clinics | Dental aftercare plans | Managed aftercare with appointment coordination. | membership",
      "Physiotherapy clinics | Rehabilitation follow-up | Clinician-supervised follow-up with equipment fulfilment. | membership",
      "Diagnostic laboratories | Personal medical record vault | A longitudinal record the person controls. | membership",
      "Hospitals | Discharge and home-care coordination | Discharge assistance and home-care arrangements. | concierge",
      "Eye clinics | Eyewear care membership | Maintenance and replacement for eyewear. | membership",
      "Veterinary clinics | Pet health passport | Vaccination coordination and care services in one pet record. | passport",
      "Gyms | Connected equipment and programmes | Equipment tracking and trainer-managed progress programmes. | operations",
      "Elder-care providers | Family care coordination | Verified visit reports for families. | verification",
    ]),
  },
  {
    slug: "retail-jewellery",
    name: "Retail, jewellery and consumer brands",
    partners: "jewellers, boutiques, tailors and furniture and premium retailers",
    intro: "A purchase is the start of a relationship. These programmes give retailers reasons to be paid again for cleaning, repair, alterations and resale.",
    cover: "retail-pos",
    coverAlt: "Jewellery shop counter with card terminal and display trays",
    faq: { q: "Is an ownership passport just a QR code?", a: "A QR code alone is easy to copy. The value comes from linking it to the retailer's own purchase record and the services it performs, such as cleaning, repair, resizing and resale help." },
    offerings: rows([
      "Jewellers | Jewellery ownership passport | Verified purchase records, product-linked certificates, resizing requests, cleaning and resale assistance. | passport",
      "Premium retailers | Luxury product aftercare | Cleaning, repair, restoration, warranty coordination and authenticated ownership transfer. | membership",
      "Tailors and boutiques | Personal wardrobe account | Verified measurements, alteration history, fabric preferences and remote reordering. | membership",
      "Furniture retailers | Furniture lifecycle membership | Assembly, relocation, upholstery repair, annual cleaning and replacement part sourcing. | membership",
    ]),
  },
  {
    slug: "professional-services",
    name: "Professional services and corporate businesses",
    partners: "CA firms, law firms, recruiters, consultants, coworking spaces and gifting firms",
    intro: "Professional firms hold client trust and recurring work. These programmes add managed workspaces, verification and fulfilment to what clients already pay for.",
    cover: "contract-review-assistant",
    coverAlt: "Bound contract with a fountain pen and magnifying glass",
    faq: { q: "Can a consultancy resell this under its own name?", a: "Yes. The white-label model lets a consultancy, agency or recruiter offer the service under its own brand while PlotArmour builds and runs it." },
    offerings: rows([
      "CA firms | Client document and compliance workspace | Managed document collection and compliance tracking for clients. | operations",
      "Law firms | Contract repository with obligation tracking | A client repository with obligations and renewal coordination. | operations",
      "Recruitment agencies | Credential and onboarding verification | Verified candidate credentials and onboarding infrastructure. | verification",
      "HR consultancies | Employee onboarding kits | Physical and digital onboarding packages for new employees. | commerce",
      "Business consultants | White-label digitisation packages | Custom business digitisation sold under the consultant's brand. | operations",
      "Coworking spaces | Business launch infrastructure | Managed launch support for new tenants. | concierge",
      "Corporate gifting firms | Employee gifting storefront | A managed storefront with fulfilment. | commerce",
      "Training consultancies | Verified skill assessments | Employee skill assessments with institutional credentials. | verification",
      "Digital marketing agencies | White-label software and automation | Enterprise software and automation delivered under the agency's name. | operations",
      "IT hardware vendors | Managed infrastructure subscriptions | Monthly managed infrastructure and software. | membership",
    ]),
  },
  {
    slug: "home-services",
    name: "Home services and local businesses",
    partners: "electricians, plumbers, installers, cleaners, dealers and packers and movers",
    intro: "Local service businesses earn per call-out. These programmes turn one-off jobs into plans customers renew.",
    cover: "field-service-app",
    coverAlt: "Technician repairing an outdoor electrical cabinet",
    faq: { q: "How does a small local business run this without staff?", a: "PlotArmour provides the booking, reminders, records and renewal system. The business keeps doing the physical work it already does." },
    offerings: rows([
      "Electricians | Household electrical maintenance plan | An annual plan for a home's electrical upkeep. | membership",
      "Plumbers | Plumbing records and emergency membership | Property plumbing records with emergency service. | membership",
      "AC dealers | Multi-brand maintenance membership | Appliance maintenance across brands. | membership",
      "Security installers | Camera health monitoring | Managed monitoring and maintenance of installed cameras. | operations",
      "Solar installers | Generation monitoring and panel maintenance | Performance monitoring plus panel upkeep. | operations",
      "Pest control firms | Scheduled protection membership | Scheduled property protection. | membership",
      "Cleaning companies | Recurring cleaning plans | Residential and office cleaning plans. | membership",
      "Home automation firms | Remote device management | Remote management and technical support. | operations",
      "Appliance dealers | Installation, servicing and warranty coordination | Installation, servicing and warranty handled as a package. | concierge",
      "Packers and movers | Digital household inventory | Household inventory and relocation assistance. | concierge",
    ]),
  },
  {
    slug: "agriculture-logistics",
    name: "Agriculture, logistics and other industries",
    partners: "equipment dealers, cooperatives, logistics firms, exporters, academies and NGOs",
    intro: "Where goods, machines and people move, evidence matters. These programmes provide verified records and physical servicing that customers pay for.",
    cover: "transport-bilty-reader",
    coverAlt: "Truck driver passing a blank receipt on a clipboard",
    faq: { q: "What does verified chain of custody mean here?", a: "Each handover is recorded with timestamps and evidence such as photographs or signatures, so a customer can see where goods were and who held them." },
    offerings: rows([
      "Agricultural equipment dealers | Machine maintenance subscription | Servicing and spare parts under a subscription. | membership",
      "Agricultural cooperatives | Produce traceability and pooled selling | Traceability and pooled selling infrastructure. | verification",
      "Nurseries | Managed plant care membership | Plant care and replacement. | membership",
      "Logistics companies | Digital chain of custody | Verified delivery records. | verification",
      "Warehouses | Customer-facing inventory assurance | Customers can see their own stock. | operations",
      "Packaging suppliers | Authentication and traceability | Product authentication linking physical packs to records. | passport",
      "Export agents | Buyer order transparency | Shipment coordination with buyer visibility. | concierge",
      "Renewable energy contractors | Remote performance monitoring | A monitoring subscription based on equipment telemetry. | operations",
      "Sports academies | Verified player portfolio | Competition records and performance assessments. | verification",
      "Pet boarding businesses | Live care reports and pet concierge | Family-facing reports from the boarding facility. | concierge",
      "NGOs | Donation-to-impact traceability | Field evidence for corporate sponsors. | verification",
      "Security agencies | Patrol evidence and incident reporting | Client-facing patrol evidence. | verification",
    ]),
  },
];

export const PARTNER_FAQ = [
  { q: "What is the PlotArmour partner programme?", a: "We help businesses sell something new to the customers they already serve. We start with what those customers would pay for, then scope the technology to launch it. A learning platform is one example, not a requirement." },
  { q: "How does the 15-day trial work?", a: "For eligible software, we agree one workflow and a 15-day free trial. You can test it with real customers before committing. A full custom build, production integrations, and ongoing service are scoped separately." },
  { q: "What does PlotArmour charge?", a: "After the pilot, if you decide to launch, we quote a subscription tier based on the number of your active customer accounts using the product. Maintenance, support, hosting and integrations are scoped and quoted separately as needed." },
  { q: "How do partners earn?", a: "You sell the new product or service under your own brand and domain. You set the price, own the customer relationship and keep all sales revenue. PlotArmour does not take a cut of sales or profits. A pilot tests demand; it does not guarantee sales." },
  { q: "Are these services already running?", a: "The industry listings are examples, not a catalogue of finished services. We choose what to test with each partner before building." },
  { q: "Do partners need a technology team?", a: "No. PlotArmour builds and maintains the agreed technology. That may include a branded landing page, customer portal, app or storefront. We agree who operates and fulfils the service before launch." },
  { q: "Is this the same as buying custom software?", a: "No. In a Studio project, the business pays for a tool or website that helps it run or sell better. In the Partner Program, the partner sells a new paid offering to its customers." },
  { q: "How do I start?", a: "Tell us what you sell today, who buys from you and what those customers regularly ask for. We will start with one potential paid offer and decide how to test it." },
];

export const offeringCount = () => PARTNER_INDUSTRIES.reduce((n, i) => n + i.offerings.length, 0);
