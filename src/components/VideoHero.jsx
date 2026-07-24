import { useEffect, useRef, useState } from 'react'
import { useFrameSequence } from '../hooks/useFrameSequence'
import './VideoHero.css'

const FRAME_COUNT = 297
const FRAME_FPS = 10
const FRAME_PATH = '/Videos/hero-frames'

// Shared interior-page hero. Pass `video` for a page that has its own clip;
// pages without one fall back to the original shared frame sequence, so the
// hero still works everywhere.
export default function VideoHero({ id, kicker, line2, line3Lead, line3Word, video }) {
  return (
    <section id={id} className="hero">
      {video ? <HeroVideo src={video} /> : <HeroFrames />}
      <div className="hero__overlay" />

      <h1 className="hero__title">
        <span className="hero__line">
          <span className="hero__word">{kicker}</span>
        </span>

        <span className="hero__line">
          <span className="hero__word hero__word--fresh">{line2}</span>
        </span>

        <span className="hero__line">
          <span className="hero__word">{line3Lead}</span>{' '}
          <span className="hero__word hero__word--warm">{line3Word}</span>
        </span>
      </h1>
    </section>
  )
}

// Looping muted background clip. Held at opacity 0 until the first frame is
// actually decodable, so the hero fades up from ink rather than flashing an
// empty box while the file loads — same reveal the frame sequence uses.
function HeroVideo({ src }) {
  const ref = useRef(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const onReady = () => setIsLoaded(true)
    // readyState 2 = HAVE_CURRENT_DATA. Already there when the file came from
    // cache before this effect ran, in which case the event never fires.
    if (el.readyState >= 2) onReady()
    else el.addEventListener('loadeddata', onReady)

    return () => el.removeEventListener('loadeddata', onReady)
  }, [src])

  return (
    <video
      ref={ref}
      className={`hero__canvas ${isLoaded ? 'is-loaded' : ''}`}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}

function HeroFrames() {
  const { canvasRef, isLoaded } = useFrameSequence({
    frameCount: FRAME_COUNT,
    framePath: FRAME_PATH,
    fps: FRAME_FPS,
  })

  return <canvas ref={canvasRef} className={`hero__canvas ${isLoaded ? 'is-loaded' : ''}`} />
}
