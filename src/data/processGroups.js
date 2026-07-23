// Manufacturing process, grouped into four stages so the page reads as a
// system rather than a flat list (per brief). `label` is the short word
// shown on the ProcessGallery flip-cards; `items` (hook/body) are the
// individual capabilities within that stage.
export const PROCESS_GROUPS = [
  {
    key: 'sourcing',
    label: 'Sourcing',
    items: [
      {
        src: 'public/images/Sourcing.png',
        key: 'sourcing-audits',
        hook: 'Sourcing & Origin Audits',
        body: 'We audit the source before we audit the product. Suppliers are vetted for authenticity, ethics, and consistency before a single batch is bought.',
      },
    ],
  },
  {
    key: 'processing',
    label: 'Processing',
    items: [
      {
        src: 'public/images/StoneMilling.png',
        key: 'stone-milling',
        hook: 'Stone Milling & Cold-Grind',
        body: 'Traditional stone milling and cold-grind processing preserve nutrients and flavour that high-heat processing destroys.',
      },
      {
        src: 'public/images/FreezeDrying.png',
        key: 'freeze-drying',
        hook: 'Freeze-Drying',
        body: 'We freeze-dry fruit, functional ingredients, and instant formats to lock in nutrition and flavour without a single preservative — one of the fastest-growing preservation technologies in food manufacturing today.',
      },
      {
        src: 'public/images/Cryogenic.png',
        key: 'iqf',
        hook: 'IQF & Cryogenic Freezing',
        body: "Individually quick frozen at cryogenic temperatures, locking in texture and nutrition the moment it's harvested or prepared.",
      },
      {
        src: 'public/images/Retort.png',
        key: 'retort',
        hook: 'Retort & Shelf-Stable Processing',
        body: 'Ready-to-eat curries, rice, and combos processed for ambient shelf life — no refrigeration, no compromise.',
      },
    ],
  },
  {
    key: 'quality',
    label: 'Quality',
    items: [
      {
        src: 'public/images/PackaginAssurance.png',
        key: 'packaging-qa',
        hook: 'Packaging & Quality Assurance',
        body: 'Every product earns the ZQA seal only after our 12-step quality architecture and 825 verified testing parameters.',
      },
      {
        src: 'public/images/BatchTracability.png',
        key: 'traceability',
        hook: 'Batch-Level Traceability',
        body: 'Every batch is tracked from source to shipment — the lot-level visibility global retailers and distributors now expect as standard, not a bonus.',
      },
      {
        src: 'public/images/Allergen.png',
        key: 'allergen-control',
        hook: 'Allergen-Controlled Production',
        body: 'Dedicated lines and protocols for gluten-free and allergen-sensitive formats, so a claim on the label is a guarantee on the line.',
      },
    ],
  },
  {
    key: 'scale',
    label: 'Export',
    items: [
      {
        src: 'public/images/FlexibleCapacity.png',
        key: 'flexible-capacity',
        hook: 'Flexible Capacity',
        body: 'A trial order can become a retail contract without renegotiating the timeline — our lines are built to flex with demand, not against it.',
      },
      {
        src: 'public/images/Logistics.png',
        key: 'export-logistics',
        hook: 'Export & Logistics',
        body: 'Full export documentation, CIF/FOB terms, and logistics built for international retail — not an afterthought.',
      },
    ],
  },
]
