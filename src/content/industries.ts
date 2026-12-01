export interface Industry {
  name: string;
  /** Blueprint cover reused as the industry image. */
  cover: string;
  solutions: string[];
  note?: string;
}

const i = (name: string, cover: string, solutions: string, note?: string): Industry => ({
  name,
  cover,
  solutions: solutions.split("; "),
  note,
});

export const INDUSTRIES: Industry[] = [
  i("Manufacturing and engineering", "line-defect-inspection", "Production and job work tracking; Bills of material and procurement; Quality control and safety; Machine monitoring and owner dashboards"),
  i("Garments and textiles", "garment-production", "Fabric inventory; Cutting and stitching workflows; Piece-rate wages and costing; Orders and export coordination"),
  i("Wholesale and distribution", "b2b-ordering-portal", "Dealer portals; Inventory and sales orders; Collections and dispatch; Distributor analytics"),
  i("Retail and jewellery", "retail-pos", "Online store and catalogue; Inventory and billing; Customer records; Loyalty"),
  i("Hospitality and restaurants", "voice-booking-agent", "Reservations; Guest communication; Staff coordination; Procurement and inventory"),
  i("Real estate and construction", "property-crm", "Property portals; Broker CRM and leads; Site and contractor tracking; Project dashboards"),
  i("Energy and utilities", "field-service-app", "Asset management and field service; Inspections; Safety monitoring; Document intelligence"),
  i("Healthcare and diagnostics", "clinic-lab-system", "Appointments; Administrative workflows; Laboratory operations; Patient communication", "Subject to privacy requirements."),
  i("Education and institutions", "school-erp", "Admissions and attendance; Student portals and learning; Event systems; Campus merchandise"),
  i("Logistics and transportation", "transport-bilty-reader", "Fleet and dispatch dashboards; Digital delivery receipts; Warehouse operations; Gate management"),
  i("Professional services", "contract-review-assistant", "Client portals and projects; Contracts and billing; Internal knowledge systems"),
  i("Startups and technology", "saas-subscription-platform", "MVP engineering; SaaS and AI integration; Brand and product design; Outsourced development"),
  i("Consumer and D2C brands", "d2c-storefront", "Storefronts and payments; Packaging and merchandise; Campaigns and retention"),
  i("Communities and events", "campus-event-merch", "Community platforms; Registrations and communication; Event merchandise"),
];
