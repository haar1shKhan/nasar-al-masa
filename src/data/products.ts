export type ProductCategory = "hvac" | "elevators" | "escalators";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  description?: string;
  model?: string;
  brand?: string;
  image?: string;
  images?: string[];
  /** Focal point for cropping, e.g. "70% 50%" */
  /** "contain" for equipment shot on white; "cutout" for transparent machine cutouts */
  imageFit?: "cover" | "contain" | "cutout";
  imagePosition?: string;
  /** Aspect ratio of the header image on the product page; defaults to portrait 4 / 5 */
  imageRatio?: string;
  specifications?: { label: string; value: string }[];
};

export const productCategories: {
  key: ProductCategory;
  label: string;
  singular: string;
  blurb: string;
}[] = [
  {
    key: "hvac",
    label: "HVAC",
    singular: "HVAC",
    blurb: "Chillers, air handlers, fan coils, rooftop and split units from GAMI, rated for Gulf ambient temperatures.",
  },
  {
    key: "elevators",
    label: "Elevators",
    singular: "Elevator",
    blurb: "Passenger, hospital, freight, observation, home and car lifts from FUJI Universal, with drives and cabin finishes.",
  },
  {
    key: "escalators",
    label: "Escalators",
    singular: "Escalator",
    blurb: "Escalators and moving walks for malls, stations and public buildings.",
  },
];

// Source: GAMI (HVAC) and FUJI Universal (elevator) sections of the company brochures,
// and the GAMI presentation (05.09.2021). Only figures printed in those documents are listed.
// Long-form copy lives in product-details.ts so it stays out of the client-side catalogue bundle.
// HVAC images are transparent machine cutouts in /images/catalogue/hvac.
export const products: Product[] = [
  // HVAC — GAMI
  {
    slug: "air-cooled-screw-chillers",
    name: "Air-Cooled Screw Chillers",
    category: "hvac",
    brand: "GAMI",
    description:
      "Modular air-cooled screw chillers up to 300 TR, built to JIS and Hitachi standards for central chilled-water plant.",
    image: "/images/catalogue/hvac/air-cooled-screw-chiller.webp",
    images: ["/images/catalogue/hvac/air-cooled-screw-chiller.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Capacity", value: "Modular, up to 300 TR" },
      { label: "Manufacturing standard", value: "JIS and Hitachi" },
      { label: "Compressor", value: "Hitachi semi-hermetic screw, with economizer" },
      { label: "Condenser", value: "12 FPI, inner-groove copper tube, louvre fin" },
      { label: "Fans and controls", value: "Hitachi axial fan, motor and control box" },
      { label: "Refrigerant", value: "R22 and R407C" },
      { label: "Frequency", value: "50 Hz" },
      { label: "Tested at", value: "55 °C" },
    ],
  },
  {
    slug: "screw-r134a-chillers",
    name: "Screw R134A Chillers",
    category: "hvac",
    brand: "GAMI",
    description:
      "R134a air-cooled screw chillers from 45 to 500 TR, with microprocessor control and multi-chiller monitoring.",
    image: "/images/catalogue/hvac/r134a-screw-chiller.webp",
    images: ["/images/catalogue/hvac/r134a-screw-chiller.webp", "/images/catalogue/hvac/r134a-screw-chiller-touchscreen.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Capacity", value: "45 TR to 500 TR nominal" },
      { label: "Frequency", value: "50 Hz and 60 Hz" },
      { label: "COP", value: "3.12 to 3.44" },
      { label: "Compressor", value: "COMER screw compressor" },
      { label: "Certification", value: "AHRI certification across the full range (GAMI)" },
      { label: "Control", value: "MCS microprocessor; optional touchscreen" },
      { label: "Enclosure", value: "Weatherproof, NEMA 4" },
      { label: "Monitoring", value: "Up to 60 chillers from one touchscreen via RS485 or Ethernet" },
    ],
  },
  {
    slug: "modular-air-handling-units",
    name: "Modular Air Handling Units",
    category: "hvac",
    brand: "GAMI",
    model: "GAH range",
    description:
      "Sectional air handling units up to 85,000 CFM, configured to the project with four heat-recovery options.",
    image: "/images/catalogue/hvac/modular-air-handling-unit.webp",
    images: ["/images/catalogue/hvac/modular-air-handling-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Airflow", value: "1,600 to 45,000 CFM standard; customised up to 85,000 CFM" },
      { label: "Frequency", value: "50 Hz and 60 Hz" },
      { label: "Certification", value: "Eurovent certified for the GAH range; UL certified (option)" },
      { label: "Frame", value: "Aluminium pentapost profile" },
      { label: "Rotary heat exchanger", value: "Efficiency up to 85%" },
      { label: "Heat pipe", value: "Efficiency up to 65%" },
      { label: "Cross-flow plate exchanger", value: "Efficiency up to 60%" },
      { label: "Runaround coil", value: "Efficiency up to 55%" },
    ],
  },
  {
    slug: "hygienic-modular-air-handling-units",
    name: "Hygienic Modular Air Handling Units",
    category: "hvac",
    brand: "GAMI",
    description:
      "Air handling units with stainless steel inner surfaces and HEPA filtration for hospitals, food and pharmaceutical plants.",
    image: "/images/catalogue/hvac/hygienic-air-handling-unit.webp",
    images: ["/images/catalogue/hvac/hygienic-air-handling-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Applications", value: "Hospital, food industries, pharmaceutical industries, replacements" },
      { label: "Standards", value: "VDI 6022, VDI 3803-1, ISO 846, DIN 1946-4, HTM 03-01, EN 13053" },
      { label: "Inner surface", value: "Stainless steel inner skin without edges or sharp joints" },
      { label: "Pre-filter", value: "M5 poly fibre in a stainless steel frame with clip-on gasket" },
      { label: "Final filter", value: "HEPA" },
      { label: "Fan", value: "Belt-driven with antimicrobial paint, or direct-driven plug fan" },
      { label: "Damper", value: "Class 4 to EN 1751" },
    ],
  },
  {
    slug: "small-size-air-handling-units",
    name: "Small Size Air Handling Units",
    category: "hvac",
    brand: "GAMI",
    model: "Small AHU / Ecology unit",
    description:
      "Compact single-section air handling units, 1,350 to 5,300 CFM, for ceiling voids and small plant rooms.",
    image: "/images/catalogue/hvac/small-air-handling-unit.webp",
    images: ["/images/catalogue/hvac/small-air-handling-unit.webp", "/images/catalogue/hvac/ecology-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Airflow", value: "1,350 to 5,300 CFM" },
      { label: "Frequency", value: "50 Hz and 60 Hz" },
      { label: "Cooling coil", value: "DX or chilled water; standard and district cooling" },
      { label: "Construction", value: "Double skin, 25 mm PU foam insulation (50 mm optional), aluminium pentapost profile" },
      { label: "Mounting", value: "Ceiling mounted; floor mounted optional" },
      { label: "Filter", value: "Bag filter optional" },
      { label: "Ecology unit modules", value: "Electrostatic precipitator, activated carbon filter, G2 metallic filter" },
      { label: "Ecology unit options", value: "Belt guard, external power switch, spring isolators" },
    ],
  },
  {
    slug: "fan-coil-units",
    name: "Fan Coil Units",
    category: "hvac",
    brand: "GAMI",
    model: "DT / BT",
    description:
      "High-static (DT) and low-static (BT) chilled-water fan coil units, 300 to 2,000 CFM, with an optional EC motor.",
    image: "/images/catalogue/hvac/fan-coil-unit.webp",
    images: ["/images/catalogue/hvac/fan-coil-unit.webp", "/images/catalogue/hvac/fan-coil-unit-ducted.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Airflow", value: "300 to 2,000 CFM" },
      { label: "Frequency", value: "50 Hz and 60 Hz" },
      { label: "Performance rating", value: "According to AHRI 440" },
      { label: "Casing", value: "Single skin, or double skin (25 mm) as an option; galvanised, stainless steel or painted" },
      { label: "Cooling coil", value: "Standard chilled water or district cooling" },
      { label: "Coil face velocity", value: "2.1 m/s maximum" },
      { label: "Drain pan", value: "Stainless steel optional; extended pan optional on DT models" },
      { label: "Filter", value: '12.5 mm (1/2") aluminium filter supplied on all units' },
      { label: "EC motor", value: "0 to 10 V control; 20 to 30% minimum annual energy saving (GAMI)" },
    ],
  },
  {
    slug: "hygienic-fan-coil-units",
    name: "Hygienic Fan Coil Units",
    category: "hvac",
    brand: "GAMI",
    description:
      "Fan coil units with SS316 inner and outer casing for hospitals and food production areas.",
    image: "/images/catalogue/hvac/hygienic-fan-coil-unit.webp",
    images: ["/images/catalogue/hvac/hygienic-fan-coil-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Casing", value: "SS316 outer and inner" },
      { label: "Construction", value: "Double skin, PU foam sandwich panels, pentapost profile" },
      { label: "Design", value: "Draw-through for high static performance" },
      { label: "Frequency", value: "50 Hz and 60 Hz" },
    ],
  },
  {
    slug: "rooftop-packaged-units",
    name: "Rooftop Packaged Units",
    category: "hvac",
    brand: "GAMI",
    description:
      "Self-contained rooftop units from 3.5 to 50 TR, rated for operation up to 52 °C ambient.",
    image: "/images/catalogue/hvac/rooftop-packaged-unit.webp",
    images: ["/images/catalogue/hvac/rooftop-packaged-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Capacity, 50 Hz", value: "3.5 TR to 50 TR (R22, R407C, R410A)" },
      { label: "Capacity, 60 Hz", value: "3.5 TR to 50 TR (R410A)" },
      { label: "Ambient", value: "Operates up to 52 °C" },
      { label: "Efficiency", value: "Designed to the EER requirements of ESMA, Estidama and SASO" },
      { label: "Approval", value: "MEW approval for 1.4 kW/TR at 48 °C DB / 30 °C WB" },
      { label: "Controls", value: "PCB controller and condenser guard" },
    ],
  },
  {
    slug: "gpuj-rooftop-units",
    name: "GPUJ Double-Tier Rooftop Units",
    category: "hvac",
    brand: "GAMI",
    model: "GPUJ",
    description:
      "Rooftop series in 13 models with a stacked, double-tier arrangement, suited to replacement projects.",
    image: "/images/catalogue/hvac/gpuj-double-tier-rooftop-unit.webp",
    images: ["/images/catalogue/hvac/gpuj-double-tier-rooftop-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Models", value: "13 models, Model 4 to Model 30; others as customised designs" },
      { label: "Configuration", value: "Double tier" },
      { label: "Refrigerants", value: "R407C, R410A, R134a" },
      { label: "Frequency", value: "50 Hz and 60 Hz" },
      { label: "Efficiency", value: "Meets MEW 1.4 kW/TR at 48 °C ambient" },
    ],
  },
  {
    slug: "gpuv-large-rooftop-units",
    name: "GPUV Large Rooftop Units",
    category: "hvac",
    brand: "GAMI",
    model: "GPUV",
    description:
      "Large rooftop units from 35 to 70 TR with scroll compressors, V-shaped condenser coils and BMS connectivity.",
    image: "/images/catalogue/hvac/gpuv-large-rooftop-unit.webp",
    images: ["/images/catalogue/hvac/gpuv-large-rooftop-unit.webp", "/images/catalogue/hvac/gpuv-condenser-section.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Models", value: "7 models, nominal capacity 35 TR to 70 TR" },
      { label: "EER", value: "10.5 to 11.9" },
      { label: "Frequency", value: "50 Hz and 60 Hz" },
      { label: "Compressor", value: "Copeland scroll" },
      { label: "Condenser", value: "V-shaped coil, low-noise EBM-papst fan, coil guard" },
      { label: "Controller", value: "Carel with Modbus for BMS as standard; BACnet IP optional" },
      { label: "Economizer", value: "Built-in capability" },
    ],
  },
  {
    slug: "inverter-rooftop-units",
    name: "Inverter Rooftop Units",
    category: "hvac",
    brand: "GAMI",
    description:
      "Rooftop units with DC inverter compressors that modulate between 20 and 100% of capacity.",
    image: "/images/catalogue/hvac/inverter-rooftop-unit.webp",
    images: ["/images/catalogue/hvac/inverter-rooftop-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Models", value: "10 models, 5.7 TR to 29.3 TR" },
      { label: "Compressor", value: "BLDC, 20 Hz to 120 Hz operation" },
      { label: "Modulation", value: "20% to 100% of capacity on every model" },
      { label: "IEER", value: "20 (calculated, GAMI)" },
      { label: "Refrigerant", value: "R410A" },
      { label: "Controller", value: "Carel BLDC driver and controller with Ethernet connectivity" },
      { label: "BMS", value: "BACnet or Modbus, built in" },
      { label: "Frequency", value: "50 Hz or 60 Hz" },
    ],
  },
  {
    slug: "ducted-split-units",
    name: "Commercial Ducted Split Units",
    category: "hvac",
    brand: "GAMI",
    model: "GCUN + GDS",
    description:
      "Ducted split systems from 3.5 to 50 TR for shops, offices, restaurants and other commercial interiors.",
    image: "/images/catalogue/hvac/commercial-split-condensing-unit.webp",
    images: ["/images/catalogue/hvac/commercial-split-condensing-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Capacity, 50 Hz", value: "3.5 TR to 50 TR with R22 and R407C; 3.5 TR to 45 TR with R410A" },
      { label: "Capacity, 60 Hz", value: "3.5 TR to 50 TR with R410A" },
      { label: "Ambient", value: "Operates up to 52 °C" },
      { label: "Efficiency", value: "Designed to the EER requirements of ESMA, Estidama and SASO" },
      { label: "Consumption", value: "1.6 kW/TR at 48 °C DB / 30 °C WB, to MEW requirements" },
      { label: "Controls", value: "PCB controller and condenser guard" },
      { label: "Indoor unit", value: "Double-skin structure optional" },
    ],
  },
  {
    slug: "residential-ducted-split-units",
    name: "Residential Ducted Split Units",
    category: "hvac",
    brand: "GAMI",
    model: "RCUN + RDS",
    description:
      "Ducted split systems from 1.5 to 6 TR with a low-height indoor unit for villas and apartments.",
    image: "/images/catalogue/hvac/residential-split-outdoor-unit.webp",
    images: ["/images/catalogue/hvac/residential-split-outdoor-unit.webp", "/images/catalogue/hvac/residential-split-indoor-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Capacity", value: "1.5 TR to 6 TR" },
      { label: "EER", value: "11.6 minimum" },
      { label: "Refrigerants", value: "R407C and R410A" },
      { label: "Frequency", value: "50 Hz and 60 Hz" },
      { label: "Ambient", value: "Operates up to 52 °C" },
      { label: "Indoor unit height", value: "400 mm maximum" },
      { label: "Piping length", value: "Up to 65 m total, up to 35 m vertical" },
      { label: "Expansion device", value: "TXV on all models" },
    ],
  },
  {
    slug: "decorative-split-units",
    name: "Decorative Split Units",
    category: "hvac",
    brand: "GAMI",
    description:
      "Exposed split units for single rooms: high-wall, ceiling cassette and free-standing types.",
    image: "/images/catalogue/hvac/decorative-split-units.webp",
    images: ["/images/catalogue/hvac/decorative-split-units.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Types", value: "High-wall, cassette, free-standing" },
      { label: "Refrigerant", value: "R410A" },
      { label: "Frequency", value: "50 Hz and 60 Hz" },
    ],
  },
  {
    slug: "condensing-units",
    name: "Large Condensing Units",
    category: "hvac",
    brand: "GAMI",
    model: "GCUN",
    description:
      "Air-cooled condensing units with scroll or screw compressors, up to 275 TR at 50 Hz, for DX air handling plant.",
    image: "/images/catalogue/hvac/condensing-unit-scroll.webp",
    images: ["/images/catalogue/hvac/condensing-unit-scroll.webp", "/images/catalogue/hvac/condensing-unit-screw.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Scroll range", value: "3.5 TR to 118 TR at 50 Hz; 4 TR to 136 TR at 60 Hz" },
      { label: "Screw range", value: "104 TR to 275 TR at 50 Hz; 114 TR to 336 TR at 60 Hz" },
      { label: "Ambient", value: "Operates up to 56 °C" },
      { label: "Condenser coil test", value: "35 bar under water" },
      { label: "Scroll features", value: "Crankcase heater, internal motor protection, PCB or PLC controller" },
      { label: "Screw features", value: "Continuous capacity control by slide valve, star-delta starter, microprocessor controller with BMS connectivity" },
      { label: "Protection", value: "Low and high pressure switches, compressor and fan overloads, phase loss and voltage monitoring" },
    ],
  },
  {
    slug: "idec-fresh-air-units",
    name: "IDEC Fresh Air Units",
    category: "hvac",
    brand: "GAMI",
    model: "IDEC",
    description:
      "Indirect-direct evaporative cooling units that pre-cool outside air for ventilation systems.",
    image: "/images/catalogue/hvac/idec-fresh-air-unit.webp",
    images: ["/images/catalogue/hvac/idec-fresh-air-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Wet bulb efficiency", value: "Up to 130% (70% dew point efficiency)" },
      { label: "Construction", value: "Double-wall insulated" },
      { label: "Supply air section", value: "Intake filters, EC fans, indirect cooling coil and pump, direct evaporative pads" },
      { label: "Heat rejection section", value: "Evaporative pads with stainless sump, direct-drive fans" },
      { label: "Connections", value: "Single-point power and single-point water supply" },
      { label: "Water", value: "Automatic water quality management" },
    ],
  },
  {
    slug: "custom-hvac-units",
    name: "Custom and Industrial Units",
    category: "hvac",
    brand: "GAMI",
    description:
      "Packaged, fresh air and condensing units built to project specification for corrosive, coastal and hazardous locations.",
    image: "/images/catalogue/hvac/custom-dx-fresh-air-unit.webp",
    images: ["/images/catalogue/hvac/custom-dx-fresh-air-unit.webp", "/images/catalogue/hvac/custom-double-skin-packaged-unit.webp", "/images/catalogue/hvac/mega-rooftop-gpu-unit.webp"],
    imageFit: "cutout",
    specifications: [
      { label: "Mega rooftop range (GPU)", value: "7.5 TR to 118 TR at 50 Hz; 8.7 TR to 136 TR at 60 Hz" },
      { label: "Casing", value: "SS316L casing, fasteners and fittings available" },
      { label: "Base frame", value: "Hot-dip galvanised structural steel" },
      { label: "Coils", value: "Coated aluminium, copper or electro-tinned copper fins" },
      { label: "Paint", value: "Marine coating system, 300 micron DFT or to project specification" },
      { label: "Electrical panels", value: "IP65, IP66, NEMA 4X or NEMA 7 options" },
      { label: "Hazardous areas", value: "Zone 1 and Zone 2 explosion-proof designs; third-party ATEX certification can be arranged" },
      { label: "Filtration", value: "Bag filter, pre-filter and HEPA options" },
    ],
  },

  // Elevators — FUJI Universal
  {
    slug: "passenger-elevator",
    name: "Passenger Elevator",
    category: "elevators",
    brand: "FUJI Universal",
    description: "Passenger lifts for residential, office and hotel buildings, with six documented car decoration series.",
    image: "/images/catalogue/passenger-lift.jpg",
    images: ["/images/catalogue/passenger-k2201.jpg", "/images/catalogue/passenger-k2205.jpg", "/images/catalogue/passenger-k2209.jpg", "/images/catalogue/passenger-k2210.jpg", "/images/catalogue/passenger-k2212.jpg", "/images/catalogue/passenger-k2213.jpg"],
    specifications: [
      { label: "Car decoration series", value: "FUJICN-K2201, K2205, K2209, K2210, K2212, K2213" },
    ],
  },
  {
    slug: "hospital-elevator",
    name: "Hospital Elevator",
    category: "elevators",
    brand: "FUJI Universal",
    image: "/images/catalogue/hospital-lift.jpg",
    description: "Bed and patient lifts for hospitals and clinics, planned around stretchers, staff and equipment.",
  },
  {
    slug: "freight-elevator",
    name: "Freight Elevator",
    category: "elevators",
    image: "/images/catalogue/freight-lift.jpg",
    brand: "FUJI Universal",
    description: "Goods lifts for warehouses, retail back-of-house and industrial buildings.",
  },
  {
    slug: "observation-elevator",
    name: "Observation Elevator",
    category: "elevators",
    brand: "FUJI Universal",
    description: "Panoramic lifts with glazed cars for atriums, hotels and malls, in six car designs.",
    image: "/images/catalogue/observation-lift.jpg",
    images: ["/images/catalogue/observation-g03.jpg", "/images/catalogue/observation-g09.jpg", "/images/catalogue/observation-g02.jpg", "/images/catalogue/observation-g10.jpg", "/images/catalogue/observation-g11.jpg", "/images/catalogue/observation-g12.jpg"],
    specifications: [
      { label: "Car decoration series", value: "FJTSU-G02, G03, G09, G10, G11, G12" },
    ],
  },
  {
    slug: "home-elevator",
    name: "Home Elevator",
    category: "elevators",
    brand: "FUJI Universal",
    image: "/images/catalogue/home-lift.jpg",
    description: "Home lifts for villas and private houses, including access for elderly residents.",
  },
  {
    slug: "car-elevator",
    name: "Car Elevator",
    category: "elevators",
    brand: "FUJI Universal",
    image: "/images/catalogue/car-elevator.jpg",
    description: "Vehicle lifts that move cars between parking levels where a ramp will not fit.",
  },
  {
    slug: "dumbwaiter",
    name: "Dumbwaiter",
    category: "elevators",
    brand: "FUJI Universal",
    image: "/images/catalogue/dumbwaiters.jpg",
    description: "Small service lifts for food, laundry and documents in restaurants, hotels and villas.",
  },
  {
    slug: "gearless-traction-machine",
    name: "Gearless Traction Machine",
    category: "elevators",
    brand: "FUJI Universal",
    image: "/images/catalogue/gearless-motor.jpg",
    model: "Permanent-magnet synchronous",
    description:
      "Permanent-magnet synchronous gearless traction machine that needs no lubricant renewal.",
    specifications: [
      { label: "Energy", value: "Saves more than 33% compared with traditional technology (FUJI)" },
      { label: "Maintenance", value: "No lubricant renewal; no grease pollution" },
      { label: "Operation", value: "Low noise" },
      { label: "Lift speed", value: "Up to 10 m/s" },
    ],
  },
  {
    slug: "cabin-finishes",
    name: "Cabin Finishes",
    category: "elevators",
    brand: "FUJI Universal",
    description: "Lift car interiors in wood, silver and gold finishes, for new lifts and cabin upgrades.",
    image: "/images/catalogue/cabin-wood-1.jpg",
    images: ["/images/catalogue/cabin-wood-1.jpg", "/images/catalogue/cabin-wood-2.jpg", "/images/catalogue/cabin-wood-3.jpg", "/images/catalogue/cabin-silver-1.jpg", "/images/catalogue/cabin-silver-2.jpg", "/images/catalogue/cabin-silver-3.jpg", "/images/catalogue/cabin-gold-1.jpg", "/images/catalogue/cabin-gold-2.jpg", "/images/catalogue/cabin-gold-3.jpg"],
  },

  // Escalators — FUJI Universal
  {
    slug: "escalator",
    name: "Escalator",
    category: "escalators",
    brand: "FUJI Universal",
    description: "Escalators for malls, transport buildings and other places with a constant flow of people.",
    image: "/images/catalogue/escalator-atrium.jpg",
    imagePosition: "76% 50%",
    imageRatio: "5 / 4",
  },
  {
    slug: "moving-walk",
    name: "Moving Walk",
    category: "escalators",
    brand: "FUJI Universal",
    description: "Moving walks for long, level routes and for shoppers with trolleys.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsByCategory = (category: ProductCategory) =>
  products.filter((p) => p.category === category);
export const categoryName = (category: ProductCategory) =>
  productCategories.find((c) => c.key === category)?.label ?? category;

export const isProductCategory = (value: string | undefined): value is ProductCategory =>
  productCategories.some((c) => c.key === value);
