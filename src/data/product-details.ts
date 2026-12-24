// Long-form copy for the catalogue product pages, keyed by product slug.
// Sources: "GAMI Presentation - 05.09.2021" and "Nasar Al Masa Elevator and Escalator" brochure.
// The elevator brochure names lift types but prints no loads, car sizes or travel heights, so none are stated:
// those entries explain the use and list what has to be settled for a quotation.

export type ProductDetail = {
  /** Search title; falls back to the product name */
  seoTitle?: string;
  overview: string[];
  features: { title: string; text: string }[];
  applications: string[];
  /** Installation and service paragraph */
  service: string;
  related: string[];
};

export const productDetails: Record<string, ProductDetail> = {
  // ——— HVAC ———
  "air-cooled-screw-chillers": {
    seoTitle: "Air-Cooled Screw Chillers up to 300 TR, UAE",
    overview: [
      "An air-cooled chiller produces chilled water for a whole building and rejects the heat directly to outside air, so there is no cooling tower to feed or treat. The chilled water then serves air handling units and fan coil units on each floor.",
      "This GAMI range is modular: capacity is built up to 300 TR to match the cooling load. It is manufactured to JIS and Hitachi standards, with the compressor, axial fans, fan motors and control box all supplied by Hitachi.",
    ],
    features: [
      { title: "Condenser built for heat", text: "Inner-groove copper tube and louvre fins at 12 fins per inch increase heat transfer. The range is tested at 55 °C." },
      { title: "Economizer circuit", text: "The semi-hermetic screw compressor works with an economizer to raise efficiency." },
      { title: "Compact plant area", text: "GAMI lists a small footprint and low weight among the benefits of the design, which helps on roofs with limited structure or space." },
    ],
    applications: ["High-rise buildings", "Hospitals and clinics", "Schools and universities", "Hotels", "Shopping malls", "Factories"],
    service:
      "Chiller selection starts from the building load. Nasar Al Masa sizes and configures the unit, installs it, then tests and commissions it with the rest of the chilled-water system. GAMI states that every chiller is performance tested at full load in its own laboratory before dispatch.",
    related: ["screw-r134a-chillers", "modular-air-handling-units", "fan-coil-units"],
  },
  "screw-r134a-chillers": {
    seoTitle: "R134a Screw Chillers, 45 to 500 TR",
    overview: [
      "The R134a line extends the GAMI chiller range to 500 TR nominal and to both 50 Hz and 60 Hz supplies. It suits larger central plants and sites where several chillers have to be run as one system.",
      "Buildings rarely need full cooling all day. The range is designed for strong part-load performance (IPLV) as well as a full-load COP of 3.12 to 3.44.",
    ],
    features: [
      { title: "Plant-wide monitoring", text: "Up to 60 chillers can be watched from a single touchscreen over RS485 or Ethernet." },
      { title: "Microprocessor control", text: "An MCS controller manages the unit, housed in a weatherproof NEMA 4 enclosure. A touchscreen is optional." },
      { title: "Project options", text: "GAMI has supplied this type with acoustic compressor enclosures and a chiller plant manager on a 127 TR unit." },
    ],
    applications: ["Central plant for towers", "Hospitals", "University campuses", "Industrial process cooling", "Large retail", "Chiller replacement"],
    service:
      "Multi-chiller plants depend on correct sequencing as much as on the machines. Commissioning therefore covers the controls and monitoring link as well as the refrigeration circuit, and maintenance can continue under contract after handover.",
    related: ["air-cooled-screw-chillers", "condensing-units", "modular-air-handling-units"],
  },
  "modular-air-handling-units": {
    seoTitle: "Modular Air Handling Units (AHU), up to 85,000 CFM",
    overview: [
      "An air handling unit filters, cools and moves air for large spaces through ductwork. Modular units are assembled from sections, so filters, coils, fans and heat recovery can be chosen for the job.",
      "The GAMI GAH range covers 1,600 to 45,000 CFM as standard and can be customised up to 85,000 CFM. It is Eurovent certified, with UL certification available as an option.",
    ],
    features: [
      { title: "Four ways to recover energy", text: "Exhaust air can pre-cool incoming fresh air through a rotary wheel, heat pipe, cross-flow plate or runaround coil. The right choice depends on space and on whether the air streams may meet." },
      { title: "Rigid aluminium frame", text: "A pentapost aluminium profile carries the panels and lets sections be joined on site." },
      { title: "Flexible specification", text: "Coil, fan and filter sections are specified to the project instead of being taken from a fixed list." },
    ],
    applications: ["Offices and towers", "Shopping malls", "Schools and universities", "Airports", "Convention centres", "Industrial buildings"],
    service:
      "Large units often arrive in sections, so access routes and plant-room dimensions are checked before the order is placed. After assembly, the unit is tested and commissioned with the duct and chilled-water systems it serves.",
    related: ["hygienic-modular-air-handling-units", "small-size-air-handling-units", "idec-fresh-air-units"],
  },
  "hygienic-modular-air-handling-units": {
    seoTitle: "Hygienic Air Handling Units for Hospitals",
    overview: [
      "In an operating theatre or a food plant, the air handler itself must not become a source of contamination. The hygienic version of the modular AHU removes the places where moisture and microbes collect.",
      "Its inner skin is stainless steel without sharp joints, components can be reached for cleaning, and filtration can finish with a HEPA stage. The manufacturer's documentation shows TÜV SÜD hygiene certification to VDI 6022-1, VDI 3803-1, DIN 1946-4 and EN 13053.",
    ],
    features: [
      { title: "Cleanable interior", text: "The eliminator has a stainless steel frame, no sharp edges, and slides out on a rail." },
      { title: "Tight filtration", text: "M5 filters sit in stainless frames with clip-on gaskets to prevent bypass. HEPA filters protect the cleanest areas." },
      { title: "Low-leakage dampers", text: "Class 4 dampers are gasketed at the blades, with covers over the gear mechanism." },
      { title: "Hygienic fan section", text: "Choose a belt-driven fan with antimicrobial paint, or a direct-driven plug fan with a shallow construction depth." },
    ],
    applications: ["Operating theatres and wards", "Clinics and laboratories", "Pharmaceutical production", "Food processing", "Cleanrooms", "Replacement of older units"],
    service:
      "Hygienic systems have to stay clean during installation as well as after it. Filter grades, pressure regime and access for cleaning are agreed with the consultant and the operator before the unit is configured.",
    related: ["hygienic-fan-coil-units", "modular-air-handling-units", "screw-r134a-chillers"],
  },
  "small-size-air-handling-units": {
    seoTitle: "Small Air Handling Units, 1,350 to 5,300 CFM",
    overview: [
      "Where a full modular AHU is too large, this single-section unit does the same work in a compact casing. It hangs in a ceiling void as standard, and a floor-mounted version is optional.",
      "The coil can be direct expansion or chilled water, including district cooling, so the unit fits both small stand-alone projects and floors served by a central plant. The related ecology unit adds treatment stages for kitchen and odour-laden air.",
    ],
    features: [
      { title: "Insulated double skin", text: "25 mm PU foam panels limit heat gain and condensation. A 50 mm panel is available." },
      { title: "Ecology modules", text: "An electrostatic precipitator, activated carbon filter and G2 metallic filter can be combined to treat smoke, grease and odour." },
      { title: "Vibration and safety options", text: "Spring isolators, a belt guard and an external power switch are offered on the ecology unit." },
    ],
    applications: ["Restaurants and cafes", "Commercial kitchens", "Shops and showrooms", "Clinics", "Small offices", "Corridors and lobbies"],
    service:
      "Ceiling units need a clear void, drain fall and access for filter changes. These points are checked on site first, because they are difficult to correct once the ceiling is closed.",
    related: ["fan-coil-units", "modular-air-handling-units", "condensing-units"],
  },
  "fan-coil-units": {
    seoTitle: "Fan Coil Units (FCU), 300 to 2,000 CFM",
    overview: [
      "A fan coil unit cools one room or zone using chilled water from a central plant. Each space keeps its own temperature control, which is why towers, hotels and hospitals use them in large numbers.",
      "Two designs are available. DT models provide the high static pressure needed for ducted runs, while BT models are low-static units for short ducts or direct discharge.",
    ],
    features: [
      { title: "Quiet by design", text: "Coil face velocity is held to 2.1 m/s or less and the casing is acoustically insulated, which keeps noise down in bedrooms and offices." },
      { title: "EC motor option", text: "An EC motor takes a 0 to 10 V signal for precise speed control. GAMI gives a minimum saving of 20 to 30% a year." },
      { title: "Casing and drain choices", text: "Galvanised, painted or stainless casings, with an optional stainless or extended drain pan to manage condensate." },
    ],
    applications: ["Apartment towers", "Hotels", "Offices", "Hospitals", "Schools", "District cooling buildings"],
    service:
      "On a tower, the same unit may be installed hundreds of times, so valve arrangement, drain fall and access hatches are worth settling on the first floor. Units are commissioned with the chilled-water system, and replacement units can be supplied for existing buildings.",
    related: ["hygienic-fan-coil-units", "air-cooled-screw-chillers", "small-size-air-handling-units"],
  },
  "hygienic-fan-coil-units": {
    seoTitle: "Stainless Steel Hygienic Fan Coil Units",
    overview: [
      "Standard fan coils have galvanised interiors that are difficult to clean and can corrode under washdown. This version is made in SS316 stainless steel inside and out.",
      "It serves individual rooms where hygiene matters but a dedicated air handling unit is not justified, such as food preparation areas and treatment rooms.",
    ],
    features: [
      { title: "SS316 throughout", text: "Both casing skins are 316-grade stainless steel, which resists corrosion and cleaning agents." },
      { title: "Insulated panels", text: "PU foam sandwich panels in a pentapost frame reduce condensation on the outside of the casing." },
      { title: "Draw-through airflow", text: "The fan sits after the coil, giving the static pressure needed for ductwork and finer filters." },
    ],
    applications: ["Food processing rooms", "Hospital treatment areas", "Laboratories", "Dairies and cold preparation areas"],
    service:
      "Access for cleaning is part of the installation design: panels, drain pan and coil must be reachable without disturbing the room below. Cleaning methods should be shared at enquiry stage.",
    related: ["hygienic-modular-air-handling-units", "fan-coil-units", "small-size-air-handling-units"],
  },
  "rooftop-packaged-units": {
    seoTitle: "Rooftop Packaged AC Units, 3.5 to 50 TR",
    overview: [
      "A packaged unit holds the compressor, condenser, evaporator and fan in one casing. It sits on the roof and connects to the supply and return ducts, leaving no refrigerant pipework to run through the building.",
      "The GAMI range covers 3.5 to 50 TR and operates at up to 52 °C ambient. Units are designed to the energy-efficiency requirements of ESMA, Estidama and SASO.",
    ],
    features: [
      { title: "Rated at Gulf conditions", text: "Consumption of 1.4 kW per TR is approved by MEW at 48 °C dry bulb, not at a mild test temperature." },
      { title: "Low noise and vibration", text: "This matters where the unit stands directly above occupied space." },
      { title: "Protected condenser", text: "A condenser guard is fitted, and a PCB controller manages operation." },
    ],
    applications: ["Supermarkets and retail", "Schools", "Warehouses", "Mosques", "Restaurants", "Low-rise offices"],
    service:
      "Work on site covers lifting, roof support, duct connection, power supply and commissioning. Because everything is in one casing, a unit can later be serviced or exchanged without entering the occupied area.",
    related: ["gpuv-large-rooftop-units", "gpuj-rooftop-units", "inverter-rooftop-units"],
  },
  "gpuj-rooftop-units": {
    seoTitle: "GPUJ Double-Tier Rooftop Units",
    overview: [
      "The GPUJ is a packaged rooftop unit with its air connections arranged in two tiers, one above the other, instead of side by side.",
      "GAMI positions the series for the replacement market, where a new unit has to fit an existing roof position and duct connection. Thirteen models run from Model 4 to Model 30, with other sizes made to order.",
    ],
    features: [
      { title: "Upper and lower air connections", text: "The up-and-down configuration separates supply and return openings, which helps when matching existing ductwork." },
      { title: "Three refrigerants", text: "Available with R407C, R410A or R134a." },
      { title: "Efficiency at 48 °C", text: "The series meets the MEW limit of 1.4 kW per TR and is designed to ESMA, Estidama and SASO EER requirements." },
    ],
    applications: ["Replacement of ageing rooftop units", "Shops and supermarkets", "Schools", "Offices with limited roof area"],
    service:
      "For a replacement, the existing base, duct openings and electrical supply are surveyed before a model is selected. That limits roof alterations and the time the building spends without cooling.",
    related: ["rooftop-packaged-units", "gpuv-large-rooftop-units", "inverter-rooftop-units"],
  },
  "gpuv-large-rooftop-units": {
    seoTitle: "GPUV Large Rooftop Units, 35 to 70 TR",
    overview: [
      "Large halls and stores can be cooled by one GPUV instead of several smaller rooftop units. Seven models cover a nominal 35 to 70 TR.",
      "V-shaped condenser coils fit more heat-exchange surface into a compact footprint, and the unit reaches an EER of 10.5 to 11.9.",
    ],
    features: [
      { title: "Ready for the BMS", text: "A Carel controller with Modbus is standard. BACnet IP is available where the building system requires it." },
      { title: "Low-noise components", text: "Copeland scroll compressors and low-noise EBM-papst condenser fans are used across the series." },
      { title: "Economizer capability", text: "When outside air is cool enough, it can be used directly to reduce compressor running time." },
    ],
    applications: ["Hypermarkets", "Hotels", "Warehouses", "Exhibition and event halls", "Factories"],
    service:
      "A unit of this size needs a structural check, a lifting plan and early coordination of duct drops. BMS points are tested during commissioning so that alarms and set-points reach the operator from the first day.",
    related: ["rooftop-packaged-units", "inverter-rooftop-units", "custom-hvac-units"],
  },
  "inverter-rooftop-units": {
    seoTitle: "Inverter Rooftop AC Units, 5.7 to 29.3 TR",
    overview: [
      "A fixed-speed unit switches on and off to hold temperature. An inverter unit changes compressor speed instead, following the load as occupancy and sunlight change through the day.",
      "Ten models from 5.7 to 29.3 TR modulate from 20 to 100% of capacity. The saving is greatest in buildings that spend long hours at part load.",
    ],
    features: [
      { title: "Wide speed range", text: "Brushless DC compressors run from 20 Hz to 120 Hz." },
      { title: "Steadier room conditions", text: "Continuous modulation avoids the temperature swings that come with on-off cycling." },
      { title: "Connected control", text: "The Carel controller has Ethernet access and built-in BACnet or Modbus." },
    ],
    applications: ["Schools", "Offices", "Clinics", "Retail with variable occupancy", "Community buildings"],
    service:
      "Operating hours and occupancy are the useful figures to send with an enquiry, because they decide whether an inverter unit repays its cost over a fixed-speed model. Availability is confirmed at quotation.",
    related: ["rooftop-packaged-units", "gpuv-large-rooftop-units", "ducted-split-units"],
  },
  "ducted-split-units": {
    seoTitle: "Commercial Ducted Split AC Units, 3.5 to 50 TR",
    overview: [
      "A ducted split keeps the condensing unit outside and the indoor unit above the ceiling, with only grilles visible in the room. It suits tenants and mid-size buildings that have no central chilled water.",
      "The commercial series pairs the GCUN condensing unit with the GDS indoor unit, from 3.5 to 50 TR, for operation up to 52 °C ambient.",
    ],
    features: [
      { title: "Independent cooling", text: "Each shop, floor or tenant can run and be metered separately." },
      { title: "Rated for summer peaks", text: "Consumption is 1.6 kW per TR at 48 °C dry bulb and 30 °C wet bulb, to MEW requirements." },
      { title: "Optional double skin", text: "A double-skin indoor casing can be specified to reduce noise and heat gain." },
    ],
    applications: ["Retail units", "Restaurants", "Offices", "Police stations and public buildings", "Commercial towers"],
    service:
      "Installation includes refrigerant pipework, duct connection, condensate drainage and electrical supply, followed by testing. Pipe routes and outdoor unit positions are agreed early, since both affect performance and later access.",
    related: ["residential-ducted-split-units", "rooftop-packaged-units", "condensing-units"],
  },
  "residential-ducted-split-units": {
    seoTitle: "Residential Ducted Split AC for Villas and Apartments",
    overview: [
      "This series was designed for homes. The indoor unit is no more than 400 mm high, so it fits a typical dropped ceiling without lowering the whole room.",
      "The RCUN outdoor unit and RDS indoor unit cover 1.5 to 6 TR with a minimum EER of 11.6, meeting the requirements of ESMA, Estidama, SASO and MEW.",
    ],
    features: [
      { title: "Freedom to place the outdoor unit", text: "Total piping can reach 65 m, with up to 35 m vertical, so the condenser can stand on the roof or away from bedrooms." },
      { title: "TXV on every model", text: "A thermostatic expansion valve matches refrigerant flow to the load for steadier control." },
      { title: "Works through peak summer", text: "Operation is rated up to 52 °C ambient." },
    ],
    applications: ["Villas", "Apartments", "Townhouses", "Staff accommodation", "Small offices"],
    service:
      "Rooms are sized individually, since orientation and glazing change the load more than floor area alone. For an occupied home, work can be planned room by room. Maintenance is available for GAMI units and for other makes already installed.",
    related: ["ducted-split-units", "decorative-split-units", "fan-coil-units"],
  },
  "decorative-split-units": {
    seoTitle: "Wall, Cassette and Free-Standing Split AC Units",
    overview: [
      "Decorative splits are the units seen in the room. They need no ductwork, which makes them the simplest way to cool a single space or add cooling to a finished building.",
      "GAMI lists three types: high-wall units for bedrooms and small offices, cassettes that sit flush in a ceiling grid, and free-standing units for larger open rooms.",
    ],
    features: [
      { title: "High-wall", text: "Mounted above head height with the shortest installation time." },
      { title: "Cassette", text: "Distributes air from the centre of the ceiling, useful where walls are glazed or fully used." },
      { title: "Free-standing", text: "Stands on the floor and needs neither ceiling space nor a strong wall." },
    ],
    applications: ["Bedrooms and living rooms", "Small shops", "Meeting rooms", "Security and server rooms", "Majlis"],
    service:
      "Position decides comfort: the unit should not blow directly on a bed or desk, and the drain needs a clear fall. Capacity is selected for the room and confirmed at quotation.",
    related: ["residential-ducted-split-units", "ducted-split-units", "fan-coil-units"],
  },
  "condensing-units": {
    seoTitle: "Air-Cooled Condensing Units, up to 275 TR",
    overview: [
      "A condensing unit is the outdoor half of a direct-expansion system. Paired with an air handling unit, it cools air without a chilled-water circuit.",
      "GAMI builds the GCUN series with scroll compressors for small and mid-range duties, and with screw compressors above them. Both operate at up to 56 °C ambient.",
    ],
    features: [
      { title: "Capacity control", text: "Screw models use a slide valve for continuous control, so output follows the load closely." },
      { title: "Electrical protection", text: "Phase loss, voltage, pressure and overload are all monitored. Screw models add reverse-rotation protection." },
      { title: "Options for difficult sites", text: "Coated coils, marine paint, an IP66 panel, hot gas bypass and soft starters can be specified." },
    ],
    applications: ["DX air handling units", "Fresh air systems", "Factories", "Cold and process areas", "Coastal and industrial sites"],
    service:
      "The condensing unit and the coil it serves must be matched, so both are selected together. Pipe sizing, oil return and pump-down are checked at commissioning. Availability is confirmed at quotation.",
    related: ["ducted-split-units", "custom-hvac-units", "small-size-air-handling-units"],
  },
  "idec-fresh-air-units": {
    seoTitle: "IDEC Fresh Air and Ventilation Units",
    overview: [
      "Fresh air is one of the heaviest loads on a Gulf building, because every cubic metre arrives hot. An IDEC unit takes out part of that heat by evaporation before the main cooling system has to work on it.",
      "The first stage cools the air indirectly, without adding moisture. A second, direct stage follows. GAMI gives a wet bulb efficiency of up to 130%.",
    ],
    features: [
      { title: "Two-stage cooling", text: "An indirect coil and pump are followed by direct evaporative pads with a stainless steel sump." },
      { title: "Efficient fans", text: "EC fans move the supply air, with direct-drive fans on the heat rejection side." },
      { title: "Managed water", text: "Automatic water quality management is built in, with one water connection and one power connection." },
    ],
    applications: ["Fresh air for schools", "Kitchens and workshops", "Warehouses", "Pre-cooling ahead of an AHU"],
    service:
      "Evaporative cooling gives most in dry conditions and less on humid coastal days, so site climate and water supply are reviewed before it is recommended. Availability is confirmed at quotation.",
    related: ["modular-air-handling-units", "small-size-air-handling-units", "inverter-rooftop-units"],
  },
  "custom-hvac-units": {
    seoTitle: "Custom and Industrial HVAC Units",
    overview: [
      "Some sites rule out a catalogue unit: salt air, corrosive process gas, a hazardous-area classification or a footprint that nothing standard will fit. GAMI builds units to specification for these conditions.",
      "Options include complete fresh air units on one base frame, with refrigerant piping and wiring finished at the factory.",
    ],
    features: [
      { title: "Corrosion protection", text: "SS316L casings, galvanised frames, coated or copper-finned coils and a multi-coat marine paint system." },
      { title: "Hazardous areas", text: "Explosion-proof motors and panels for Zone 1 and Zone 2 can be included in the design." },
      { title: "Plug and play assembly", text: "Skid or common-base units reduce refrigeration and electrical work on site." },
      { title: "Remote supervision", text: "BACnet, Modbus or LON interfaces and volt-free contacts connect the unit to plant controls." },
    ],
    applications: ["Coastal and offshore sites", "Oil and gas facilities", "Process plants", "Laboratories", "Hospitals with fixed space limits"],
    service:
      "A custom unit begins with the project specification. Send the area classification, ambient design temperature, airflow, available space and any panel or paint requirement. Certification for the finished unit is agreed for each order.",
    related: ["condensing-units", "gpuv-large-rooftop-units", "hygienic-modular-air-handling-units"],
  },

  // ——— Elevators ———
  "passenger-elevator": {
    seoTitle: "Passenger Elevators: Supply and Installation, UAE",
    overview: [
      "The passenger lift is the one people use every day, so ride comfort, waiting time and appearance all count. FUJI Universal lifts are made to the building's requirements instead of a single fixed size.",
      "Six car decoration series are available, from brushed steel to warm metallic and mirrored interiors. Wood, silver and gold cabin finishes extend the choice.",
    ],
    features: [
      { title: "Gearless drive", text: "A permanent-magnet synchronous machine runs quietly and needs no lubricant renewal." },
      { title: "Automatic rescue device", text: "If power fails, the lift travels to the nearest floor and opens its doors while a voice message reassures passengers." },
      { title: "Optional card access", text: "ID or IC cards can restrict use of the lift to residents, staff or approved visitors." },
    ],
    applications: ["Apartment buildings", "Offices", "Hotels", "Shopping centres", "Schools", "Public buildings"],
    service:
      "A quotation needs the number of stops, travel height, shaft size, pit and headroom, and the expected number of users. Nasar Al Masa supplies and installs the lift and can maintain it after handover.",
    related: ["cabin-finishes", "gearless-traction-machine", "observation-elevator"],
  },
  "hospital-elevator": {
    seoTitle: "Hospital and Bed Elevators, UAE",
    overview: [
      "A hospital lift carries beds, stretchers, equipment and the staff who accompany them. The car is therefore planned for depth and door width before anything else.",
      "Smooth starting, accurate levelling at the floor and dependable operation matter more here than in most buildings, because a jolt or a step at the threshold affects a patient.",
    ],
    features: [
      { title: "Rescue on power failure", text: "The automatic rescue device brings the car to the nearest floor and opens the doors." },
      { title: "Quiet running", text: "The gearless machine is low in noise, which suits wards close to the shaft." },
      { title: "Controlled use", text: "Optional card access can reserve a lift for clinical staff or patient transfer." },
    ],
    applications: ["Hospitals", "Clinics and medical centres", "Rehabilitation centres", "Care homes"],
    service:
      "Bed dimensions, the number of attendants and the required load should be confirmed with the healthcare operator before the shaft is fixed. In a working hospital, installation and later service are planned around clinical activity.",
    related: ["passenger-elevator", "freight-elevator", "gearless-traction-machine"],
  },
  "freight-elevator": {
    seoTitle: "Freight and Goods Elevators, UAE",
    overview: [
      "Freight lifts move pallets, trolleys and stock between floors. They take rough use, so load, door opening and how goods are wheeled in decide the design.",
      "Separating goods from passenger traffic also protects the finishes of the main lifts and shortens waiting time for visitors.",
    ],
    features: [
      { title: "Built to the load", text: "Car size and capacity are set by the heaviest item and the way it is loaded, not only by average weight." },
      { title: "Practical interiors", text: "Finishes can be chosen for durability instead of decoration." },
      { title: "Lower running cost", text: "Gearless traction and controlled LED car lighting reduce energy use where they are specified." },
    ],
    applications: ["Warehouses", "Factories", "Malls and supermarkets", "Hotels, back of house", "Workshops"],
    service:
      "Send the maximum load, the largest item, the loading method (hand, trolley or pallet truck) and the number of floors. Installation is coordinated with loading bays so that deliveries can continue.",
    related: ["car-elevator", "dumbwaiter", "passenger-elevator"],
  },
  "observation-elevator": {
    seoTitle: "Panoramic and Observation Elevators, UAE",
    overview: [
      "An observation lift, also called a panoramic lift, has a glazed car that turns the journey into a view. It is a visible part of the architecture, often placed in an atrium or on a facade.",
      "Six car designs are available, including square, faceted and curved forms in silver and gold tones.",
    ],
    features: [
      { title: "Six car designs", text: "FJTSU-G02, G03, G09, G10, G11 and G12 differ in plan shape, glazing and ornament." },
      { title: "Visible from every side", text: "Because the car and shaft are seen, structure, cabling and lighting are considered as part of the design." },
      { title: "LED car lighting", text: "Automatically controlled LED lamps reduce energy use and keep the car evenly lit." },
    ],
    applications: ["Shopping malls", "Hotel lobbies and atriums", "Office buildings", "Villas with a central void", "Visitor attractions"],
    service:
      "Early coordination with the architect is important, since the lift affects the glazing, steelwork and floor openings around it. Cleaning access to the shaft glass should also be planned from the start.",
    related: ["passenger-elevator", "cabin-finishes", "home-elevator"],
  },
  "home-elevator": {
    seoTitle: "Home Elevators for Villas in the UAE",
    overview: [
      "A home lift keeps every floor of a villa usable for elderly parents, for anyone with limited mobility, and for daily tasks such as moving luggage and shopping.",
      "It can be planned into a new villa or added to an existing one. Car interiors can be matched to the house in wood, silver or gold finishes.",
    ],
    features: [
      { title: "Safe in a power cut", text: "With the automatic rescue device, the lift moves to the nearest floor and opens instead of stopping between levels." },
      { title: "Quiet operation", text: "The gearless machine has low noise, which matters when the shaft adjoins bedrooms." },
      { title: "Interiors to choose from", text: "Choose from a wide selection of cabin panels, ceilings and floors." },
    ],
    applications: ["New villas", "Existing private houses", "Duplex and penthouse apartments", "Homes with elderly residents"],
    service:
      "For an existing villa, the first step is a survey to find a position that works on every floor. Useful details are the number of stops, floor heights, available space and whether a pit can be formed.",
    related: ["cabin-finishes", "dumbwaiter", "observation-elevator"],
  },
  "car-elevator": {
    seoTitle: "Car Elevators for Parking, UAE",
    overview: [
      "A ramp between parking levels takes up space that could hold more cars. A car lift replaces it with a single shaft, which can make basement or rooftop parking possible on a narrow plot.",
      "The lift carries the vehicle on a full-size platform, so car length, turning space and waiting area are part of the design as much as the lift itself.",
    ],
    features: [
      { title: "Saves plot area", text: "One shaft serves every parking level in place of a ramp on each." },
      { title: "Sized to the vehicle", text: "Platform dimensions and load are set by the largest car expected, including SUVs." },
      { title: "Restricted access", text: "Optional ID or IC card control limits use to authorised drivers." },
    ],
    applications: ["Residential basements", "Villas with underground parking", "Hotels", "Car showrooms", "Service centres"],
    service:
      "Provide the plot layout, number of levels, vehicle sizes and expected peak traffic. Entry and exit direction should be settled early, because it changes the door arrangement and the shaft.",
    related: ["freight-elevator", "passenger-elevator", "gearless-traction-machine"],
  },
  dumbwaiter: {
    seoTitle: "Dumbwaiters and Service Lifts, UAE",
    overview: [
      "A dumbwaiter is a small goods lift that carries items, never people. It saves staff from using stairs with trays, linen or files.",
      "It needs far less space than a passenger lift, so it can often be built beside a kitchen, pantry or store.",
    ],
    features: [
      { title: "Counter-height loading", text: "Openings can be set at working height so that trays slide in and out without lifting." },
      { title: "Separate from guests", text: "Food and laundry move without using passenger lifts or public stairs." },
      { title: "Small footprint", text: "The compact shaft suits refurbishment as well as new buildings." },
    ],
    applications: ["Restaurants and cafes", "Hotels", "Hospitals", "Villas", "Offices and archives"],
    service:
      "Confirm what will be carried, its size and weight, the number of stops and whether openings are needed on one side or two. For kitchens, choose surfaces that can be cleaned daily.",
    related: ["freight-elevator", "home-elevator", "hospital-elevator"],
  },
  "gearless-traction-machine": {
    seoTitle: "Gearless Traction Machines for Elevators",
    overview: [
      "The traction machine moves the lift. In a gearless design the motor drives the sheave directly, which removes the gearbox along with its friction, oil and noise.",
      "FUJI uses rare-earth permanent magnets with coaxial transmission and digital frequency control. The company states an energy saving of more than 33% compared with traditional technology.",
    ],
    features: [
      { title: "Less to maintain", text: "There is no gear oil to renew and no grease to contaminate the machine space." },
      { title: "Energy feedback", text: "A regeneration system can return energy generated by the moving lift to the building's electrical supply." },
      { title: "Suitable for high speeds", text: "FUJI lifts can be engineered for speeds up to 10 m/s, depending on the building." },
    ],
    applications: ["New passenger lifts", "High-rise buildings", "Hospitals and hotels", "Modernisation of geared lifts"],
    service:
      "Changing an old geared machine is one of the clearest gains in a modernisation project. The existing shaft, ropes, controller and supply are assessed first, so the new drive suits the parts that remain.",
    related: ["passenger-elevator", "hospital-elevator", "cabin-finishes"],
  },
  "cabin-finishes": {
    seoTitle: "Elevator Cabin Designs in Wood, Silver and Gold",
    overview: [
      "The cabin is the part of a lift people see and touch. Designs fall into three families: wood panelling, silver metallic finishes and gold.",
      "Each combines wall panels, a ceiling light pattern, handrail and floor. Choices can be made to match a lobby, a hotel interior or a private villa.",
    ],
    features: [
      { title: "Wood", text: "Panelled walls in light and dark tones, with steel or gold trim. Suited to homes and hotels." },
      { title: "Silver", text: "Brushed, mirrored and patterned metallic finishes for offices, hospitals and busy public buildings." },
      { title: "Gold", text: "Gold-toned panels, many with dark or patterned accents, for villas and formal lobbies." },
    ],
    applications: ["New passenger lifts", "Home lifts", "Hotel and office lobbies", "Refurbishment of existing cabins"],
    service:
      "Images show design direction; panels and colours should be approved from samples. When an existing cabin is refurbished, the added weight of stone floors or heavy panels is checked against the lift's rated load.",
    related: ["passenger-elevator", "home-elevator", "observation-elevator"],
  },

  // ——— Escalators ———
  escalator: {
    seoTitle: "Escalator Supply, Installation and Maintenance, UAE",
    overview: [
      "An escalator moves a continuous flow of people without the wait of a lift. In a mall or station it also guides visitors to the next floor and shapes how they move through the building.",
      "Nasar Al Masa supplies FUJI Universal escalators, installs them, and provides maintenance and modernisation for units already in service.",
    ],
    features: [
      { title: "Constant capacity", text: "Suited to two or three connected floors with heavy, steady traffic. Lifts remain necessary for wheelchairs, prams and higher floors." },
      { title: "Planned as a pair", text: "Up and down units are usually arranged together, in parallel or crossed, depending on the route visitors should take." },
      { title: "Made to the building", text: "Floor-to-floor height, width and finish follow the project's requirements." },
    ],
    applications: ["Shopping malls", "Metro and bus stations", "Airports", "Hotels and convention centres", "Department stores"],
    service:
      "An escalator arrives as a large, heavy assembly, so access and lifting must be planned before the facade closes. Steps, chains, handrails and safety devices need regular inspection, with work scheduled outside opening hours where possible.",
    related: ["moving-walk", "passenger-elevator", "observation-elevator"],
  },
  "moving-walk": {
    seoTitle: "Moving Walks and Travelators, UAE",
    overview: [
      "A moving walk, or travelator, carries people along a level or gently sloping path. It shortens long walks in terminals and lets shoppers change floor with a loaded trolley.",
      "It belongs to the same FUJI Universal range as the escalator, and the same team handles supply, installation and maintenance.",
    ],
    features: [
      { title: "Trolley friendly", text: "A flat surface without steps suits trolleys, luggage and prams, subject to the design of the unit and the trolley." },
      { title: "Level or inclined", text: "Level units cover distance; inclined units connect floors and need considerably more length than an escalator." },
      { title: "Coordinated early", text: "Pit, supports and floor finishes have to be fixed with the structure." },
    ],
    applications: ["Hypermarkets", "Airports", "Metro interchanges", "Exhibition centres", "Mall car parks"],
    service:
      "Send the travel length, any change in level, the clear width available and whether trolleys will be used. Model data is supplied with the quotation.",
    related: ["escalator", "passenger-elevator", "freight-elevator"],
  },
};
