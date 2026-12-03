// Parts shown on /products/accessories — one section per part. Specs are the
// published SunMount figures only; `pack` stays generic until Sunmount confirms
// box quantities. `image` is optional (parts without a photo render text-only).
const PACK = 'Supplied to the project bill of quantities; box quantity confirmed with the quotation'

export const ACCESSORY_PARTS = [
  {
    id: 'mid-clamp', name: 'Solar Panel Mid Clamp', image: '/accessories/mid-clamp.webp',
    desc: 'Holds two adjacent solar panels to the rail. The aluminium mid clamp sits between the module frames and is tightened into the rail slot with an SS 304 bolt and rail nut.',
    specs: [['Material', 'Aluminium 6063-T6'], ['Module frame thickness', '30 mm · 35 mm · 40 mm'], ['Fastener', 'SS 304 Allen bolt with rail nut'], ['Finish', 'Anodized / Non-anodized'], ['Fits', 'Mono Rail, Mini Rail, Long Rail, Standing Seam clamps']],
  },
  {
    id: 'end-clamp', name: 'Solar Panel End Clamp', patented: true, image: '/accessories/end-clamp.webp',
    desc: 'Secures the last panel of every row at the rail end. A patented SunMount design that fits 30, 35 and 40 mm module frames.',
    specs: [['Material', 'Aluminium 6063-T6'], ['Module frame thickness', '30 mm · 35 mm · 40 mm'], ['Fastener', 'SS 304 Allen bolt with rail nut'], ['Finish', 'Anodized / Non-anodized'], ['Fits', 'Mono Rail, Mini Rail, Long Rail, Standing Seam clamps']],
  },
  {
    id: 'l-clamp', name: 'L-Clamp 50 mm', image: '/accessories/l-clamp.webp',
    desc: 'Aluminium L-bracket that connects a rail to the roof fixing or to another member. Used with Long Rail and the Inclined System.',
    specs: [['Material', 'Aluminium 6063-T6'], ['Width', '50 mm'], ['Thickness', '5 mm'], ['Finish', 'Anodized / Non-anodized']],
  },
  {
    id: 'rail-nut', name: 'Rail Nut M8', image: '/accessories/rail-nut.webp',
    desc: 'Slides into the rail slot and takes the clamp bolt, so mid and end clamps can be positioned anywhere along the rail.',
    specs: [['Thread', 'M8'], ['Used with', 'Mid clamps and end clamps'], ['Fits', 'All SunMount rail slots']],
  },
  {
    id: 't-nut', name: 'T-Nut', image: '/accessories/t-nut.webp',
    desc: 'Aluminium T-nut that locks into the T-slot of the rail for clamp and bracket connections.',
    specs: [['Material', 'Aluminium 6063-T6'], ['Fits', 'All SunMount T-slot rails']],
  },
  {
    id: 't-bolt', name: 'T-Bolt', image: '/accessories/t-bolt.webp',
    desc: 'Stainless steel T-head bolt that drops into the rail T-slot and turns to lock, for fixing clamps and brackets from above.',
    specs: [['Material', 'SS 304'], ['Used with', 'Flange nut'], ['Fits', 'SunMount T-slot rails']],
  },
  {
    id: 'allen-bolt', name: 'SS 304 Allen Bolt (A2-70)', image: '/accessories/allen-bolt.webp',
    desc: 'Socket-head stainless steel bolt used on mid clamps and end clamps. Grade A2-70 stainless does not rust and avoids galvanic corrosion against aluminium.',
    specs: [['Material', 'SS 304'], ['Property class', 'A2-70'], ['Head', 'Allen (hex socket)'], ['Used with', 'Rail nut M8']],
  },
  {
    id: 'hex-bolt', name: 'SS 304 Hex Bolt (A2-70)', image: '/accessories/hex-bolt.webp',
    desc: 'Hex-head stainless steel bolt for structural connections such as L-clamps and inclined-system joints.',
    specs: [['Material', 'SS 304'], ['Property class', 'A2-70'], ['Head', 'Hexagon'], ['Used with', 'Flange nut and washer']],
  },
  {
    id: 'flange-nut', name: 'SS 304 Flange Nut', image: '/accessories/flange-nut.webp',
    desc: 'Stainless steel nut with an integrated serrated flange that spreads the load and resists loosening under vibration.',
    specs: [['Material', 'SS 304'], ['Used with', 'T-bolts and hex bolts']],
  },
  {
    id: 'washer', name: 'SS 304 Spring Washer', image: '/accessories/spring-washer.webp',
    desc: 'Spring washer that keeps bolted joints tight through thermal cycling and wind vibration.',
    specs: [['Material', 'SS 304'], ['Used with', 'Allen and hex bolts']],
  },
  {
    id: 'grub-screw', name: 'Grub Screw',
    desc: 'Headless set screw that clamps a standing seam clamp onto the roof seam, so the roof sheet is never drilled.',
    specs: [['Material', 'SS 304'], ['Used with', 'Standing Seam clamps (55 mm, 70 mm, 100 mm)']],
  },
  {
    id: 'sds-screw', name: 'Self-Drilling Screw (SDS)', image: '/accessories/sds-screw.webp',
    desc: 'Self-drilling screw that fixes purlin-mounted rails and L-channels through the roof sheet into the purlin in one operation.',
    specs: [['Coating', 'Xylan coated'], ['Used with', 'Long Rail, Inclined System'], ['Seal', 'EPDM washer / pad at the roof sheet']],
  },
  {
    id: 'epdm', name: 'EPDM Pad and Tape (3 mm / 5 mm)', image: '/accessories/epdm-tape.webp',
    desc: 'EPDM rubber between the rail base and the roof sheet seals every fixing point against water and separates the two metals.',
    specs: [['Material', '100% genuine EPDM'], ['Thickness', '3 mm · 5 mm'], ['Used with', 'Mono Rail, Mini Rail, Long Rail roof fixings']],
  },
  {
    id: 'rivet', name: 'Aluminium Rivet 4.8 mm', image: '/accessories/rivet.webp',
    desc: 'Blind rivet that fixes crest-mounted Mono Rail and Mini Rail bases to the roof sheet through the EPDM tape.',
    specs: [['Material', 'Aluminium'], ['Diameter', '4.8 mm'], ['Used with', 'Mono Rail, Mini Rail']],
  },
  {
    id: 'rail-stand', name: 'Rail Stand', image: '/accessories/rail-stand.webp',
    desc: 'Aluminium stand that supports the rail above the roof and sets the mounting height.',
    specs: [['Material', 'Aluminium 6063-T6'], ['Finish', 'Anodized / Non-anodized']],
  },
  {
    id: 'rail-cap', name: 'Rail End Cap', image: '/accessories/rail-cap.webp',
    desc: 'Closes the open end of the rail for a clean finish and keeps out dust and nesting insects.',
    specs: [['Material', 'Aluminium 6063-T6'], ['Fits', 'SunMount rail profiles']],
  },
  {
    id: 'strut-channel', name: 'Strut Channel',
    desc: 'Slotted channel section used as a secondary support member where a layout needs extra bracing or cable-tray support.',
    specs: [['Supply', 'Cut to length for the project']],
  },
  {
    id: 'walkway-m-clamp', name: 'Walkway M-Clamp',
    desc: 'Aluminium M-shaped clamp that holds FRP walkway panels in place on the roof.',
    specs: [['Material', 'Aluminium'], ['Used with', 'FRP Walkway, 20 mm and 25 mm panels']],
  },
].map(p => ({ ...p, pack: PACK }))
