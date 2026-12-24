import type { ProjectCategory } from "./services";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location?: string;
  year?: string;
  scope?: string;
  description?: string;
  client?: string;
  consultant?: string;
  featured?: boolean;
  /** GAMI equipment reference from the manufacturer, not a Nasar Al Masa installation */
  manufacturerReference?: boolean;
  /** Second paragraph on the project page */
  detail?: string;
  equipment?: { label: string; href: string }[];
  coverImage?: string;
  images?: string[];
};

// Source: "Our Projects" in the elevator and HVAC brochures. Add `coverImage` / `images`
// (paths under /public) as photography becomes available; placeholders hold the layout until then.
export const projects: Project[] = [
  // Elevators & escalators
  {
    slug: "dubai-library-fujairah",
    title: "Dubai Library",
    category: "elevators",
    location: "Fujairah, UAE",
    scope: "Supply and installation",
    description: "Lift supply and installation at Dubai Library, a book and stationery store in Fujairah.",
    detail:
      "In a store on more than one level, a lift gives customers step-free access to every floor and helps staff move stock.",
    featured: true,
    coverImage: "/images/projects/dubai-library-fujairah-photo.webp",
  },
  {
    slug: "naser-al-hafari",
    title: "Naser Al Hafari",
    category: "elevators",
    location: "Fujairah, UAE",
    scope: "Supply and installation",
    description:
      "Custom-built lifts supplied and installed for residential and commercial properties, improving safety and convenience.",
    detail:
      "Each lift was made to suit its own property. This matters most in smaller buildings, where shaft space is limited and a standard car size may not fit.",
    coverImage: "/images/projects/aluminium-shaft.jpg",
  },
  {
    slug: "saif-al-hafari",
    title: "Saif Al Hafari",
    category: "elevators",
    location: "Siji, Fujairah, UAE",
    scope: "Supply and installation",
    description: "Lift supply and installation in Siji, managed from order to completion and tailored to the building.",
    detail:
      "Siji lies inland from Fujairah city. The project covered both the equipment and the installation work on site.",
    coverImage: "/images/projects/aluminium-shaft2.jpg",
  },
  {
    slug: "abdullii-group",
    title: "Abdullii Group",
    category: "elevators",
    location: "Dibba, Fujairah, UAE",
    scope: "Supply and installation",
    description: "Lifts supplied and installed for a large development in Dibba.",
    detail:
      "On larger developments, lift deliveries and shaft handovers have to follow the construction programme. Supply and installation were both handled by Nasar Al Masa.",
    coverImage: "/images/projects/abdouli-group.jpeg",
  },
  {
    slug: "purvanchal-contracting-jebel-ali-hills",
    title: "Purvanchal Contracting",
    category: "elevators",
    location: "Jebel Ali Hills, Dubai, UAE",
    scope: "Supply and installation",
    client: "Purvanchal Contracting L.L.C",
    description: "Lift supply and installation for a contractor's development in Jebel Ali Hills, Dubai.",
    detail:
      "The company worked with Purvanchal Contracting L.L.C on this development, supplying the lifts and carrying out their installation.",
    featured: true,
    coverImage: "/images/projects/jabel-ali-hill-purnvanchal.jpeg",
  },

  // HVAC
  // The first five come from the "Project References" slides of the GAMI presentation (GAMI equipment supplied).
  // Several of those images are architectural renders rather than site photographs.
  {
    slug: "tasameem-tower-dubai",
    title: "Tasameem Tower",
    category: "hvac",
    location: "Dubai, UAE",
    scope: "GAMI fan coil units",
    manufacturerReference: true,
    description: "1,682 GAMI fan coil units cool this high-rise tower in Dubai.",
    detail:
      "In a tower, each apartment or office zone has its own fan coil connected to central chilled water. Occupants control their own space, and one unit can be serviced without shutting down the floor.",
    equipment: [{ label: "Fan coil units", href: "/catalogue/fan-coil-units" }],
    featured: true,
    coverImage: "/images/projects/tasameem-tower-dubai-photo.webp",
  },
  {
    slug: "saraya-tower-abu-dhabi",
    title: "Saraya Tower",
    category: "hvac",
    location: "Abu Dhabi, UAE",
    scope: "GAMI fan coil units",
    manufacturerReference: true,
    consultant: "APG",
    description: "1,223 GAMI fan coil units serve the Saraya development in Abu Dhabi.",
    detail:
      "Fan coil quantities on this scale make consistency important: identical connections, filters and controls simplify both installation and later maintenance.",
    equipment: [{ label: "Fan coil units", href: "/catalogue/fan-coil-units" }],
    coverImage: "/images/projects/saraya-tower-abu-dhabi-photo.webp",
  },
  {
    slug: "masfoot-hospital-ajman",
    title: "Masfoot Hospital",
    category: "hvac",
    location: "Ajman, UAE",
    scope: "GAMI chillers, AHUs and FCUs",
    manufacturerReference: true,
    consultant: "UPA",
    description: "2 chillers, 9 air handling units and 25 fan coil units for a hospital in Ajman.",
    detail:
      "The equipment list shows a typical hospital arrangement. Air handling units supply filtered air to larger and clinical areas, fan coils serve individual rooms, and both draw chilled water from the same plant.",
    equipment: [
      { label: "Air-cooled chillers", href: "/catalogue/air-cooled-screw-chillers" },
      { label: "Air handling units", href: "/catalogue/modular-air-handling-units" },
      { label: "Fan coil units", href: "/catalogue/fan-coil-units" },
    ],
    featured: true,
    coverImage: "/images/projects/masfoot-hospital-ajman-photo.webp",
  },
  {
    slug: "al-qasimi-hospital-sharjah",
    title: "Al Qasimi Hospital",
    category: "hvac",
    location: "Sharjah, UAE",
    scope: "GAMI chillers and fan coil units",
    manufacturerReference: true,
    consultant: "UPA",
    description: "More than 2,900 tons of cooling for a hospital in Sharjah, delivered by chillers and fan coil units.",
    detail:
      "The manufacturer's project list records 10 chillers and 153 fan coil units. Dividing the load between several chillers allows part of the plant to be serviced while the rest continues to run.",
    equipment: [
      { label: "Air-cooled chillers", href: "/catalogue/air-cooled-screw-chillers" },
      { label: "Fan coil units", href: "/catalogue/fan-coil-units" },
    ],
    coverImage: "/images/projects/al-qasimi-hospital-sharjah-photo.webp",
  },
  {
    slug: "fujairah-school",
    title: "Fujairah School",
    category: "hvac",
    location: "Fujairah, UAE",
    scope: "GAMI chillers and AHUs",
    manufacturerReference: true,
    description: "5 chillers and 12 air handling units provide central cooling for a school in Fujairah.",
    detail:
      "Classrooms fill and empty together, so a school needs a steady supply of fresh, filtered air as well as cooling. Air handling units provide both from a central chilled-water plant.",
    equipment: [
      { label: "Air-cooled chillers", href: "/catalogue/air-cooled-screw-chillers" },
      { label: "Air handling units", href: "/catalogue/modular-air-handling-units" },
    ],
    coverImage: "/images/projects/fujairah-school-photo.webp",
  },

  // HVAC — from the Nasar Al Masa HVAC brochure. Commented out until project photos are available:
  // uncomment an entry and add a coverImage to show it again.
  //   {
  //     slug: "dubai-islamic-bank-abu-dhabi",
  //     title: "Dubai Islamic Bank",
  //     category: "hvac",
  //     location: "Abu Dhabi, UAE",
  //     scope: "MEP",
  //     client: "Al Hasabi",
  //     consultant: "Al Suwaidi Engineering & Consultant",
  //   },
  //   {
  //     slug: "rawadat-residential-ewan-buildings",
  //     title: "Rawadat Residential, 3 EWAN Buildings",
  //     category: "hvac",
  //     location: "Abu Dhabi, UAE",
  //     scope: "MEP",
  //     client: "REEM Developers",
  //     consultant: "Architect & Engineering Consultant, Abu Dhabi",
  //     description: "Buildings 74C, 75C and 76C.",
  //   },
  //   {
  //     slug: "muscat-sohar-products",
  //     title: "Muscat Sohar Products",
  //     category: "hvac",
  //     location: "Muscat / Sohar, Oman",
  //     scope: "MEP",
  //     client: "OPIC",
  //     consultant: "TEDODIN",
  //   },
  //   {
  //     slug: "integrated-refinery-expansion",
  //     title: "Integrated Refinery Expansion Project",
  //     category: "hvac",
  //     scope: "MEP",
  //     client: "Oman Petroleum",
  //     consultant: "Al Najaf Engineering & Consultant",
  //   },
  //   {
  //     slug: "emal-extension",
  //     title: "Emirates Aluminium (EMAL) Extension Project",
  //     category: "hvac",
  //     scope: "MEP",
  //     client: "EMAL",
  //     consultant: "Johnson Controls",
  //   },
  //   {
  //     slug: "mirfa-ammonia-plant",
  //     title: "Mirfa Ammonia Plant",
  //     category: "hvac",
  //     scope: "MEP",
  //     consultant: "Johnson Controls",
  //   },
];

export const categoryLabel: Record<ProjectCategory, string> = {
  elevators: "Elevator & Escalator",
  hvac: "HVAC",
  "swimming-pool": "Swimming Pool",
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectsByCategory = (category: ProjectCategory) =>
  projects.filter((p) => p.category === category);
export const featuredProjects = () => projects.filter((p) => p.featured);
