import { useEffect, useRef } from 'react'
import './DiscoverSection.css'

// Scroll-scrubbed background video. The globe (CartoonGlobe.jsx) is kept in
// the codebase but no longer mounted here — this section is now the jar clip
// playing under the headlines, with scroll position driving currentTime
// rather than the video playing on its own clock.
//
// The file is re-encoded with every frame as a keyframe (ffmpeg -g 1), which
// is what makes arbitrary seeking cheap enough to do per scroll frame — a
// normally-encoded h264 has to decode from the previous keyframe on each
// seek and stutters badly when scrubbed.
const VIDEO_SRC = '/Videos/glass-jar-rotating.mp4'

// Below this width the headlines stack in normal document flow (see the
// mobile media query in DiscoverSection.css) instead of being pinned to
// absolute corners, so scrubbing is skipped there — the video just plays.
const MOBILE_BREAKPOINT = '(max-width: 720px)'

// "Discover / the good / side of" — rendered as static lines.
const DISCOVER_LINES = ['Discover', 'the good', 'side of']

// Fraction of the section's scroll-through the clip is spread across. 1 =
// the whole clip plays out over the full scroll range; lower it to finish
// the rotation early and hold on the last frame.
const VIDEO_SCROLL_FRACTION = 1

// How early (in viewport-heights) the sequence starts, before the section
// has fully scrolled up to completely fill the screen. 0 = doesn't start
// until the section's top edge reaches the very top of the viewport (i.e.
// the section is 100% on screen already) — raise this to start sooner,
// while the section is still scrolling into view. 1 = starts the instant
// the section's top edge appears at the bottom of the viewport.
const SCROLL_LEAD_VH = 0.6

// Stretches the scroll distance the 0→1 progress is measured over, as a
// multiple of the section's own (unchanged, 100vh) height — so the sequence
// takes more physical scrolling to play out, without the section itself
// getting any taller. 1 = one section-height of scroll for the whole thing;
// raise it to slow the animation down further.
const SCROLL_RANGE_MULTIPLIER = 1.8

export default function DiscoverSection() {
  const ref = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      // Expand the trigger zone below the viewport so the reveal fires
      // while the section is still approaching, not once it's already
      // on screen.
      { threshold: 0, rootMargin: '0px 0px 0px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const section = ref.current
    const video = videoRef.current
    if (!section || !video) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.matchMedia(MOBILE_BREAKPOINT).matches

    // Mobile stacks everything in normal flow and there's no scroll-through
    // to scrub against; reduced motion shouldn't animate at all. Both fall
    // back to a single held frame rather than a seeking video.
    if (isMobile || reduceMotion) {
      const hold = () => {
        video.currentTime = 0
      }
      if (video.readyState >= 1) hold()
      else video.addEventListener('loadedmetadata', hold, { once: true })
      return () => video.removeEventListener('loadedmetadata', hold)
    }

    let raf = 0
    let duration = 0

    const update = () => {
      raf = 0
      if (!duration) return

      const rect = section.getBoundingClientRect()
      const lead = SCROLL_LEAD_VH * (window.innerHeight || rect.height)
      const range = rect.height * SCROLL_RANGE_MULTIPLIER
      const p = Math.min(Math.max((lead - rect.top) / range, 0), 1)

      const videoP = Math.min(Math.max(p / VIDEO_SCROLL_FRACTION, 0), 1)
      // Stop a hair short of the end: seeking to exactly `duration` can land
      // past the last decodable frame and blank the element on some browsers.
      const target = videoP * (duration - 0.05)
      // Sub-frame seeks are invisible but still cost a decode, so skip them.
      if (Math.abs(video.currentTime - target) > 0.01) video.currentTime = target
    }

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(update)
    }

    const onMeta = () => {
      duration = video.duration || 0
      // Priming the decoder with a play/pause makes the first few seeks land
      // immediately instead of showing a blank or stale frame.
      const primed = video.play()
      if (primed?.then) primed.then(() => video.pause()).catch(() => {})
      else video.pause()
      update()
    }

    if (video.readyState >= 1) onMeta()
    else video.addEventListener('loadedmetadata', onMeta, { once: true })

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      video.removeEventListener('loadedmetadata', onMeta)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="about" className="discover" ref={ref}>
      <div className="discover__media">
        <video
          className="discover__video"
          ref={videoRef}
          src={VIDEO_SRC}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
      </div>

      {/* "Discover / the good / side of" — top left */}
      <h2 className="discover__headline discover__headline--top-left">
        {DISCOVER_LINES.map((line, i) => (
          <span className="discover__line" key={i}>
            {line}
          </span>
        ))}
      </h2>

      {/* "Produce" — bottom right */}
      <h2 className="discover__headline discover__headline--bottom-right">
        <span className="discover__produce">Produce</span>
      </h2>
    </section>
  )
}
