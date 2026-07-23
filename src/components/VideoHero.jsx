import { useFrameSequence } from '../hooks/useFrameSequence'
import './VideoHero.css'

const FRAME_COUNT = 297
const FRAME_FPS = 10
const FRAME_PATH = '/Videos/hero-frames'

// Shared frame-sequence-video hero — same video across pages, static
// three-line title, generalized so any page can reuse it with its own copy.
export default function VideoHero({ id, kicker, line2, line3Lead, line3Word }) {
  const { canvasRef, isLoaded } = useFrameSequence({
    frameCount: FRAME_COUNT,
    framePath: FRAME_PATH,
    fps: FRAME_FPS,
  })

  return (
    <section id={id} className="hero">
      <canvas ref={canvasRef} className={`hero__canvas ${isLoaded ? 'is-loaded' : ''}`} />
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
