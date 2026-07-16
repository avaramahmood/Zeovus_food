import { useEffect, useRef, useState } from 'react'

export function useFrameSequence({ frameCount, framePath, fps = 10, ext = 'webp', pad = 4 }) {
  const canvasRef = useRef(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    let cancelled = false
    let rafId
    const images = new Array(frameCount)
    const readyRef = { current: false }
    let loadedCount = 0
    let frameIndex = 0
    let lastTime = 0
    const interval = 1000 / fps
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    function drawFrame(img) {
      const canvas = canvasRef.current
      if (!canvas || !img?.complete) return
      const ctx = canvas.getContext('2d')
      if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
      }
      ctx.drawImage(img, 0, 0)
    }

    for (let i = 0; i < frameCount; i++) {
      const img = new Image()
      img.decoding = 'async'
      img.src = `${framePath}/frame-${String(i + 1).padStart(pad, '0')}.${ext}`
      img.onload = () => {
        if (cancelled) return
        loadedCount += 1
        if (i === 0) drawFrame(img)
        if (loadedCount === frameCount) {
          readyRef.current = true
          setIsLoaded(true)
        }
      }
      images[i] = img
    }

    function tick(time) {
      if (readyRef.current && !reduceMotion && time - lastTime >= interval) {
        lastTime = time
        frameIndex = (frameIndex + 1) % frameCount
        drawFrame(images[frameIndex])
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [frameCount, framePath, fps, ext, pad])

  return { canvasRef, isLoaded }
}
