// Bodies of the keyword landing pages (see landingIndex.js). Plain data shared
// by the page component, the Markdown twins and the FAQ structured data.
// Keep claims to SunMount's published specifications and general engineering
// facts. Prices are never typed here: sections with `prices: true` render the
// table from src/data/prices.js, and prose uses {tokens} filled from it.
//
// Section shape: { h2, p?: [paragraphs], list?: [items], table?: { head, rows },
//                  prices?: true, systems?: [product slugs], links?: [{ to, label }] }
import { LANDING_INDEX } from './landingIndex.js'
import { fillPrices } from './prices.js'

// Prose uses {tokens} (see prices.js) so FAQ answers follow the price data.
const fillDeep = v =>
  typeof v === 'string' ? fillPrices(v)
    : Array.isArray(v) ? v.map(fillDeep)
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fillDeep(x)]))
    : v

const ALU_VS_GI = {
  head: ['Factor', 'Aluminium 6063-T6', 'Galvanised iron (GI)'],
  rows: [
    ['Weight', 'About one third of steel (2.7 g/cm³)', 'Heavy (7.85 g/cm³)'],
    ['Corrosion', 'Self-protecting oxide layer; does not rust', 'Depends on the zinc coating; cut edges need treatment'],
    ['Roof load', 'Low; spread along the sheet crests or purlins', 'Higher; concentrated on legs'],
    ['Roof penetrations', 'Few: rivets with EPDM tape, or existing screw holes', 'Usually more fixing points'],
    ['Installation', 'Light sections, cut on site, clamps slide in the rail slot', 'Fabricated frames, more lifting and bolting'],
    ['Maintenance', 'Minimal', 'Inspect and touch up the coating'],
    ['Best suited to', 'Tin shed, standing seam and asbestos roofs', 'RCC roofs with elevated frames, ground mount'],
  ],
}

const BODIES = [
  /* ── A. Aluminium solar structure ───────────────────────────── */
  {
    path: '/aluminium-solar-structure',
    label: 'ALUMINIUM 6063-T6 · MADE IN SIRSA',
    intro: 'An aluminium solar structure is a set of extruded aluminium rails and clamps that holds solar panels on a roof without adding much weight to it. SunMount manufactures aluminium solar mounting structures in Sirsa, Haryana, in three rail families: Mono Rail, Mini Rail and Long Rail, plus Standing Seam clamps for roofs that must not be drilled. This page covers the alloy, the rail sizes, prices per watt, how aluminium compares with GI, and how to pick the right rail for your roof.',
    sections: [
      {
        h2: 'Why aluminium for a solar structure',
        p: [
          'Most factory, warehouse and shed roofs in India are trapezoidal metal sheets or asbestos cement sheets carried on steel purlins. These roofs were designed to keep the rain out, not to carry extra dead load. Aluminium weighs about 2.7 g/cm³ against 7.85 g/cm³ for steel, so an aluminium structure adds roughly one third of the load of a steel frame of the same volume.',
          'Aluminium also protects itself. Its surface forms a thin oxide layer that stops further corrosion, and anodising thickens that layer. It does not rust, so cut ends and drilled holes do not turn into weak points after a few monsoons. A solar panel carries a 25-year performance warranty; the structure under it has to last as long.',
          'The third reason is speed. Aluminium rails are light enough for one person to carry, can be cut to length on site, and accept clamps anywhere along the slot. Crews spend less time on the roof and make fewer holes in it.',
        ],
      },
      {
        h2: 'Aluminium 6063-T6: the alloy and the profiles',
        p: [
          'SunMount rails and clamps are extruded from aluminium 6063-T6. 6063 is an aluminium-magnesium-silicon alloy made for extrusion: it flows into precise, thin-walled shapes with a clean surface. T6 is the temper: the profile is solution heat-treated and then artificially aged, which gives it its full strength.',
          'Each rail has a slot along its length. Mid clamps and end clamps slide in the slot and lock with an SS 304 stainless steel bolt, so the same rail suits any module width. EPDM rubber sits between the rail base and the roof sheet to seal the fixing and keep the two metals apart. Rails are supplied anodized or non-anodized.',
        ],
        list: [
          'Rails and clamps: aluminium 6063-T6, anodized or non-anodized',
          'Fasteners: SS 304 stainless steel (A2-70 bolts)',
          'Seals: EPDM tape and pads at every roof fixing',
          'Module frames: 30 mm, 35 mm and 40 mm, any PV module brand',
        ],
      },
      {
        h2: 'Aluminium rail for solar panels: sizes and types',
        p: ['Every aluminium rail for solar panels in the SunMount range, with the roof clearance it gives and how it fixes to the roof:'],
        table: {
          head: ['Rail', 'Roof clearance', 'Panel orientation', 'Fixes to', 'Typical use'],
          rows: [
            ['MonoRail 100 mm', '100 mm', 'Portrait', 'Sheet crest (rivet + EPDM tape)', 'Commercial and industrial tin sheds'],
            ['MonoRail 70 mm', '70 mm', 'Portrait', 'Sheet crest (rivet + EPDM tape)', 'High-wind and coastal sites'],
            ['MonoRail 65 mm', '65 mm', 'Portrait', 'Sheet crest (rivet + EPDM tape)', 'Height-restricted roofs'],
            ['MonoRail 100 mm Pro', '100 mm', 'Portrait', 'Sheet crest (rivet + EPDM tape)', 'Heavier modules, wider fixing spacing'],
            ['MiniRail 100 mm', '100 mm', 'Landscape', 'Sheet crest (rivet + EPDM tape)', 'Light commercial and smaller industrial sheds'],
            ['MiniRail 70 mm', '70 mm', 'Landscape', 'Sheet crest (rivet + EPDM tape)', 'Low-profile, cost-sensitive projects'],
            ['Short Rail', 'Short span', 'Portrait', 'Sheet crest (rivet + EPDM tape)', 'Narrow bays, canopies, retrofits'],
            ['Long Rail Light', 'Purlin-mounted', 'Landscape', 'Purlin (self-drilling screws)', 'Warehouses, asbestos roofs'],
            ['Long Rail Pro', 'Purlin-mounted', 'Landscape', 'Purlin (self-drilling screws)', 'Large landscape arrays'],
            ['Long Rail Ultra', 'Purlin-mounted', 'Landscape', 'Purlin (self-drilling screws)', 'Large-span sheds, extreme wind'],
          ],
        },
        systems: ['mono-rail', 'mini-rail', 'long-rail', 'standing-seam'],
        links: [{ to: '/products/long-rail', label: 'long rail solar structure' }],
      },
      {
        h2: 'Aluminium solar structure price per watt',
        p: ['Aluminium structure for metal roofs is priced per watt-peak (Wp) of the solar system it carries. Current indicative rates:'],
        prices: true,
        links: [{ to: '/solar-structure-price', label: 'Solar structure price per watt: what changes the rate' }],
      },
      {
        h2: 'Aluminium vs GI solar structure',
        p: ['Galvanised iron (GI) is the other common structure material in India. Both can carry panels safely when designed correctly, but they suit different roofs:'],
        table: ALU_VS_GI,
        links: [{ to: '/blog/aluminium-vs-gi-solar-mounting-structures', label: 'Full guide: aluminium vs GI solar mounting structures' }],
      },
      {
        h2: 'Wind rating',
        p: [
          'SunMount Mono Rail, Mini Rail, Long Rail and Standing Seam systems are rated for design wind speeds up to 200 km/h (about 55.6 m/s), which is above the highest basic wind speed zone in IS 875 (Part 3). The Inclined System, which tilts panels up to 20°, is rated up to 170 km/h.',
          'A rating is a ceiling, not a layout. The design wind speed of a building depends on its location, height and surroundings, and uplift is highest at roof edges and corners. Fixing spacing is therefore set for each project from the site\'s design wind speed.',
        ],
        links: [{ to: '/blog/solar-mounting-wind-load-india', label: 'Wind load and solar mounting structures in India' }],
      },
      {
        h2: 'How to choose the right aluminium structure',
        list: [
          'Trapezoidal tin shed, portrait panels: Mono Rail (100 mm, or 70 mm for high wind).',
          'Trapezoidal tin shed, landscape panels: Mini Rail (100 mm or 70 mm).',
          'Industrial shed or asbestos cement roof: Long Rail, fixed to the purlins.',
          'Standing seam (clip-lock) roof: Standing Seam clamps, with no drilling.',
          'Flat or low-pitch roof facing the wrong way: Inclined System at 5° to 20° tilt.',
        ],
        links: [{ to: '/tin-shed-solar-structure', label: 'Solar structure for tin shed and metal roofs' }, { to: '/solar-mounting-structure', label: 'Solar mounting structure types for Indian roofs' }],
      },
      {
        h2: 'What comes with an aluminium structure',
        p: [
          'An aluminium solar structure is supplied as a kit matched to the module layout, not as loose rail. For a typical tin-shed project the bill of quantities lists rail lengths for every row, mid clamps for each joint between two panels, end clamps for both ends of every row, SS 304 bolts with rail nuts, EPDM tape or pads for each roof fixing, and the rivets or self-drilling screws that fix the rail down.',
          'Because clamps slide in the rail slot, small differences between the drawing and the real roof are absorbed on site without cutting or welding. Rails can be cut with an ordinary mitre saw, and off-cuts are reused on short rows.',
        ],
        links: [{ to: '/products/accessories', label: 'Solar mounting accessories: clamps, rail nuts, SS bolts, EPDM' }],
      },
      {
        h2: 'Where aluminium rail is not the right choice',
        p: [
          'Rail systems rely on the roof sheet or its purlins for support, so they suit sheet roofs. A concrete (RCC) roof usually needs an elevated frame with legs and ballast or anchors, and a ground-mounted plant needs piled or concrete-footed frames with long spans; galvanised steel is the common material for both. Aluminium is also the wrong answer for a roof sheet that is already corroded or cracked: replace the sheet first, then mount the structure.',
          'On every other sheet roof (trapezoidal metal, standing seam and asbestos cement on sound purlins) an aluminium structure is normally the lightest, fastest and longest-lasting option.',
        ],
      },
      {
        h2: 'Care and service life',
        p: [
          'An aluminium structure needs very little attention. Check bolt tightness after the first monsoon and once a year after that, keep debris from building up against the rails, and wash the array with clean water. There is no coating to repaint and nothing to re-galvanise. With SS 304 fasteners and EPDM at every fixing, the structure is built to stay in service for the full life of the modules.',
        ],
      },
      {
        h2: 'Manufacturer in Sirsa, Haryana',
        p: [
          'Sunmount Solutions Private Limited designs and manufactures these structures at its works on Bajekan Road, Sirsa, Haryana. The company is ISO 9001 certified and MSME registered. Structures are supplied to EPC contractors, installers and distributors across India and to projects abroad.',
        ],
        links: [{ to: '/about', label: 'About the SunMount factory' }, { to: '/products/accessories', label: 'Clamps, rail nuts, SS bolts and EPDM' }],
      },
    ],
    faq: [
      { q: 'Which aluminium grade is used for solar mounting structures?', a: 'SunMount rails and clamps are extruded from aluminium 6063-T6, an aluminium-magnesium-silicon alloy in the fully heat-treated T6 temper. Fasteners are SS 304 stainless steel and seals are EPDM rubber.' },
      { q: 'What is the price of an aluminium solar structure per watt?', a: 'Indicative SunMount rates: Mini Rail {mini} per Wp, Mono Rail {mono} per Wp, Standing Seam {seam} per Wp and Long Rail {long} per Wp. The final rate depends on roof type, layout, wind zone, finish and quantity.' },
      { q: 'Is aluminium better than GI for a tin shed roof?', a: 'For tin shed, standing seam and asbestos roofs, usually yes. Aluminium adds about one third of the weight of steel, does not rust and needs fewer roof penetrations. GI suits RCC roofs with elevated frames and ground-mounted plants, where weight matters less.' },
      { q: 'What wind speed can an aluminium solar structure withstand?', a: 'SunMount Mono Rail, Mini Rail, Long Rail and Standing Seam systems are rated for design wind speeds up to 200 km/h. The Inclined System is rated up to 170 km/h. Fixing spacing is set for each site.' },
      { q: 'Do aluminium rails fit all solar panels?', a: 'Yes. The mid clamps and end clamps fit module frames of 30 mm, 35 mm and 40 mm thickness from any PV module brand, and slide along the rail slot to suit any module width.' },
      { q: 'Anodized or non-anodized aluminium: which should I choose?', a: 'Both are available. Anodising thickens the natural oxide layer and is the usual choice for coastal and industrial atmospheres. Non-anodized rails cost less and suit normal inland sites.' },
      { q: 'Does an aluminium structure need drilling into the roof?', a: 'Mono Rail and Mini Rail fix to the sheet crest with rivets and EPDM tape, and Long Rail fixes to the purlins with self-drilling screws, often through existing screw holes. On standing seam roofs the clamps grip the seam, so nothing is drilled.' },
      { q: 'Where is SunMount aluminium structure manufactured?', a: 'At Sunmount Solutions Private Limited, Bajekan Road, Near Prudence School, Surya koti, Sirsa, Haryana 125055, India. Material is dispatched across India and exported.' },
    ],
  },

  /* ── B. Tin shed solar structure ────────────────────────────── */
  {
    path: '/tin-shed-solar-structure',
    label: 'TIN SHED · METAL ROOF · NO-DRILL OPTIONS',
    intro: 'A solar structure for a tin shed is a low-profile aluminium rail or clamp system that fixes solar panels to a metal roof sheet or to the purlins under it. Tin sheds (trapezoidal metal sheets) cover most factories, warehouses and godowns in India and are among the best roofs for solar. This page shows which SunMount structure suits each kind of sheet, how each one is fixed, what it costs per watt, and the checks to make before you order.',
    sections: [
      {
        h2: 'Which structure for which metal roof',
        table: {
          head: ['Roof sheet', 'Suggested structure', 'How it fixes', 'Roof drilling'],
          rows: [
            ['Trapezoidal tin sheet, portrait panels', 'Mono Rail (65, 70 or 100 mm)', 'Rivets and EPDM tape on the sheet crest', 'Small rivet holes on the crest only'],
            ['Trapezoidal tin sheet, landscape panels', 'Mini Rail (70 or 100 mm)', 'Rivets and EPDM tape on the sheet crest', 'Small rivet holes on the crest only'],
            ['Narrow bays, canopies, retrofits', 'Short Rail', 'Rivets and EPDM tape on the sheet crest', 'Small rivet holes on the crest only'],
            ['Industrial shed, high wind zone', 'Long Rail (Light, Pro or Ultra)', 'Self-drilling screws into the purlins', 'Often reuses existing screw holes'],
            ['Standing seam (clip-lock) sheet', 'Standing Seam clamps', 'Grub screws grip the raised seam', 'None'],
            ['Asbestos cement sheet', 'Long Rail or Inclined System', 'Purlin-mounted; J-bolts on asbestos', 'Reuses existing J-bolt holes'],
            ['Low-pitch roof facing the wrong way', 'Inclined System (5°–20°)', 'L-channels on the crest or purlin', 'Self-drilling screws or J-bolts'],
          ],
        },
        systems: ['mono-rail', 'mini-rail', 'long-rail', 'standing-seam'],
      },
      {
        h2: 'Step 1: portrait or landscape panels',
        p: [
          'Portrait orientation (the long side of the panel running up the roof) usually fits more modules on a given roof area. Landscape orientation suits smaller or irregular roofs and low-profile layouts.',
          'Mono Rail is designed for portrait layouts on trapezoidal roofs. Mini Rail and Long Rail are designed for landscape layouts.',
        ],
      },
      {
        h2: 'Step 2: fix to the sheet crest or to the purlin',
        p: [
          'Crest-mounted rails (Mono Rail, Mini Rail) sit on the raised crests of the roof sheet and are fixed with rivets and EPDM tape. Mono Rail can also be bonded with structural adhesive where no penetration is wanted. They are fast to install and spread the load along the sheet.',
          'Purlin-mounted rails (Long Rail) span across the roof and fix through to the purlins with self-drilling screws, often reusing the sheet\'s existing screw holes. They need fewer roof punctures and suit high wind-load zones, industrial buildings and asbestos cement roofs, where the sheet itself should not carry the load.',
        ],
      },
      {
        h2: 'Step 3: how much clearance',
        p: ['Clearance between the panel and the roof lets air flow under the modules, which keeps them cooler and helps output in Indian summers. A lower profile reduces wind forces on the structure.'],
        list: [
          '100 mm clearance: maximum ventilation, the common choice for commercial roofs (MonoRail 100 mm, MiniRail 100 mm).',
          '70 mm clearance: lower profile for high wind-load or coastal sites (MonoRail 70 mm, MiniRail 70 mm).',
          '65 mm clearance: the most compact Mono Rail option where height is limited.',
        ],
      },
      {
        h2: 'No-drill options for metal roofs',
        p: [
          'On a standing seam roof, SunMount clamps slide over the raised seam and are tightened with grub screws. Nothing passes through the sheet, so there are no holes to seal and the roof manufacturer\'s warranty is not disturbed. Clamps are made for 55 mm, 70 mm (Type 1 and Type 2) and 100 mm seams.',
          'On a trapezoidal tin sheet, Mono Rail can be fixed with structural adhesive instead of rivets where the owner does not want any penetration. Long Rail on existing screw lines adds no new holes either: it reuses the holes that already fix the sheet to the purlin.',
        ],
        links: [{ to: '/products/standing-seam', label: 'standing seam solar clamp' }, { to: '/blog/standing-seam-solar-mounting-without-drilling', label: 'Solar on standing seam roofs without drilling' }],
      },
      {
        h2: 'Installation steps on a trapezoidal tin shed',
        list: [
          'Survey: note the sheet profile (crest width and pitch), purlin spacing and roof condition; replace corroded sheets first.',
          'Mark out: snap lines for each rail row from the module layout, keeping clear of roof edges as the design requires.',
          'Seal: apply EPDM tape to the rail base, or EPDM pads at each fixing point.',
          'Fix: rivet crest-mounted rails to the sheet crest (4.8 mm aluminium rivets), or drive self-drilling screws through to the purlin for Long Rail.',
          'Mount: place the modules and slide mid clamps between panels and end clamps at row ends; tighten the SS 304 bolts to the specified torque.',
          'Finish: fit rail end caps, earth the array, and lay an FRP walkway so panels can be cleaned without stepping on them.',
        ],
        links: [{ to: '/products/accessories', label: 'Mid clamps, end clamps, rivets, SDS screws and EPDM' }, { to: '/products/frp-walkway', label: 'FRP walkway for solar rooftops' }],
      },
      {
        h2: 'Tin shed solar structure price per watt',
        p: ['Indicative rates per watt-peak (Wp) of system size:'],
        prices: true,
        links: [{ to: '/solar-structure-price', label: 'Solar structure price per watt in India' }],
      },
      {
        h2: 'Before you order',
        list: [
          'Confirm the sheet profile (crest width and pitch) and the purlin spacing.',
          'Check the roof\'s age and condition, and replace corroded sheets before installing.',
          'Get the site\'s design wind speed and ask for the structure\'s rating in writing.',
          'Decide panel orientation and the clearance you need.',
          'Plan a maintenance walkway so panels can be cleaned without stepping on them.',
        ],
        links: [{ to: '/aluminium-solar-structure', label: 'Aluminium solar structure: alloy, sizes and prices' }, { to: '/blog/solar-mounting-structure-for-metal-roof', label: 'Guide: choosing a structure for a metal roof' }],
      },
    ],
    faq: [
      { q: 'Which solar structure is best for a tin shed?', a: 'For a trapezoidal tin shed, Mono Rail suits portrait panels and Mini Rail suits landscape panels; both fix to the sheet crest. For industrial sheds in high wind zones, purlin-mounted Long Rail is the stronger choice.' },
      { q: 'Can solar panels be installed on a tin shed without drilling?', a: 'On standing seam sheets, yes: the clamps grip the seam and nothing is drilled. On trapezoidal sheets, Mono Rail can be bonded with structural adhesive, and Long Rail can reuse the existing screw holes so no new holes are made.' },
      { q: 'What is the price of a solar structure for a tin shed?', a: 'Indicative SunMount rates are {mini} per Wp for Mini Rail, {mono} per Wp for Mono Rail and {long} per Wp for Long Rail. The final rate depends on layout, wind zone, finish and quantity.' },
      { q: 'Will the roof leak after installing solar on a metal sheet?', a: 'Not when fixings are sealed correctly. Crest-mounted rails are fixed on the raised crest, above the water line, through EPDM tape. Purlin-mounted rails use self-drilling screws with EPDM seals, usually in existing screw positions.' },
      { q: 'How much load does an aluminium structure add to a tin shed?', a: 'Very little compared with steel: aluminium weighs about one third as much as steel for the same volume, and rail systems spread the load along the sheet crests or into the purlins instead of concentrating it on a few legs.' },
      { q: 'Does the structure suit asbestos cement sheets?', a: 'Yes, with purlin-mounted systems. Long Rail and the Inclined System fix through to the purlins and reuse the existing J-bolt holes, so the brittle asbestos sheet does not carry the load.' },
    ],
  },

  /* ── C. Solar structure price ───────────────────────────────── */
  {
    path: '/solar-structure-price',
    label: 'PRICE PER WATT · INDIA 2026',
    intro: 'Solar structure price per watt in India ranges from about {min} to {max} per Wp for aluminium rail systems on metal roofs in 2026, depending on the rail type. SunMount publishes its indicative rates for Mono Rail, Mini Rail, Long Rail and Standing Seam structures below, and explains what moves the price up or down so you can budget a project before asking for a quotation.',
    sections: [
      {
        h2: 'Solar structure price list (per Wp)',
        prices: true,
        showUpdated: true,
      },
      {
        h2: 'How to read a per-watt price',
        p: [
          'Structure is priced per watt-peak (Wp) of the solar array it carries, so the cost scales with the plant. Multiply the rate by the system size in watts: a 100 kWp rooftop is 100,000 Wp.',
          'Per-watt pricing assumes current high-wattage modules. The same roof area covered with lower-wattage panels needs the same rail length for fewer watts, so the rate per Wp works out higher.',
        ],
        table: {
          head: ['System size', 'At ₹0.50/Wp', 'At ₹0.75/Wp', 'At ₹1.00/Wp', 'At ₹1.50/Wp'],
          rows: [
            ['10 kWp', '₹5,000', '₹7,500', '₹10,000', '₹15,000'],
            ['50 kWp', '₹25,000', '₹37,500', '₹50,000', '₹75,000'],
            ['100 kWp', '₹50,000', '₹75,000', '₹1,00,000', '₹1,50,000'],
            ['500 kWp', '₹2,50,000', '₹3,75,000', '₹5,00,000', '₹7,50,000'],
            ['1 MWp', '₹5,00,000', '₹7,50,000', '₹10,00,000', '₹15,00,000'],
          ],
        },
      },
      {
        h2: 'What changes the price',
        list: [
          'Roof type: crest-mounted rails on a tin shed use the least material; purlin-mounted Long Rail uses a longer, heavier section; standing seam needs one clamp per fixing point.',
          'Clearance and rail height: 100 mm rails carry more aluminium than 65 or 70 mm rails.',
          'Wind zone: higher design wind speeds need closer fixing spacing and sometimes a heavier (Pro or Ultra) profile.',
          'Panel layout: portrait or landscape, module wattage and row lengths decide how many metres of rail and how many clamps each kilowatt needs.',
          'Finish: rails are supplied anodized or non-anodized, at different rates.',
          'Quantity: larger orders bring the rate per watt down.',
          'Aluminium price: rates follow the aluminium market, so quotations carry a validity date.',
        ],
      },
      {
        h2: 'GST, freight and what the rate covers',
        p: [
          'The rates above are indicative structure prices. Taxes (GST) and freight to your site are shown separately on the quotation, which also lists exactly what is included: rails, mid and end clamps, fasteners and EPDM for your layout.',
          'Because every roof differs, treat the table as a budgeting figure. Send the roof type, sheet profile, module make and wattage, system size in kW and the site location, and the team returns a quotation with a bill of quantities.',
        ],
      },
      {
        h2: 'Aluminium vs GI structure price',
        p: [
          'GI structure is usually quoted per kilogram or per kilowatt, and often looks cheaper on paper for RCC roofs and ground-mounted plants. On metal roofs the comparison changes: an aluminium rail system uses far less material, needs no fabrication, installs faster and does not need repainting or re-galvanising over its life.',
        ],
        links: [{ to: '/aluminium-solar-structure', label: 'Aluminium solar structure: alloy, sizes and comparison with GI' }, { to: '/tin-shed-solar-structure', label: 'Solar structure for tin shed and metal roofs' }],
      },
    ],
    faq: [
      { q: 'What is the solar structure price per watt in India?', a: 'For aluminium rail structures on metal roofs, indicative SunMount rates in 2026 are {mini} per Wp for Mini Rail, {mono} per Wp for Mono Rail, {seam} per Wp for Standing Seam and {long} per Wp for Long Rail.' },
      { q: 'What is the price of a mono rail solar structure?', a: 'MonoRail 70 mm and 65 mm are listed at {mono70} per Wp and MonoRail 100 mm at {mono100} per Wp. MonoRail 100 mm Pro is priced on request.' },
      { q: 'How much does the structure cost for a 10 kW system?', a: 'At ₹0.50 to ₹1.00 per Wp, the structure for a 10 kWp (10,000 Wp) rooftop on a metal roof costs roughly ₹5,000 to ₹10,000 before taxes and freight, depending on the rail type.' },
      { q: 'Is GST included in the structure price?', a: 'No. The listed rates are indicative structure prices; GST and freight are shown separately on the quotation.' },
      { q: 'Why does the price per watt vary between projects?', a: 'Roof type, rail height, wind zone, panel layout and wattage, finish and order quantity all change how much aluminium each kilowatt needs. Rates also follow the aluminium market.' },
      { q: 'How do I get today\'s price?', a: 'Send your roof type, system size in kW and site location on WhatsApp to +91 78379 99222, call +91 85319 99222 or use the contact form. The team replies within 24 hours with a quotation.' },
    ],
  },

  /* ── D. Solar mounting structure (broad guide) ──────────────── */
  {
    path: '/solar-mounting-structure',
    label: 'BUYER GUIDE · ALL ROOF TYPES',
    intro: 'A solar mounting structure is the frame that fixes solar panels to a roof or to the ground and holds them at the right position for 25 years or more. It is also called a solar structure, solar panel structure or module mounting structure (MMS). The right type depends on the roof under it. This guide covers the structure types used on Indian roofs (tin shed, standing seam, asbestos, RCC, ground and carport), which SunMount product fits each, and what to check before buying.',
    sections: [
      {
        h2: 'What a solar mounting structure does',
        list: [
          'Carries the weight of the modules and transfers it safely into the roof or foundation.',
          'Resists wind uplift, the load that decides whether a rooftop system survives a storm.',
          'Keeps a ventilation gap under the panels so they run cooler.',
          'Keeps the roof watertight at every fixing point.',
          'Lasts as long as the panels, without rusting or loosening.',
        ],
      },
      {
        h2: 'Types of solar mounting structure by roof',
        table: {
          head: ['Roof or site', 'Structure type', 'Usual material', 'SunMount product'],
          rows: [
            ['Tin shed (trapezoidal metal sheet)', 'Low-profile rail on the sheet crest', 'Aluminium', 'Mono Rail, Mini Rail, Short Rail'],
            ['Industrial shed, high wind zone', 'Purlin-mounted rail', 'Aluminium', 'Long Rail (Light, Pro, Ultra)'],
            ['Standing seam (clip-lock) roof', 'Seam clamp, no drilling', 'Aluminium', 'Standing Seam clamps'],
            ['Asbestos cement sheet', 'Purlin-mounted rail on J-bolts', 'Aluminium', 'Long Rail, Inclined System'],
            ['Flat or low-pitch sheet roof', 'Tilted frame, 5°–20°', 'Aluminium', 'Inclined System'],
            ['RCC (concrete) roof', 'Elevated or ballasted frame', 'GI steel or aluminium', 'On enquiry'],
            ['Ground mount', 'Piled or concrete-footed frame', 'GI steel', 'On enquiry'],
            ['Carport or canopy', 'Rail on the canopy sheet', 'Steel frame with aluminium rail', 'Short Rail, Mini Rail on the roof sheet'],
          ],
        },
        p: ['SunMount specialises in aluminium structures for sheet roofs: metal, standing seam and asbestos. For RCC roofs and ground-mounted plants, galvanised steel frames are the usual choice.'],
      },
      {
        h2: 'Rooftop solar structure for tin shed and metal roofs',
        p: [
          'Trapezoidal metal sheets cover most factories and warehouses in India. A rail system sits low on the sheet, adds little weight and installs quickly. Mono Rail carries portrait panels, Mini Rail carries landscape panels, and Long Rail fixes to the purlins where wind loads are high.',
        ],
        systems: ['mono-rail', 'mini-rail', 'long-rail'],
        links: [{ to: '/tin-shed-solar-structure', label: 'solar structure for tin shed' }, { to: '/products/mini-rail', label: 'mini rail solar structure' }],
      },
      {
        h2: 'Standing seam, asbestos and low-pitch roofs',
        p: [
          'Standing seam roofs should never be drilled: clamps grip the raised seam with grub screws instead. Asbestos cement sheets are brittle, so the structure fixes through to the purlins using the existing J-bolt holes. Roofs that face north, east or west, or are nearly flat, can use the Inclined System to tilt panels 5° to 20° towards the south.',
        ],
        systems: ['standing-seam', 'inclined', 'frp-walkway'],
      },
      {
        h2: 'Aluminium or GI',
        p: [
          'Aluminium weighs about one third as much as steel and does not rust, which makes it the usual choice on sheet roofs that were never designed for extra load. GI steel suits RCC roofs with elevated frames and ground-mounted plants, where weight matters less and long spans are needed.',
        ],
        links: [{ to: '/aluminium-solar-structure', label: 'Aluminium solar structure: alloy, rail sizes and prices' }, { to: '/blog/aluminium-vs-gi-solar-mounting-structures', label: 'Aluminium vs GI solar mounting structures' }],
      },
      {
        h2: 'SunMount systems compared',
        table: {
          head: ['System', 'Orientation', 'Fixing', 'Roof drilling', 'Wind rating'],
          rows: [
            ['Mono Rail', 'Portrait', 'Sheet crest, rivet + EPDM tape or adhesive', 'Rivet holes on the crest, or none with adhesive', '200 km/h'],
            ['Mini Rail', 'Landscape', 'Sheet crest, rivet + EPDM tape', 'Rivet holes on the crest', '200 km/h'],
            ['Long Rail', 'Landscape', 'Purlin, self-drilling screws', 'Often existing screw holes', '200 km/h'],
            ['Standing Seam', 'Landscape', 'Clamp on the seam, grub screws', 'None', '200 km/h'],
            ['Inclined System', 'Portrait, south-facing', 'Self-drilling screws or J-bolts', 'Yes, sealed', '170 km/h'],
          ],
        },
      },
      {
        h2: 'What a solar mounting structure costs',
        p: ['Aluminium structure for metal roofs is priced per watt-peak of system size:'],
        prices: true,
        links: [{ to: '/solar-structure-price', label: 'Solar structure price per watt in India (2026)' }],
      },
      {
        h2: 'What to check before buying',
        list: [
          'Material grade in writing: aluminium 6063-T6 for rails, SS 304 for fasteners.',
          'Design wind speed the structure is rated for, and the fixing spacing for your site.',
          'How each fixing is sealed (EPDM) and how many roof penetrations there are.',
          'Compatibility with your module frame thickness (30, 35 or 40 mm).',
          'Certifications: ISO 9001 quality system and independent product certification.',
          'A walkway for cleaning and maintenance, so nobody steps on the panels.',
        ],
        links: [{ to: '/blog/solar-mounting-wind-load-india', label: 'Wind load and solar mounting structures in India' }, { to: '/products/accessories', label: 'Solar mounting accessories' }, { to: '/about', label: 'About the manufacturer' }],
      },
    ],
    faq: [
      { q: 'What is a solar mounting structure?', a: 'It is the frame that fixes solar panels to a roof or the ground. It carries the panel weight, resists wind uplift, keeps a ventilation gap under the modules and keeps the roof watertight at the fixing points.' },
      { q: 'Which solar mounting structure is best for a tin shed roof?', a: 'An aluminium rail system: Mono Rail for portrait panels, Mini Rail for landscape panels, or purlin-mounted Long Rail for industrial sheds and high wind zones.' },
      { q: 'Which material is best for a solar panel structure?', a: 'On metal, standing seam and asbestos roofs, aluminium 6063-T6 is usually best: light, rust-free and quick to install. On RCC roofs and ground-mounted plants, galvanised steel frames are common.' },
      { q: 'How long does a solar mounting structure last?', a: 'It should last as long as the panels, which carry 25-year warranties. Aluminium does not rust, and SS 304 fasteners with EPDM seals keep fixings tight and watertight over that period.' },
      { q: 'How much does a solar mounting structure cost?', a: 'Aluminium rail structures for metal roofs cost roughly {min} to {max} per Wp of system size depending on the rail type, before taxes and freight.' },
      { q: 'Does SunMount make structures for RCC roofs or ground mount?', a: 'The SunMount catalogue covers sheet roofs: Mono Rail, Mini Rail, Long Rail, Standing Seam clamps, the Inclined System and FRP walkways. For an RCC roof or ground-mount requirement, contact the team with the project details.' },
    ],
  },
  /* ── E. Export ───────────────────────────────────────────────── */
  {
    path: '/export',
    label: 'MANUFACTURER AND EXPORTER · SIRSA, INDIA',
    intro: 'SunMount is an aluminium solar mounting structure manufacturer and exporter in Sirsa, Haryana, India. Sunmount Solutions Private Limited makes Mono Rail, Mini Rail, Long Rail, Standing Seam, Inclined and FRP walkway systems in its own factory, with a capacity of 100 MWp of structures a month, and ships them in 20 ft containers. Export enquiries are welcome from Bangladesh, Sri Lanka, the UAE and Middle East, and Thailand.',
    sections: [
      {
        h2: 'Export terms at a glance',
        table: {
          head: ['Item', 'Detail'],
          rows: [
            ['Manufacturer', 'Sunmount Solutions Private Limited, Bajekan Road, Sirsa, Haryana 125055, India'],
            ['Factory capacity', '100 MWp of structures a month'],
            ['Minimum order', '1 MWp'],
            ['Lead time', '3-4 weeks from order confirmation'],
            ['Price basis', 'Ex-warehouse Sirsa; indicative export prices in your currency (choose your country at the top of the page), final quotation per order'],
            ['Packing', 'About 1.5 MWp of Long Rail, or about 4 MWp of Mono Rail / Mini Rail, per 20 ft container'],
            ['Target markets', 'Bangladesh, Sri Lanka, UAE / Middle East, Thailand'],
            ['Quality system', 'ISO 9001:2015 (certificate KSRQS2505469220) and ISO 45001:2018 (certificate 305025052063HS)'],
          ],
        },
        links: [{ to: '/about', label: 'About the SunMount factory and certificates' }],
      },
      {
        h2: 'Products we export',
        p: ['Every system is extruded aluminium 6063-T6 with SS 304 fasteners and EPDM seals, rated for design wind speeds up to 200 km/h (Inclined System 170 km/h). Full specifications are on each product page.'],
        table: {
          head: ['System', 'Roof and panel layout', 'Fixing', 'Wind rating'],
          rows: [
            ['Mono Rail', 'Trapezoidal metal sheet, portrait', 'Sheet crest, rivet + EPDM tape or adhesive', '200 km/h'],
            ['Mini Rail', 'Trapezoidal metal sheet, landscape', 'Sheet crest, rivet + EPDM tape', '200 km/h'],
            ['Long Rail', 'Industrial and asbestos roofs, landscape', 'Purlin, self-drilling screws', '200 km/h'],
            ['Standing Seam', 'Standing seam metal roofs', 'Clamp on the seam, grub screws; no roof drilling', '200 km/h'],
            ['Inclined System', 'Tilted array, portrait, south-facing', 'Self-drilling screws or J-bolts', '170 km/h'],
            ['FRP Walkway', 'Maintenance walkway between panel rows', 'See the product page', 'n/a'],
          ],
        },
        systems: ['mono-rail', 'mini-rail', 'long-rail', 'standing-seam'],
        links: [{ to: '/products', label: 'All SunMount solar mounting systems' }, { to: '/products/accessories', label: 'Clamps, rail nuts, SS bolts and EPDM' }],
      },
      {
        h2: 'Price, lead time and packing',
        p: [
          'Export prices are ex-warehouse Sirsa. Use the country selector at the top of the page to see the indicative price per kWp in your currency, converted at the current exchange rate. The final rate depends on the system, finish, quantity and wind zone, so send the system, the quantity in MWp and the destination port, and the sales team replies with a quotation.',
          'The minimum order is 1 MWp. Production and dispatch take 3-4 weeks from order confirmation. A 20 ft container carries about 1.5 MWp of Long Rail or about 4 MWp of Mono Rail or Mini Rail.',
        ],
        prices: true,
        links: [{ to: '/solar-structure-price', label: 'Indian price per watt for reference' }],
      },
      {
        h2: 'Documents and quality',
        p: ['The factory holds ISO 9001:2015 quality management and ISO 45001:2018 occupational health and safety certificates, and supplies product datasheets with every enquiry. Commercial invoice, packing list and export paperwork are prepared for each shipment; ask the sales team if your port or buyer needs additional documents.'],
      },
      {
        h2: 'Target markets',
        p: ['SunMount is talking to buyers in Bangladesh, Sri Lanka, the UAE and wider Middle East, and Thailand. Sheet-roof factories, warehouses and commercial buildings in these markets use the same trapezoidal and standing seam roofs the range was designed for. The company supplies solar projects all over India today, and export enquiries are welcome.'],
      },
      {
        h2: 'Send an export enquiry',
        p: ['Use the enquiry form or WhatsApp with the system you need, the quantity in MWp, the destination port and your target date. The sales team is available Monday to Saturday, 9:00 am to 6:00 pm India time.'],
        links: [{ to: '/contact', label: 'Export enquiry form' }, { to: '/tin-shed-solar-structure', label: 'Solar structure for tin shed and metal roofs' }, { to: '/aluminium-solar-structure', label: 'Aluminium solar structure: alloy, sizes and prices' }],
      },
    ],
    faq: [
      { q: 'What is the minimum export order?', a: 'The minimum order is 1 MWp of structures.' },
      { q: 'What is the lead time for export orders?', a: 'Production and dispatch take 3-4 weeks from order confirmation.' },
      { q: 'How are export prices quoted?', a: 'Prices are ex-warehouse Sirsa, India. Choose your country with the selector at the top of the page to see indicative prices per kWp in your currency; the final quotation depends on the system, finish, quantity and wind zone.' },
      { q: 'How much fits in one container?', a: 'About 1.5 MWp of Long Rail, or about 4 MWp of Mono Rail or Mini Rail, fits in a 20 ft container.' },
      { q: 'Which countries does SunMount export to?', a: 'Export enquiries are welcome from Bangladesh, Sri Lanka, the UAE and Middle East, and Thailand. SunMount supplies solar projects all over India.' },
      { q: 'What is the factory capacity?', a: 'The factory in Sirsa, Haryana makes 100 MWp of mounting structures a month.' },
      { q: 'Which certificates does SunMount hold?', a: 'ISO 9001:2015 quality management (certificate KSRQS2505469220) and ISO 45001:2018 occupational health and safety (certificate 305025052063HS).' },
    ],
  },
]

export const LANDINGS = LANDING_INDEX.map(meta => fillDeep({ ...meta, ...BODIES.find(b => b.path === meta.path) }))

export const landingByPath = p => LANDINGS.find(l => l.path === p)
