import { useEffect, useRef } from 'react'
import { PROCESS_GROUPS } from '../data/processGroups'
import './ProcessGallery.css'

// One tile per individual capability (not per stage) — every hook/body pair
// across all four PROCESS_GROUPS, flattened, with the parent stage kept as
// a small tag on the card back. Whatever items exist in the data, that many
// tiles render (10 today). Default content for Manufacturing's instance;
// other pages reusing this same scattered-mosaic mechanic pass their own
// `items`/`layout`/`canvasHeight` (see PartnerPage's "Six reasons" section,
// which reuses this exact gallery with info-card-style title+body content).
const DEFAULT_ITEMS = PROCESS_GROUPS.flatMap((group) =>
  group.items.map((item) => ({ ...item, tag: group.label })),
)

// Scattered "art show" — big image cards flung across a tall full-width canvas
// with deliberate space between them (not a packed collage). x is the left
// edge as a % of the canvas width; y/w/h are in vw so the whole show scales
// with the viewport and stays proportional. Cards stay vertically straight (no
// tilt); depth is how hard each drifts under the cursor — the spread of depths
// is what gives the parallax its dramatic, multi-plane feel (see
// useTiltParallax). Positions are hand-placed so cards breathe; right edges
// stay within the canvas so nothing forces a scrollbar.
const DEFAULT_LAYOUT = {
  'sourcing-audits': { x: 2, y: 2, w: 28, h: 26, depth: 0.8 },
  'stone-milling': { x: 38, y: 0, w: 22, h: 20, depth: 1.7 },
  'freeze-drying': { x: 66, y: 6, w: 28, h: 30, depth: 0.55 },
  iqf: { x: 8, y: 36, w: 24, h: 22, depth: 1.9 },
  retort: { x: 40, y: 30, w: 20, h: 20, depth: 2.1 },
  'packaging-qa': { x: 66, y: 42, w: 26, h: 26, depth: 1.1 },
  traceability: { x: 3, y: 66, w: 24, h: 22, depth: 0.95 },
  'allergen-control': { x: 35, y: 58, w: 27, h: 26, depth: 1.4 },
  'flexible-capacity': { x: 68, y: 80, w: 25, h: 24, depth: 0.7 },
  'export-logistics': { x: 30, y: 96, w: 24, h: 22, depth: 1.8 },
}

// How far (px) a depth-1 tile drifts at the very edge of the gallery. The
// cursor offset is normalized to -1..1, so the actual travel is
// DRIFT * depth * offset — with the depth spread below, the nearest cards
// (depth ~2.1) swing ~65px while the far heroes (depth ~0.55) barely move
// ~17px. That big split between planes is what makes the parallax read as a
// dramatic, multi-layer art show rather than a subtle nudge.
const DRIFT = 32

// Every tile drifts toward the cursor at its own rate (--depth), so nearer-
// feeling tiles move more than farther ones — real parallax, not a shared
// offset. The raw cursor position is eased toward each frame (lerp) rather
// than applied directly, which is what keeps the drift silky instead of
// jittery; the rAF loop parks itself once every tile has settled.
function useTiltParallax(count) {
  const containerRef = useRef(null)
  const tileRefs = useRef([])
  tileRefs.current = []

  const register = (el) => {
    if (el) tileRefs.current.push(el)
  }

  useEffect(() => {
    const el = containerRef.current
    if (!el) return undefined

    const fine = window.matchMedia('(pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduceMotion) return undefined

    const target = { x: 0, y: 0 }
    const current = Array.from({ length: count }, () => ({ x: 0, y: 0 }))
    let raf = 0
    let running = false

    const loop = () => {
      let moving = false
      tileRefs.current.forEach((tile, i) => {
        const depth = parseFloat(tile.dataset.depth) || 1
        const goalX = target.x * depth * DRIFT
        const goalY = target.y * depth * DRIFT
        const c = current[i]
        c.x += (goalX - c.x) * 0.08
        c.y += (goalY - c.y) * 0.08
        tile.style.setProperty('--tx', `${c.x.toFixed(2)}px`)
        tile.style.setProperty('--ty', `${c.y.toFixed(2)}px`)
        if (Math.abs(goalX - c.x) > 0.1 || Math.abs(goalY - c.y) > 0.1) {
          moving = true
        }
      })
      if (moving) {
        raf = requestAnimationFrame(loop)
      } else {
        running = false
      }
    }

    const kick = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      // Normalized -1..1 offset from the gallery's own center — direction
      // and magnitude both come from where the cursor sits inside it.
      target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      kick()
    }

    const onLeave = () => {
      target.x = 0
      target.y = 0
      kick()
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [count])

  return { containerRef, register }
}

// Scattered-mosaic flip-card gallery, shown one tile per item: a big,
// varied-size image tile at rest, drifting toward the cursor; hovering (or
// focusing) flips it to reveal an info-card-style title+body on the back.
// Defaults render Manufacturing's process capabilities (10 tiles); pass
// `items`/`layout`/`canvasHeight` to reuse the same mosaic for other content
// (see PartnerPage's "Six reasons" section).
export default function ProcessGallery({
  items = DEFAULT_ITEMS,
  layout = DEFAULT_LAYOUT,
  canvasHeight = '122vw',
}) {
  const { containerRef, register } = useTiltParallax(items.length)

  return (
    <div className="process-canvas" ref={containerRef} style={{ '--canvas-h': canvasHeight }}>
      {items.map((item) => {
        const pos = layout[item.key]
        return (
          <button
            type="button"
            key={item.key}
            className="process-tile"
            ref={register}
            data-depth={pos.depth}
            style={{
              '--x': `${pos.x}%`,
              '--y': `${pos.y}vw`,
              '--w': `${pos.w}vw`,
              '--h': `${pos.h}vw`,
            }}
            aria-label={item.tag ? `${item.tag}: ${item.hook}` : item.hook}
          >
            <span className="process-tile__flip">
              <span
                className="process-tile__face process-tile__face--front"
                role="img"
                aria-hidden="true"
              >
                <span className="process-tile__media-tag">[IMAGE: {item.key}]</span>
              </span>
              <span className="process-tile__face process-tile__face--back" aria-hidden="true">
                {item.tag && <span className="process-tile__tag">{item.tag}</span>}
                <span className="process-tile__hook">{item.hook}</span>
                <span className="process-tile__body">{item.body}</span>
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
