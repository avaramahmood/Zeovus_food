import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { REGIONS } from '../data/sourcing'
import './CartoonGlobe.css'

// Brand palette (kept in sync with src/styles/tokens.css). Brand hues still
// drive the interactive data markers, tooltips and routes.
const PALETTE = {
  forest: '#2A3C22',
  olive: '#6B8E3C',
  moss: '#677333',
  gold: '#9F8D1F',
  sage: '#B2BD77',
  terracotta: '#C35531',
  orange: '#EE6628',
  amber: '#F69520',
  tan: '#B68E6B',
  cream: '#E9D7BA',
}

// Realism-oriented terrain palette derived from the brand family: deep teal
// water instead of a flat green ocean, green vegetation for most land, and
// warm tan/gold for arid regions (Sahara, Australia). This is what makes the
// globe read as a real planet rather than a rainbow-continent cartoon.
const OCEAN_TOP = '#2b5763'
const OCEAN_BOTTOM = '#123039'
const LAND = {
  base: '#5f7238', // Asia + islands (default vegetation)
  namer: '#6f8a3f', // North America
  samer: '#48632c', // South America (denser green)
  africa: '#9a8a34', // Africa (savanna / desert warmth)
  europe: '#6a7d3a', // Europe
  aus: '#a5824f', // Australia (arid tan)
}
const ICE = '#dfe6d0'

// Approximate lat/lon for each sourcing region in src/data/sourcing.js.
// Snapped onto real land via nearestLand() below, so a rough guess is fine.
const MARKER_COORDS = {
  India: [21, 79],
  Ethiopia: [9, 40],
  'Ivory Coast': [7.5, -5.5],
  Vietnam: [14, 108],
  Turkey: [39, 35],
}

const TINT_COLORS = {
  olive: PALETTE.olive,
  gold: PALETTE.gold,
  terracotta: PALETTE.terracotta,
  sage: PALETTE.sage,
  amber: PALETTE.amber,
}

// Trade-route network between sourcing regions, echoing the dotted arcs on
// the "Global Food Sourcing" reference map (West Africa -> Turkey ->
// India, with Ethiopia and Vietnam feeding into the same India hub).
// Rendered the way cobe (github.com/shuding/cobe) renders arcs: a curve
// lifted above the sphere surface between two points — here drawn as a
// string of small dots (rather than a shader-dashed line) to match this
// globe's flat/cartoon look.
const ROUTES = [
  ['Ivory Coast', 'Turkey'],
  ['Turkey', 'India'],
  ['Ethiopia', 'India'],
  ['India', 'Vietnam'],
]

// A 256x128 equirectangular land/ocean bitmap (1 bit/pixel, row-major,
// LSB-first), packed and base64-encoded. Source: the world map data cobe
// (github.com/shuding/cobe, MIT) embeds in its WebGL globe shader — reused
// here so continents/coastlines are geographically accurate instead of
// hand-drawn approximations.
const WORLD_MASK_B64 =
  '////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////cPz//////5X///////////////////////////////8/AABAAAAAAf8A/P///////////////////////////wMAAP8HAAAAAAB8gf//////////////////////////AwAAvgAAAAAAAAAH////////////////////wf////8DAAAIAAAAmAEAgP/g/////////////////38A5P///wMAAAAAAAAfAMD//wEAfv7///////+P/////wGA////AwAAAAAAgAMA9P//AQV4/v///////4f/////zwz///8BAAAAAADgAI7/////D/ADAPf//P8BAPP/////H/7//wAAAAAQAOAA/////////98BwB/w/z//5/////8f/v9/AAAA4P8AAHjv///////////+H/z//////////z/8/x8AAAD4/5/5/+////////////9/+P//////////P/z/AQAAAPz/v////////////////3/+//////////8f/H8APwAA//7x////////////////EOD///////898g/4DwA/AIB//v///////////////38A/P//////fxDKA/AHAAAA4J///////////////////wD8//////8/AD8A4AMAAADwn/////////////////wHAPg3+v///x8AfwYAAwAAAPAf//////////////8/HAAAoAfA////PwD/DwAAAAAwIA/+////////////HwAOAACACYD/////Af4PAAAAADDAjv////////////8HgA8AACAAAP7///8P/h8AAAAAcMCD/////////////wGABwAAAAAA+P///7///wAAAADuwP//////////////D4ADAAAAAADw////P///AQAAAO7x//////////////8/gAEAAAAAAOD///////8AAAAA4P3//////////////z+AAAAAAAAAwP//////nwEAAACA/v//////////////bwAAAAAAAACA/////f/DAwAAAOD/////5/////////8vAAAAAAAAAAD////x/4MDAAAAwP////+B/////////ycAAAAAAAAAAP///9//HwAAAACA//+/+YD7////////AwAAAAAAAACA////2/8GAAAAAID//R/58fv///////9xAAAAAAAAAID/////PwAAAAAA/JPzD+Dj/////////3AAAAAAAAAAgP////8/AAAAAAD+Q87v48f///////8fAAAAAAAAAAAA/////w8AAAAAAP5B2P3/x////////w8YAAAAAAAAAAD/////BwAAAAAA/gCI+f/H//////8PBhgAAAAAAAAAAP7///8DAAAAAAB8QIb5/8///////38MDAAAAAAAAAAA/P///wMAAAAAABD/AID+////////P4wPAAAAAAAAAAD8////AQAAAAAA+P8AAP7///////8f5AMAAAAAAAAAAPD///8AAAAAAAD8/4MB/v///////z9wAAAAAAAAAAAA4P//PwAAAAAAAP7/z0//////////fyAAAAAAAAAAAABg//89AAAAAAAA/v////////////9/AAAAAAAAAAAAAMD/D2AAAAAAAAD///////f//////38AAAAAAAAAAAAAgP4HYAAAAAAAwP/////+5///////PwAAAAAAAAAAAAAA/QdAAAAAAADA//////0P/v////8fAAAAAAAAAAAAAAD7BwAAAAAAAOD//////d+B/////08AAAAAAAAAAAAAAPIHYAAAAAAA8P/////7/wP+////ZwAAAAAAAAAAAAAA4AfAAwAAAADw//////P/A/7//v8BAAAAAAAAAAAAAADgBwMGAAAAAPD/////9/8D+D/8TwAAAAAAAAAAAAAAAOCPA3AAAAAA8P/////n/wHwH/hnAAAAAAAAAAAAAAAAgP8BIAAAAADw/////8//APAH+A9gAAAAAAAAAAAAAAAA/AEAAAAAAPD/////zz8A8APoH2AAAAAAAAAAAAAAAADAHwAAAAAA8P/////fDwDwAeA/YAAAAAAAAAAAAAAAAAAfAAAAAADw//////8DAOABwD/AAAAAAAAAAAAAAAAAABwAAAAAAPD/////fwAA4AFAPgADAAAAAAAAAAAAAAAAGPwNAAAA4P//////HwDAAUAcgAAAAAAAAAAAAAAAAADw/x8AAADA//////8PAMACQAiAAgAAAAAAAAAAAAAAAGD/PwAAAID//////w8AAAPAAIADAAAAAAAAAAAAAAAAAP7/AAAAAP//////BwAAA4ABDAMAAAAAAAAAAAAAAAAA/v8HAAAA3PD///8HAAAAsAMeAAAAAAAAAAAAAAAAAAD+/w8AAAAAgP///wMAAABwAw8AAAAAAAAAAAAAAAAAAP//DwAAAACA////AQAAAOCDDwAAAAAAAAAAAAAAAACA//8fAAAAAMD//38AAAAAwOPPBQAAAAAAAAAAAAAAAMD//38AAAAAwP9/PwAAAACA489gAAAAAAAAAAAAAAAAwP///wEAAADA/38/AAAAAADPd8AGAAAAAAAAAAAAAACA////HwAAAID//x8AAAAAAI933H8AAAAAAAAAAAAAAMD///8/AAAAAP//DwAAAAAABuAA/wAAAAAAAAAAAAAAgP///38AAAAA/v8PAAAAAAA4AAD8DQAAAAAAAAAAAACA////fwAAAAD+/w8AAAAAAPABAPwBAAAAAAAAAAAAAAD///9/AAAAAP7/DwAAAAAAAAADMAMAAAAAAAAAAAAAAP///z8AAAAA/P8fAAAAAAAAAAAABgAAAAAAAAAAAAAA/v//HwAAAAD8/x8AAAAAAAAAwCEAAAAAAAAAAAAAAAD8//8fAAAAAP7/HwwAAAAAAADwMQAAAAAAAAAAAAAAAPz//x8AAAAA//8fDgAAAAAAAP5hAAAAAAAAAAAAAAAA+P//DwAAAAD//x8PAAAAAAAA//MAAAAAAAAAAAAAAADg//8PAAAAAP//hw8AAAAAAID//wAAQAAAAAAAAAAAAMD//w8AAAAA/v+DBwAAAAAAwP//AQAAAAAAAAAAAAAAwP//BwAAAAD+/4EHAAAAAAD4//8DAAAAAAAAAAAAAADA//8HAAAAAPz/gQMAAAAAAPz//wcgAAAAAAAAAAAAAMD//wMAAAAA/P+DAwAAAAAA/v//DwAAAAAAAAAAAAAAwP9/AAAAAAD8/4EDAAAAAAD+//8PAAAAAAAAAAAAAADg/z8AAAAAAPz/AAAAAAAAAP7//x8AAAAAAAAAAAAAAOD/PwAAAAAA+H8AAAAAAAAA/v//HwAAAAAAAAAAAAAA4P8fAAAAAAD4fwAAAAAAAAD+//8fAAAAAAAAAAAAAADg/w8AAAAAAPA/AAAAAAAAAPz//x8AAAAAAAAAAAAAAOD/BwAAAAAA4B8AAAAAAAAA/P//HwAAAAAAAAAAAAAA4P8HAAAAAADgDwAAAAAAAAD8gf8PAAAAAAAAAAAAAADw/wMAAAAAAOACAAAAAAAAABwA/Q8AAAAAAAAAAAAAAPD/AAAAAAAAAAAAAAAAAAAAAAD4BwAIAAAAAAAAAAAA8P8AAAAAAAAAAAAAAAAAAAAAAPgHABAAAAAAAAAAAADwPwAAAAAAAAAAAAAAAAAAAAAA4AEAcAAAAAAAAAAAAPgPAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAA+AcAAAAAAAAAAAAAAAAAAAAAAIADAAwAAAAAAAAAAAD4AwAAAAAAAAAAAAAAAAAAAAAAgAEADgAAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAwAEAAAAAAAAAAAD4AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAADgAwAAAAAAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAQPAHGPgAAAAAAAAAAAAAAAAAgB8AAAAAAAAAAAD4AwD///////8AAAAAAAAAAAAAAACAPwAAAAAAAAAAwP//j////////38AAAAAAAAAAAAAAPwfAAAAAAAAPOD//////////////w8AAAAAAAAAAAAA/B8AAAAA/////////////////////wMAAAAAAADA/wH/PwAAAPD/////////////////////DwAAAAD2/87///8fAAAA/P////////////////////8PAAAA/////////38AAID//////////////////////wAAAPj//////////wcA+P////////////////////9/AAP8/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////w=='

const MASK_W = 256
const MASK_H = 128

function decodeMask(b64, w, h) {
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  const land = new Uint8Array(w * h)
  for (let i = 0; i < w * h; i++) {
    land[i] = (bytes[i >> 3] >> (i & 7)) & 1
  }
  return land
}

const WORLD_MASK = decodeMask(WORLD_MASK_B64, MASK_W, MASK_H)

function isLand(lat, lon) {
  let x = Math.floor(((lon + 180) / 360) * MASK_W)
  x = ((x % MASK_W) + MASK_W) % MASK_W
  const y = Math.max(0, Math.min(MASK_H - 1, Math.floor(((90 - lat) / 180) * MASK_H)))
  return WORLD_MASK[y * MASK_W + x] === 1
}

// Spirals outward from (lat, lon) until it lands on an actual landmass, so
// approximate/coastal coordinates never end up stranded in the ocean.
function nearestLand(lat, lon, maxRadius = 30) {
  if (isLand(lat, lon)) return [lat, lon]
  for (let r = 1; r <= maxRadius; r++) {
    for (let a = 0; a < 360; a += 15) {
      const rad = (a * Math.PI) / 180
      const testLat = Math.max(-89, Math.min(89, lat + r * Math.sin(rad)))
      const testLon = lon + r * Math.cos(rad)
      if (isLand(testLat, testLon)) return [testLat, testLon]
    }
  }
  return [lat, lon]
}

function mulberry32(seed) {
  let a = seed
  return function rng() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shade(hex, factor) {
  const num = parseInt(hex.replace('#', ''), 16)
  const clamp = (v) => Math.min(255, Math.max(0, Math.round(v)))
  const r = clamp(((num >> 16) & 255) * factor)
  const g = clamp(((num >> 8) & 255) * factor)
  const b = clamp((num & 255) * factor)
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}

function hexToRgba(hex, alpha) {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = (num >> 16) & 255
  const g = (num >> 8) & 255
  const b = num & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function drawIceCap(ctx, width, height, top, bandHeight, wobble, color = ICE) {
  ctx.save()
  ctx.globalAlpha = 0.9
  ctx.fillStyle = color
  ctx.beginPath()
  if (top) {
    ctx.moveTo(0, 0)
    for (let x = 0; x <= width; x += 16) {
      const y = bandHeight + Math.sin(x * 0.04) * wobble + Math.sin(x * 0.014 + 2) * wobble * 0.6
      ctx.lineTo(x, y)
    }
    ctx.lineTo(width, 0)
  } else {
    ctx.moveTo(0, height)
    for (let x = 0; x <= width; x += 16) {
      const y = height - bandHeight + Math.sin(x * 0.04 + 1) * wobble + Math.sin(x * 0.018) * wobble * 0.6
      ctx.lineTo(x, y)
    }
    ctx.lineTo(width, height)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

// Turns the land bitmap into an alpha-only canvas (opaque = land) so it can
// be used as a `destination-in` mask over palette-colored zone rectangles —
// the composite gives real coastlines colored with the brand palette.
function buildAlphaMaskCanvas() {
  const canvas = document.createElement('canvas')
  canvas.width = MASK_W
  canvas.height = MASK_H
  const ctx = canvas.getContext('2d')
  const imgData = ctx.createImageData(MASK_W, MASK_H)
  for (let i = 0; i < MASK_W * MASK_H; i++) {
    imgData.data[i * 4] = 255
    imgData.data[i * 4 + 1] = 255
    imgData.data[i * 4 + 2] = 255
    imgData.data[i * 4 + 3] = WORLD_MASK[i] ? 255 : 0
  }
  ctx.putImageData(imgData, 0, 0)
  return canvas
}

function smoothstep(edge0, edge1, x) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

// Plain bilinear upscaling of the 256x128 source (even done progressively)
// only interpolates linearly between blocky texels — the staircase steps
// stay clearly visible once the globe is scaled up on screen. Blurring the
// mask at a radius comparable to one source texel rounds the corners into
// real curves, then a smoothstep re-hardens the now-round edge so it isn't
// left as a wide haze (this is the same blur-then-threshold trick used for
// signed-distance-field shape antialiasing — much closer to how you'd
// smooth a low-res bitmap silhouette than plain interpolation).
function smoothMask(sourceCanvas, targetW, targetH) {
  const midW = targetW / 2
  const midH = targetH / 2
  const rounded = document.createElement('canvas')
  rounded.width = midW
  rounded.height = midH
  const rctx = rounded.getContext('2d')
  rctx.filter = 'blur(4px)'
  rctx.drawImage(sourceCanvas, 0, 0, midW, midH)
  rctx.filter = 'none'

  // Narrow threshold band: converts the blur's wide, hazy gradient into a
  // crisp (but still anti-aliased) edge, keeping the rounded shape the
  // blur produced without leaving it looking foggy.
  const imgData = rctx.getImageData(0, 0, midW, midH)
  const { data } = imgData
  for (let i = 3; i < data.length; i += 4) {
    data[i] = Math.round(smoothstep(118, 138, data[i]) * 255)
  }
  rctx.putImageData(imgData, 0, 0)

  const final = document.createElement('canvas')
  final.width = targetW
  final.height = targetH
  const fctx = final.getContext('2d')
  fctx.imageSmoothingEnabled = true
  fctx.imageSmoothingQuality = 'high'
  fctx.drawImage(rounded, 0, 0, targetW, targetH)
  return final
}

function buildGlobeTexture() {
  const W = 2048
  const H = 1024
  const project = (lat, lon) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H]

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  const oceanGrad = ctx.createLinearGradient(0, 0, 0, H)
  oceanGrad.addColorStop(0, shade(OCEAN_TOP, 1.12))
  oceanGrad.addColorStop(0.5, OCEAN_TOP)
  oceanGrad.addColorStop(1, OCEAN_BOTTOM)
  ctx.fillStyle = oceanGrad
  ctx.fillRect(0, 0, W, H)

  // Faint lighter-teal speckle for a subtle sense of water depth/movement.
  const stipple = mulberry32(7)
  ctx.globalAlpha = 0.045
  ctx.fillStyle = shade(OCEAN_TOP, 1.4)
  for (let i = 0; i < 900; i++) {
    const x = stipple() * W
    const y = stipple() * H
    const r = 1 + stipple() * 2.4
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1

  // Palette-colored geographic zones, later clipped to the real coastline
  // mask so the shapes read as accurate continents, not rectangles.
  const landCanvas = document.createElement('canvas')
  landCanvas.width = W
  landCanvas.height = H
  const lctx = landCanvas.getContext('2d')
  const fillZone = (color, lonMin, lonMax, latMin, latMax) => {
    const [x0, y0] = project(latMax, lonMin)
    const [x1, y1] = project(latMin, lonMax)
    lctx.fillStyle = color
    lctx.fillRect(x0, y0, x1 - x0, y1 - y0)
  }

  lctx.fillStyle = LAND.base
  lctx.fillRect(0, 0, W, H) // Asia + remaining islands (default)
  fillZone(LAND.namer, -170, -30, 8, 83) // North America
  fillZone(LAND.samer, -90, -30, -60, 8) // South America
  fillZone(LAND.africa, -20, 52, -36, 35) // Africa
  fillZone(LAND.europe, -25, 60, 34, 75) // Europe
  fillZone(LAND.aus, 105, 155, -45, -8) // Australia

  // Soft mottling for terrain variation (forest/highland patches). Painted
  // across the whole plane, then clipped to land by the coastline mask below,
  // so continents read as textured ground rather than flat color fields.
  const mottle = mulberry32(21)
  for (let i = 0; i < 1500; i++) {
    const x = mottle() * W
    const y = mottle() * H
    const r = 2 + mottle() * 6
    lctx.globalAlpha = 0.05 + mottle() * 0.04
    lctx.fillStyle = mottle() > 0.5 ? '#3d5125' : '#83994f'
    lctx.beginPath()
    lctx.arc(x, y, r, 0, Math.PI * 2)
    lctx.fill()
  }
  lctx.globalAlpha = 1

  const maskCanvas = buildAlphaMaskCanvas()
  const roundedMask = smoothMask(maskCanvas, W, H)
  lctx.globalCompositeOperation = 'destination-in'
  lctx.imageSmoothingEnabled = true
  lctx.drawImage(roundedMask, 0, 0)
  lctx.globalCompositeOperation = 'source-over'

  ctx.drawImage(landCanvas, 0, 0)

  drawIceCap(ctx, W, H, true, 30, 9)
  drawIceCap(ctx, W, H, false, 40, 11)

  return canvas
}

// Flat precision-dot marker (halo + ring + core + specular highlight) —
// reads as a data point on an instrument, not a tourist-map balloon pin.
// Replaces the earlier teardrop shape, which skewed the globe cartoon-ish.
function buildPinTexture(hex) {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const cx = size / 2
  const cy = size / 2
  const r = size * 0.24

  // Soft outer halo — a precise glow instead of a drop-shadow ellipse.
  const halo = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 2.1)
  halo.addColorStop(0, hexToRgba(hex, 0.32))
  halo.addColorStop(1, hexToRgba(hex, 0))
  ctx.fillStyle = halo
  ctx.beginPath()
  ctx.arc(cx, cy, r * 2.1, 0, Math.PI * 2)
  ctx.fill()

  // Core dot, thin outline.
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fillStyle = hex
  ctx.fill()
  ctx.lineWidth = size * 0.018
  ctx.strokeStyle = shade(hex, 0.6)
  ctx.stroke()

  // Thin inner ring — gives the dot a machined, instrument-like edge.
  ctx.beginPath()
  ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2)
  ctx.lineWidth = size * 0.014
  ctx.strokeStyle = hexToRgba(PALETTE.cream, 0.85)
  ctx.stroke()

  // Small specular highlight, offset — the only nod to dimensionality.
  ctx.beginPath()
  ctx.arc(cx - r * 0.32, cy - r * 0.32, r * 0.16, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)'
  ctx.fill()

  return canvas
}

function buildRingTexture(hex) {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size / 2)
  grad.addColorStop(0, hexToRgba(hex, 0.5))
  grad.addColorStop(0.7, hexToRgba(hex, 0.16))
  grad.addColorStop(1, hexToRgba(hex, 0))
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
  ctx.fill()
  return canvas
}

// Spherical-linear interpolation between two unit vectors — walks the
// great-circle path between them rather than cutting straight through the
// globe, which is what makes a route look like it's tracing the surface.
function slerpVec3(a, b, t) {
  const angle = a.angleTo(b)
  if (angle < 1e-6) return a.clone()
  const sinAngle = Math.sin(angle)
  const w1 = Math.sin((1 - t) * angle) / sinAngle
  const w2 = Math.sin(t * angle) / sinAngle
  return a.clone().multiplyScalar(w1).add(b.clone().multiplyScalar(w2))
}

function buildDotTexture() {
  const size = 32
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
  grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.9)')
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
  ctx.fill()
  return canvas
}

function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

export default function CartoonGlobe() {
  const containerRef = useRef(null)
  const tooltipRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const tooltip = tooltipRef.current
    if (!container) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return undefined
    }

    const GLOBE_RADIUS = 2.4
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
    camera.position.set(0, 0, 10)
    camera.lookAt(0, 0, 0)

    // The host page scales this component up to 2x via CSS transform on
    // scroll (see DiscoverSection). Render at extra pixel density up front
    // so that scale-up doesn't stretch a low-res raster into a blurry one.
    renderer.setPixelRatio(Math.min((window.devicePixelRatio || 1) * 2, 4))
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    container.appendChild(renderer.domElement)

    const tiltGroup = new THREE.Group()
    tiltGroup.rotation.z = THREE.MathUtils.degToRad(-11)
    tiltGroup.rotation.x = THREE.MathUtils.degToRad(4)
    scene.add(tiltGroup)

    const spinGroup = new THREE.Group()
    // Camera sits on +Z looking at the origin, so the point facing it is
    // whichever longitude satisfies (lon + 180) + rotation.y = 90 (see
    // latLonToVector3). Solving for rotation.y at lon = 0 gives 90°; the
    // globe should instead open facing Australia (~130°E, the fillZone
    // 'aus' bounding box center below), so start spun to (270 - 130)°.
    spinGroup.rotation.y = THREE.MathUtils.degToRad(160)
    tiltGroup.add(spinGroup)

    // Thin dark-teal backshell reads as a subtle antialiased edge rather than
    // the previous chunky cartoon rim (was 1.035 forest green).
    const outlineGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.012, 48, 48)
    const outlineMat = new THREE.MeshBasicMaterial({ color: '#0d222a', side: THREE.BackSide })
    const outlineMesh = new THREE.Mesh(outlineGeo, outlineMat)
    spinGroup.add(outlineMesh)

    const texCanvas = buildGlobeTexture()
    const texture = new THREE.CanvasTexture(texCanvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy()

    const globeGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 96, 96)
    // Standard (PBR) material gives a smooth, natural day/night terminator
    // instead of the hard cel-shaded bands of MeshToonMaterial — the main
    // lever shifting the globe from "cartoon" toward "realistic".
    const globeMat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.95, metalness: 0 })
    const globeMesh = new THREE.Mesh(globeGeo, globeMat)
    spinGroup.add(globeMesh)

    // Sun-like key light + soft sky/ground hemisphere fill for gentle,
    // believable shading; a little ambient keeps the night side readable.
    const keyLight = new THREE.DirectionalLight(0xfff3e0, 2.2)
    keyLight.position.set(3.2, 2.4, 5.5)
    scene.add(keyLight)
    const hemiLight = new THREE.HemisphereLight(0xdce8f0, 0x1a2413, 0.85)
    scene.add(hemiLight)
    const ambient = new THREE.AmbientLight(0xffffff, 0.28)
    scene.add(ambient)

    const markerData = REGIONS.filter((r) => MARKER_COORDS[r.country]).map((region) => {
      const [rawLat, rawLon] = MARKER_COORDS[region.country]
      const [lat, lon] = nearestLand(rawLat, rawLon)
      const color = TINT_COLORS[region.tint] || PALETTE.terracotta
      return { region, lat, lon, color }
    })

    const disposables = [outlineGeo, outlineMat, globeGeo, globeMat, texture]

    const markerObjects = markerData.map((m) => {
      const pos = latLonToVector3(m.lat, m.lon, GLOBE_RADIUS * 1.015)
      const normal = pos.clone().normalize()

      const ringTex = new THREE.CanvasTexture(buildRingTexture(m.color))
      const ringMat = new THREE.SpriteMaterial({ map: ringTex, transparent: true, depthWrite: false, depthTest: false })
      const ring = new THREE.Sprite(ringMat)
      ring.position.copy(pos)
      ring.scale.set(0.52, 0.52, 1)
      spinGroup.add(ring)

      const pinTex = new THREE.CanvasTexture(buildPinTexture(m.color))
      const pinMat = new THREE.SpriteMaterial({ map: pinTex, transparent: true, depthWrite: false, depthTest: false })
      const pin = new THREE.Sprite(pinMat)
      pin.position.copy(pos).addScaledVector(normal, 0.03)
      pin.scale.set(0.34, 0.34, 1)
      pin.userData = { region: m.region, visible: true }
      spinGroup.add(pin)

      disposables.push(ringTex, ringMat, pinTex, pinMat)
      return { pin, ring, normal }
    })

    const dotTex = new THREE.CanvasTexture(buildDotTexture())
    disposables.push(dotTex)

    const routeDots = []
    ROUTES.forEach(([fromCountry, toCountry]) => {
      const from = markerData.find((m) => m.region.country === fromCountry)
      const to = markerData.find((m) => m.region.country === toCountry)
      if (!from || !to) return

      const dirA = latLonToVector3(from.lat, from.lon, 1)
      const dirB = latLonToVector3(to.lat, to.lon, 1)
      const angle = dirA.angleTo(dirB)
      const bump = Math.min(0.42, 0.12 + angle * 0.14)
      const segments = 22

      for (let i = 0; i <= segments; i++) {
        const t = i / segments
        const dir = slerpVec3(dirA, dirB, t)
        const liftedRadius = GLOBE_RADIUS * (1.02 + bump * Math.sin(t * Math.PI))
        const point = dir.clone().multiplyScalar(liftedRadius)

        const dotMat = new THREE.SpriteMaterial({
          map: dotTex,
          color: PALETTE.cream,
          transparent: true,
          depthWrite: false,
          depthTest: false,
          opacity: 0.85,
        })
        const dot = new THREE.Sprite(dotMat)
        dot.position.copy(point)
        dot.scale.setScalar(0.055)
        spinGroup.add(dot)

        disposables.push(dotMat)
        routeDots.push({ sprite: dot, normal: dir })
      }
    })

    const resize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      const aspect = w / h
      const halfH = GLOBE_RADIUS * 1.32
      const halfW = halfH * aspect
      camera.left = -halfW
      camera.right = halfW
      camera.top = halfH
      camera.bottom = -halfH
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(container)
    resize()

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2(-10, -10)
    let hovered = null

    // Drag-to-rotate: grabbing the globe spins it directly under the
    // cursor; releasing carries the last drag speed on as decaying
    // momentum before easing back into the idle auto-rotate.
    const ROT_X_LIMIT = 1.1
    const DRAG_SPEED = 0.006
    let isDragging = false
    let dragPointerId = null
    let lastPointerX = 0
    let lastPointerY = 0
    let velX = 0
    let velY = 0

    const onPointerDown = (e) => {
      isDragging = true
      dragPointerId = e.pointerId
      lastPointerX = e.clientX
      lastPointerY = e.clientY
      velX = 0
      velY = 0
      pointer.set(-10, -10)
      container.style.cursor = 'grabbing'
      container.setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e) => {
      if (isDragging && e.pointerId === dragPointerId) {
        const dx = e.clientX - lastPointerX
        const dy = e.clientY - lastPointerY
        lastPointerX = e.clientX
        lastPointerY = e.clientY
        velY = dx * DRAG_SPEED
        velX = dy * DRAG_SPEED
        spinGroup.rotation.y += velY
        spinGroup.rotation.x = THREE.MathUtils.clamp(spinGroup.rotation.x + velX, -ROT_X_LIMIT, ROT_X_LIMIT)
        return
      }
      const rect = container.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    }
    const onPointerUp = (e) => {
      if (dragPointerId !== null && e.pointerId !== dragPointerId) return
      isDragging = false
      dragPointerId = null
    }
    const onPointerLeave = () => {
      if (!isDragging) pointer.set(-10, -10)
    }
    container.addEventListener('pointerdown', onPointerDown)
    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)

    const camForward = new THREE.Vector3()
    const towardCamera = new THREE.Vector3()
    const spinQuat = new THREE.Quaternion()
    const worldNormal = new THREE.Vector3()
    const worldPos = new THREE.Vector3()
    const clock = new THREE.Clock()
    let frameId

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const dt = clock.getDelta()
      const t = clock.getElapsedTime()

      // While dragging, rotation is applied directly in onPointerMove for
      // zero-lag feel; otherwise let any drag momentum decay, then fall
      // back to the idle auto-rotate.
      if (!isDragging) {
        if (Math.abs(velY) > 0.00005 || Math.abs(velX) > 0.00005) {
          spinGroup.rotation.y += velY
          spinGroup.rotation.x = THREE.MathUtils.clamp(spinGroup.rotation.x + velX, -ROT_X_LIMIT, ROT_X_LIMIT)
          velY *= 0.94
          velX *= 0.94
        } else if (!reduceMotion) {
          spinGroup.rotation.y += dt * 0.09
        }
      }

      camera.getWorldDirection(camForward)
      towardCamera.copy(camForward).negate()
      spinGroup.getWorldQuaternion(spinQuat)

      markerObjects.forEach(({ pin, ring, normal }) => {
        worldNormal.copy(normal).applyQuaternion(spinQuat)
        const facing = worldNormal.dot(towardCamera)
        const visible = THREE.MathUtils.smoothstep(facing, -0.05, 0.28)
        pin.material.opacity = visible
        const pulse = (Math.sin(t * 2 + normal.x * 10) + 1) / 2
        ring.material.opacity = visible * 0.6 * (1 - pulse)
        ring.scale.setScalar(0.36 + pulse * 0.34)
        pin.userData.visible = visible > 0.5
      })

      routeDots.forEach(({ sprite, normal }) => {
        worldNormal.copy(normal).applyQuaternion(spinQuat)
        const facing = worldNormal.dot(towardCamera)
        sprite.material.opacity = THREE.MathUtils.smoothstep(facing, -0.08, 0.22) * 0.85
      })

      raycaster.setFromCamera(pointer, camera)
      const hittable = markerObjects.filter((m) => m.pin.userData.visible).map((m) => m.pin)
      const hit = raycaster.intersectObjects(hittable)[0]?.object || null

      if (hit !== hovered) {
        hovered = hit
      }
      if (!isDragging) {
        container.style.cursor = hovered ? 'pointer' : 'grab'
      }

      if (tooltip) {
        if (hovered) {
          hovered.getWorldPosition(worldPos)
          const ndc = worldPos.clone().project(camera)
          const rect = container.getBoundingClientRect()
          const x = (ndc.x * 0.5 + 0.5) * rect.width
          const y = (1 - (ndc.y * 0.5 + 0.5)) * rect.height
          const { country, products } = hovered.userData.region
          tooltip.style.opacity = '1'
          tooltip.style.transform = `translate(${x}px, ${y}px) translate(-50%, calc(-100% - 14px))`
          tooltip.querySelector('.cg-tooltip__title').textContent = country
          tooltip.querySelector('.cg-tooltip__sub').textContent = products
        } else {
          tooltip.style.opacity = '0'
        }
      }

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      ro.disconnect()
      container.removeEventListener('pointerdown', onPointerDown)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div className="cartoon-globe" ref={containerRef} aria-hidden="true">
      <div className="cg-tooltip" ref={tooltipRef}>
        <div className="cg-tooltip__title" />
        <div className="cg-tooltip__sub" />
      </div>
    </div>
  )
}
