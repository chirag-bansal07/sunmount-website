// Extra search-facing content per product page, kept apart from the catalogue
// data in products.js: `sections` render between the variants and the FAQ on
// /products/<slug> (and in the Markdown twin); `faq` items are appended to the
// generated product FAQ. Keep to published SunMount specifications.
//
// Section shape: { h2, p?: [paragraphs], list?: [items], table?: { head, rows } }
export const PRODUCT_EXTRAS = {
  'mono-rail': {
    sections: [
      {
        h2: 'What is a mono rail solar structure?',
        p: [
          'A mono rail solar structure is a short aluminium rail that sits on the crest of a trapezoidal tin-shed sheet and carries solar panels in portrait orientation. It is also written as one word, monorail, and both names mean the same product. Each mono rail structure is fixed to the sheet crest with rivets through EPDM tape, so the load is spread along the sheet and the fixing stays above the water line.',
          'Because a solar mono rail needs no long continuous rail and no fabricated frame, it is among the lightest and fastest ways to mount panels on a metal roof. SunMount makes it in aluminium 6063-T6 in four versions: 65 mm, 70 mm and 100 mm roof clearance, and a heavy-duty 100 mm Pro.',
        ],
      },
      {
        h2: 'Which mono rail size to choose',
        table: {
          head: ['Variant', 'Roof clearance', 'Choose it when'],
          rows: [
            ['MonoRail 100 mm', '100 mm', 'You want maximum airflow under the panels; the usual choice for commercial roofs'],
            ['MonoRail 70 mm', '70 mm', 'The site is in a high-wind or coastal zone and a lower profile is preferred'],
            ['MonoRail 65 mm', '65 mm', 'Height is restricted or wind exposure is severe'],
            ['MonoRail 100 mm Pro', '100 mm', 'Modules are heavy (bifacial) or wider fixing spacing is needed'],
          ],
        },
      },
    ],
    faq: [
      { q: 'Is a monorail solar structure the same as a mono rail?', a: 'Yes. Monorail and mono rail are two spellings of the same aluminium rail for portrait solar panels on trapezoidal tin-shed roofs.' },
      { q: 'How is a mono rail fixed to a tin shed roof?', a: 'The rail base sits on the raised crest of the sheet over EPDM tape and is fixed with aluminium rivets. Structural adhesive can be used instead where no roof penetration is wanted.' },
    ],
  },
  'mini-rail': {
    sections: [
      {
        h2: 'Mini rail solar mounting structure: where it fits',
        p: [
          'A mini rail solar structure is a compact aluminium rail, 68 mm in profile height, that fixes to the crest of a trapezoidal metal sheet and carries panels in landscape orientation. It uses the least aluminium per kilowatt of any SunMount rail, which makes the mini rail solar mounting structure the most economical choice for homes, shops and light commercial tin sheds.',
          'The range also includes the Short Rail, a short rail solar structure cut to suit narrow bays, canopies, carports and retrofits where a full-length rail will not fit. It keeps the same slot, so every SunMount clamp fits it.',
        ],
      },
    ],
    faq: [
      { q: 'What is a short rail solar structure?', a: 'Short Rail is the compact member of the Mini Rail range: a short aluminium 6063-T6 rail for narrow bays, canopies, carports and retrofits. It accepts the same mid clamps and end clamps as the other SunMount rails.' },
    ],
  },
  'long-rail': {
    sections: [
      {
        h2: 'Long rail sizes',
        p: ['A long rail solar structure runs across the roof and fixes through to the purlins, so the rail (not the sheet) carries the load. Three aluminium 6063-T6 sections cover light to extreme duty:'],
        table: {
          head: ['Variant', 'Section', 'Duty', 'Fixing', 'Roof types'],
          rows: [
            ['Long Rail Light', '30 mm profile height (Lite grade)', 'Standard loads, most economical', 'Self-drilling screws into purlins', 'Metal sheet · Asbestos cement'],
            ['Long Rail Pro', 'Pro grade, maximum wall thickness', 'Large landscape arrays, highest load rating', 'Self-drilling screws into purlins', 'Metal sheet · Asbestos cement'],
            ['Long Rail Ultra', '50 mm profile height', 'Large-span sheds, extreme wind', 'Self-drilling screws / existing J-bolt holes', 'Metal sheet · Asbestos cement'],
          ],
        },
      },
      {
        h2: 'Span and fixing spacing',
        p: [
          'A long rail spans from purlin to purlin, so the rail size is chosen from the purlin spacing of the shed and the design wind speed of the site. Heavier sections (Pro and Ultra) allow wider purlin spacing; closer fixings are used at roof edges and corners, where wind uplift is highest. Send the purlin spacing and the site location with your enquiry and the team confirms the rail and the fixing spacing with the quotation.',
        ],
      },
    ],
    faq: [
      { q: 'What span can a long rail solar structure cover?', a: 'The rail spans between the roof purlins. The allowable span depends on the rail section (Light, Pro or Ultra) and the design wind speed of the site, so it is confirmed for each project from the purlin spacing.' },
    ],
  },
  'frp-walkway': {
    sections: [
      {
        h2: 'FRP walkway sizes',
        table: {
          head: ['Specification', 'Value'],
          rows: [
            ['Panel size', '310 mm wide × 3660 mm long'],
            ['Panel height', '20 mm or 25 mm'],
            ['Mesh', '38 × 38 mm open mesh'],
            ['Top surface', 'Meniscus (anti-slip)'],
            ['Colour', 'Yellow, RAL 1004'],
            ['Resin', 'Isophthalic polyester, UV-stabilised'],
          ],
        },
      },
      {
        h2: 'Installation',
        p: [
          'FRP walkway panels are laid end to end along the access route, usually beside each block of solar panels and up to the roof access point, and are fixed down with aluminium M-clamps. The open mesh lets rainwater drain through and spreads a person\'s weight over the roof sheet, so maintenance crews can clean and inspect panels without stepping on the modules or denting the sheet.',
        ],
      },
    ],
    faq: [
      { q: 'What is the price of FRP walkway per metre?', a: 'FRP walkway is quoted per running metre and the rate depends on panel height (20 mm or 25 mm) and quantity. Send the walkway length you need on WhatsApp to +91 78379 99222 for the current price.' },
      { q: 'What sizes does the FRP walkway come in?', a: 'Standard panels are 310 mm wide and 3660 mm long, in 20 mm or 25 mm height, with a 38 × 38 mm mesh and a yellow RAL 1004 finish.' },
      { q: 'How long does an FRP walkway last on a roof?', a: 'FRP does not rust or rot and needs no painting or galvanising. The isophthalic polyester resin is UV-stabilised to resist colour fade and surface degradation in permanent outdoor use.' },
      { q: 'Is the FRP walkway fire retardant?', a: 'Standard SunMount walkway panels use UV-stabilised isophthalic polyester resin in a non-fire-retardant (Non-FR) grade. If your site specification calls for a fire-retardant grade, mention it in your enquiry.' },
      { q: 'How is the FRP walkway fixed to the roof?', a: 'Panels are laid along the access route and held down with aluminium M-clamps.' },
    ],
  },
}
