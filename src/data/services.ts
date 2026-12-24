export type ServiceSlug = "elevators-escalators" | "hvac" | "swimming-pools";
export type ProjectCategory = "elevators" | "hvac" | "swimming-pool";

export type Service = {
  slug: ServiceSlug;
  number: string;
  title: string;
  /** Uppercase label used in eyebrows */
  label: string;
  category: ProjectCategory;
  headline: string;
  summary: string;
  intro: string[];
  scope: { title: string; text: string }[];
  /** Search title; falls back to `title` */
  seoTitle?: string;
  metaDescription?: string;
  /** Equipment / types handled, shown as a linked list */
  range?: { heading: string; items: { label: string; href: string }[] };
  /** Building types served */
  applications?: string[];
  /** Safety, control and efficiency points */
  features?: { heading: string; items: { title: string; text: string }[] };
  /** What a customer can expect, in order */
  process?: { title: string; text: string }[];
  projectsHeading?: string;
  facts?: { label: string; value: string }[];
  image?: string;
  imageAlt?: string;
  catalogue?: { label: string; href: string }[];
  /** Used for the WhatsApp / email enquiry on the service page */
  enquiry: string;
  comingSoon?: boolean;
};

// Copy is drawn from the company brochures and the GAMI presentation. Swimming pools has no source material yet,
// so it carries the minimum and renders a "coming soon" treatment.
export const services: Service[] = [
  {
    slug: "elevators-escalators",
    number: "01",
    title: "Elevators & Escalators",
    label: "Elevators & Escalators",
    category: "elevators",
    headline: "Elevators and escalators, from supply to service.",
    summary:
      "Supply and installation of FUJI Universal lifts, escalators and moving walks, with modernisation and maintenance for existing equipment of any brand.",
    intro: [
      "Nasar Al Masa is the sole supplier of FUJI Universal elevators and escalators in the Gulf countries. The range covers passenger, hospital, freight, observation, home and car elevators, dumbwaiters, escalators and moving walks.",
      "A lift is designed around its building. Traffic, travel height, shaft size, pit and headroom decide the machine, the car and the doors, so these are settled before anything is ordered. FUJI equipment is then made to the project's requirements.",
      "The work continues after handover. The company maintains lifts of all brands, including installations by others, and a dedicated modernisation team of experienced engineers upgrades older equipment. Completed installations include projects in Fujairah, Siji, Dibba and Jebel Ali Hills.",
    ],
    scope: [
      {
        title: "Supply",
        text: "FUJI Universal elevators, escalators and moving walks, custom-made to the building's requirements. Lift speeds of up to 10 m/s can be engineered where the height justifies them.",
      },
      {
        title: "Installation",
        text: "New elevators, escalators and moving walks are installed under a strict quality assurance process, in coordination with the civil and electrical work on site.",
      },
      {
        title: "Modernisation",
        text: "Older lifts can gain a gearless drive, new car interior, LED lighting, rescue device or access control. The team assesses what can stay and what should be replaced.",
      },
      {
        title: "Maintenance",
        text: "Preventive service and fault repair for all brands, including Kone, Mitsubishi, Otis, Schindler, Sigma, Fuji Japan, Hitachi, Thyssenkrupp, Sanyo and unbranded lifts.",
      },
      {
        title: "Repair and troubleshooting",
        text: "The service standard is to solve the problem first and settle responsibility afterwards, so the lift returns to use before the discussion about cause.",
      },
    ],
    range: {
      heading: "Elevator types",
      items: [
        { label: "Passenger elevator", href: "/catalogue/passenger-elevator" },
        { label: "Hospital elevator", href: "/catalogue/hospital-elevator" },
        { label: "Freight elevator", href: "/catalogue/freight-elevator" },
        { label: "Observation elevator", href: "/catalogue/observation-elevator" },
        { label: "Home elevator", href: "/catalogue/home-elevator" },
        { label: "Car elevator", href: "/catalogue/car-elevator" },
        { label: "Dumbwaiter", href: "/catalogue/dumbwaiter" },
        { label: "Escalator", href: "/catalogue/escalator" },
        { label: "Moving walk", href: "/catalogue/moving-walk" },
        { label: "Cabin finishes", href: "/catalogue/cabin-finishes" },
      ],
    },
    applications: [
      "Villas and private homes",
      "Apartment and office towers",
      "Hospitals and clinics",
      "Hotels",
      "Malls and retail",
      "Public buildings",
      "Warehouses and factories",
      "Parking structures",
    ],
    features: {
      heading: "Safety, access and energy.",
      items: [
        {
          title: "Automatic rescue device",
          text: "If the power fails, the lift moves to the nearest floor and opens its doors. A voice message tells passengers what is happening.",
        },
        {
          title: "ID and IC card access",
          text: "An optional card reader limits the lift to authorised users, which supports the security of residential, office and staff areas.",
        },
        {
          title: "Gearless traction",
          text: "Permanent-magnet synchronous machines use over 33% less energy than traditional technology, according to FUJI. They need no lubricant renewal and run quietly.",
        },
        {
          title: "Energy feedback",
          text: "Energy generated by the moving lift can be converted and returned to the building's electrical system.",
        },
        {
          title: "LED car lighting",
          text: "Automatically controlled LED lamps reduce the energy used to light the car.",
        },
      ],
    },
    process: [
      { title: "Requirements", text: "Share drawings or a site location, the number of stops and who or what the lift will carry." },
      { title: "Selection and quotation", text: "The lift type, car, doors, drive and options are matched to the shaft and traffic, then priced." },
      { title: "Installation", text: "Equipment is supplied and installed with checks at each stage under the quality assurance process." },
      { title: "Handover and service", text: "The finished lift is handed over, and maintenance can be arranged under contract." },
    ],
    seoTitle: "Elevator & Escalator Installation and Maintenance, UAE",
    metaDescription:
      "Elevator and escalator supply, installation, modernisation, repair and maintenance in Fujairah, Dubai and across the UAE. FUJI Universal lifts; all brands serviced.",
    facts: [
      { label: "Manufacturer", value: "FUJI Universal" },
      { label: "Certification", value: "CE and TUV (FUJI products)" },
      { label: "Traction", value: "Permanent-magnet synchronous gearless" },
      { label: "Speed", value: "Up to 10 m/s, to building requirements" },
    ],
    image: "/images/elevator-cover1.jpg",
    imageAlt: "Stainless steel elevator in a stone and timber lobby with a view of the Dubai skyline",
    catalogue: [
      { label: "Explore Elevators", href: "/catalogue?category=elevators" },
      { label: "Explore Escalators", href: "/catalogue?category=escalators" },
    ],
    enquiry: "elevator and escalator services",
  },
  {
    slug: "hvac",
    number: "02",
    title: "HVAC",
    label: "HVAC",
    category: "hvac",
    headline: "Air-conditioning engineered for GCC temperatures.",
    summary:
      "Design, supply, installation and maintenance of air-conditioning systems for homes, commercial buildings and industrial sites, using GAMI equipment.",
    intro: [
      "Nasar Al Masa is the authorised supplier and installer of GAMI air conditioners, a GCC manufacturer whose equipment is built to run at ambient temperatures of 52 to 56 °C.",
      "The right system depends on the building. A villa may need ducted splits, a supermarket a rooftop unit, and a tower central chillers with fan coils on every floor. The company sizes and configures the system to the cooling load, then handles installation, testing and maintenance.",
      "Rating matters here. Equipment selected at a mild test temperature loses capacity on the hottest days, exactly when it is needed. GAMI units are specified at Gulf conditions and tested in the manufacturer's own laboratory.",
    ],
    scope: [
      {
        title: "Supply",
        text: "Chillers, air handling units, fan coil units, rooftop packaged units, ducted and decorative splits, and customised units from the GAMI range.",
      },
      {
        title: "System design",
        text: "Cooling load, space limits, electrical supply and efficiency rules are reviewed together, so the equipment suits both the building and its operating cost.",
      },
      {
        title: "Installation",
        text: "Equipment, pipework and connections are installed to safety protocols, followed by comprehensive testing and careful commissioning.",
      },
      {
        title: "Maintenance",
        text: "Service and support for air-conditioning systems from any manufacturer, not only equipment supplied by the company.",
      },
      {
        title: "Troubleshooting",
        text: "Cooling is restored first. Root-cause analysis follows, so that the same fault does not simply return.",
      },
    ],
    range: {
      heading: "Equipment range",
      items: [
        { label: "Air-cooled screw chillers", href: "/catalogue/air-cooled-screw-chillers" },
        { label: "R134a screw chillers", href: "/catalogue/screw-r134a-chillers" },
        { label: "Air handling units", href: "/catalogue/modular-air-handling-units" },
        { label: "Hygienic air handling units", href: "/catalogue/hygienic-modular-air-handling-units" },
        { label: "Fan coil units", href: "/catalogue/fan-coil-units" },
        { label: "Rooftop packaged units", href: "/catalogue/rooftop-packaged-units" },
        { label: "Commercial ducted splits", href: "/catalogue/ducted-split-units" },
        { label: "Residential ducted splits", href: "/catalogue/residential-ducted-split-units" },
        { label: "Decorative splits", href: "/catalogue/decorative-split-units" },
        { label: "Fresh air units", href: "/catalogue/idec-fresh-air-units" },
        { label: "Condensing units", href: "/catalogue/condensing-units" },
        { label: "Custom and industrial units", href: "/catalogue/custom-hvac-units" },
      ],
    },
    applications: [
      "Villas and apartments",
      "High-rise towers",
      "Schools and universities",
      "Hospitals and clinics",
      "Shopping malls and retail",
      "Hotels and restaurants",
      "Government buildings",
      "Industrial facilities",
    ],
    features: {
      heading: "Choosing the right system.",
      items: [
        {
          title: "Central chilled water",
          text: "Chillers feed air handling units and fan coils throughout the building. Suited to towers, hospitals and campuses. GAMI chillers run up to 500 TR each.",
        },
        {
          title: "Rooftop packaged",
          text: "Everything is in one casing on the roof, connected by ducts. Suited to retail, schools and warehouses. The main ranges cover 3.5 to 70 TR.",
        },
        {
          title: "Ducted split",
          text: "An outdoor condenser serves a concealed indoor unit. Suited to villas, apartments, shops and offices from 1.5 to 50 TR.",
        },
        {
          title: "Fresh air and ventilation",
          text: "Air handling and fresh air units bring in outside air, filter it and remove part of its heat. Heat recovery reduces the extra cooling this requires.",
        },
        {
          title: "Hygienic systems",
          text: "Stainless steel surfaces and high-grade filtration for operating theatres, laboratories, food and pharmaceutical production.",
        },
      ],
    },
    process: [
      { title: "Site and load review", text: "Send drawings or the site location, with the building's use, floor area and any existing equipment." },
      { title: "System design", text: "The system type and equipment are selected against load, space, power supply and efficiency requirements." },
      { title: "Installation and testing", text: "Equipment is installed, tested and commissioned, with controls checked alongside cooling performance." },
      { title: "Maintenance", text: "Service continues after handover, including for older units from other manufacturers." },
    ],
    projectsHeading: "GAMI equipment in service.",
    seoTitle: "HVAC Contractor: AC Installation & Maintenance, UAE",
    metaDescription:
      "Air conditioning design, installation, maintenance and repair in Fujairah, Dubai and across the UAE. Authorised supplier and installer of GAMI equipment.",
    facts: [
      { label: "Manufacturer", value: "GAMI" },
      { label: "Ambient rating", value: "Up to 52–56 °C" },
      { label: "Capacity range", value: "1.5 TR residential splits to 500 TR chillers" },
      { label: "Standards", value: "AHRI, Eurovent, ESMA, SASO, QCC, MEW (GAMI products)" },
      { label: "Testing", value: "Coil testing, run testing and final inspection at the factory" },
    ],
    image: "/images/hvac-cover.jpg",
    imageAlt: "Air-cooled outdoor units on the roof of a glazed building",
    catalogue: [{ label: "Explore HVAC Equipment", href: "/catalogue?category=hvac" }],
    enquiry: "HVAC services",
  },
  {
    slug: "swimming-pools",
    number: "03",
    title: "Swimming Pool Construction",
    label: "Swimming Pools",
    category: "swimming-pool",
    headline: "Swimming pool construction.",
    summary: "New swimming pool construction, offered alongside the building services work. Scope is agreed for each site.",
    image: "/images/swimming-pool.jpg",
    imageAlt: "Modern outdoor swimming pool beside a contemporary villa",
    intro: [
      "Nasar Al Masa offers swimming pool construction alongside its elevator, escalator and HVAC services, so a villa or building owner can discuss these works with one company.",
      "To begin, send the site location, the approximate pool size and the available access. Photographs or drawings help. The team will then discuss scope, finishes and programme with you directly.",
    ],
    scope: [],
    seoTitle: "Swimming Pool Construction, UAE",
    metaDescription:
      "Swimming pool construction by Nasar Al Masa in the UAE. Send your site location, pool size and drawings to discuss scope and finishes.",
    enquiry: "swimming pool construction",
    comingSoon: true,
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getServiceByCategory = (category: ProjectCategory) =>
  services.find((s) => s.category === category);
