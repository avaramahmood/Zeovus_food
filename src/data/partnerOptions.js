// Reuses TraitCards' exact "deal from the pile" deck (Home's "Quality you
// can verify") — same pile-then-deal reveal, cursor parallax, and hover-spin
// card, just 4 cards instead of 5. left/top/rot/stackRot/stackX/stackY/ox/oy
// follow the exact shape TraitCards expects.
export const PARTNERSHIP_TRAITS = [
  {
    label: 'Private Labelling',
    bg: 'var(--color-sage)',
    fg: 'var(--color-forest)',
    left: 23,
    top: 58,
    rot: -6,
    stackRot: 4,
    stackX: -12,
    stackY: 9,
    ox: 10,
    oy: 6,
    media: 'IMAGE: private label packaging line, macro',
    src: 'public/images/packagingsmall.png',
  },
  {
    label: 'Custom Formulation',
    bg: 'var(--color-terracotta)',
    fg: 'var(--color-cream)',
    left: 41,
    top: 42,
    rot: 5,
    stackRot: -6,
    stackX: 10,
    stackY: -11,
    ox: 12,
    oy: 8,
    media: 'IMAGE: R&D formulation trial, lab bench',
    src: 'public/images/customformulationsmall.png',
  },
  {
    label: 'New Category Development',
    bg: 'var(--color-amber)',
    fg: 'var(--color-forest)',
    left: 59,
    top: 58,
    rot: -4,
    stackRot: 3,
    stackX: -8,
    stackY: 7,
    ox: 9,
    oy: 7,
    media: 'IMAGE: new product prototypes, tasting table',
    src: 'public/images/newcategorysmall.png',
  },
  {
    label: 'Distribution Partnerships',
    bg: 'var(--color-forest)',
    fg: 'var(--color-cream)',
    left: 77,
    top: 42,
    rot: 7,
    stackRot: -5,
    stackX: 9,
    stackY: -9,
    ox: 13,
    oy: 9,
    media: 'IMAGE: export pallets, loading dock',
    src: 'public/images/distributionsmall.png',
  },
]

export const HOW_IT_WORKS = [
  { label: 'Tell us the brief', media: 'IMAGE: brief intake call, notes on the table', src: 'public/images/step1.png' },
  { label: 'We send a sample kit', media: 'IMAGE: sample kit unboxing, macro', src: 'public/images/step2.png' },
  { label: 'We formulate and refine together', media: 'IMAGE: formulation trial, tasting panel', src: 'public/images/step3.png' },
  { label: 'You trial at a flexible MOQ', media: 'IMAGE: small-batch trial run, pilot line', src: 'public/images/step4.png' },
  { label: 'We scale with you', media: 'IMAGE: full production line, high volume', src: 'public/images/step5.png' },
]

// Reuses ProcessGallery's exact scattered-mosaic mechanic (Manufacturing) —
// big image tiles that drift with the cursor and flip on hover to reveal
// info-card-style content (title + body, same shape as PARTNERSHIP_OPTIONS'
// cards above), just with 6 tiles instead of 10. `key` ties each item to its
// WHY_ZEOVUS_LAYOUT slot; `hook`/`body` are what ProcessGallery renders on
// the card back.
export const WHY_ZEOVUS = [
  {
    key: 'manufacture-what-we-innovate',
    src: 'public/images/manufacture.png',
    hook: 'We manufacture what we innovate.',
    body: 'R&D and production are the same department — what we formulate, we scale. No third-party gaps, no lost-in-translation moments.',
  },
  {
    key: 'nutrition-that-moves-the-needle',
    src: 'public/images/Nutrition.png',
    hook: 'Nutrition that actually moves the needle.',
    body: 'Not marginal improvements — category-redefining specs that give your brand a story worth telling on shelf.',
  },
  {
    key: 'clean-by-design',
    src: 'public/images/design.png',
    hook: 'Clean by design, not by exception.',
    body: 'No preservatives, no artificial flavours, no refined flour — built into the formulation from day one, not added as an afterthought.',
  },
  {
    key: 'global-trade-handled',
    src: 'public/images/global.png',
    hook: 'Global trade, handled.',
    body: 'BRCGS, Halal, Kosher, HACCP, batch-level traceability — the paperwork your buyers ask for is already done.',
  },
  {
    key: 'start-small-scale-fast',
    src: 'public/images/smallscale.png',
    hook: 'Start small. Scale fast.',
    body: "Trial orders and retail contracts run on the same lines — we're built to flex with your demand, not against it.",
  },
  {
    key: 'flavours-global-palates',
    src: 'public/images/flavours.png',
    hook: 'Flavours global palates already reach for.',
    body: 'Every product is benchmarked against what health-conscious consumers worldwide are actively buying — familiar taste, credible nutrition, shelf-ready anywhere.',
  },
]

// x/y/w/h in the same units ProcessGallery's LAYOUT uses (x %, y/w/h vw),
// depth for the cursor-parallax spread. Lowest card bottoms out at y74+h28
// = 102, so WHY_ZEOVUS_CANVAS_HEIGHT below gives it room.
export const WHY_ZEOVUS_LAYOUT = {
  'manufacture-what-we-innovate': { x: 2, y: 2, w: 30, h: 28, depth: 0.8 },
  'nutrition-that-moves-the-needle': { x: 40, y: 0, w: 24, h: 22, depth: 1.7 },
  'clean-by-design': { x: 68, y: 8, w: 28, h: 30, depth: 0.55 },
  'global-trade-handled': { x: 6, y: 38, w: 26, h: 24, depth: 1.9 },
  'start-small-scale-fast': { x: 38, y: 36, w: 22, h: 22, depth: 2.1 },
  'flavours-global-palates': { x: 64, y: 46, w: 28, h: 28, depth: 1.1 },
}

export const WHY_ZEOVUS_CANVAS_HEIGHT = '82vw'

// 'General' stays last — EnquiryForm defaults the select to the final entry.
export const ENQUIRY_TYPES = [
  'Private Label',
  'Custom Formulation',
  'Development',
  'Distribution',
  'General',
]
