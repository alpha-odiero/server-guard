<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface Particle {
  x: number
  y: number
  anchorX: number
  anchorY: number
  phase: number
  speedX: number
  speedY: number
  drift: number
  depth: number
  radius: number
  proximity: number
}

interface Palette {
  particleDark: [number, number, number]
  particleLight: [number, number, number]
  line: [number, number, number]
}

const TAU = Math.PI * 2
const CONNECTION_DISTANCE = 132
const CONNECTION_DISTANCE_SQ = CONNECTION_DISTANCE * CONNECTION_DISTANCE
const CURSOR_RADIUS = 210
const CURSOR_PULL = 24
const FRAME_INTERVAL = 1000 / 40
const MAX_PARTICLES = 140
const MIN_PARTICLES = 30

const LIGHT_PALETTE: Palette = {
  particleDark: [38, 42, 47],
  particleLight: [108, 116, 126],
  line: [72, 78, 86],
}

const DARK_PALETTE: Palette = {
  particleDark: [214, 224, 234],
  particleLight: [150, 166, 182],
  line: [170, 184, 199],
}

const canvas = ref<HTMLCanvasElement | null>(null)

let context: CanvasRenderingContext2D | null = null
let particles: Particle[] = []
let width = 0
let height = 0
let scale = 1
let animationFrame = 0
let lastFrame = 0
let reducedMotion = false
let cursorEnabled = false
let cursorActive = false
let cursorX = -9999
let cursorY = -9999
let targetX = -9999
let targetY = -9999
let palette: Palette = LIGHT_PALETTE
let themeObserver: MutationObserver | null = null
let resizeTimer: number | undefined
let motionQuery: MediaQueryList | null = null

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function mixChannel(from: number, to: number, t: number) {
  return Math.round(from + (to - from) * t)
}

function readTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark'
  palette = isDark ? DARK_PALETTE : LIGHT_PALETTE
}

function createParticles() {
  const area = width * height
  const divisor = cursorEnabled ? 10500 : 13000
  let count = Math.round(area / divisor)
  if (!cursorEnabled) count = Math.round(count * 0.85)
  count = clamp(count, MIN_PARTICLES, MAX_PARTICLES)

  const clusterCount = Math.max(3, Math.round(count * 0.18))
  const clusters = Array.from({ length: clusterCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    spread: 70 + Math.random() * 150,
  }))

  particles = Array.from({ length: count }, () => {
    let x: number
    let y: number

    if (Math.random() < 0.72) {
      const cluster = clusters[Math.floor(Math.random() * clusters.length)]
      const offsetX = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5
      const offsetY = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5
      x = cluster.x + offsetX * cluster.spread
      y = cluster.y + offsetY * cluster.spread
    } else {
      x = Math.random() * width
      y = Math.random() * height
    }

    x = ((x % width) + width) % width
    y = ((y % height) + height) % height

    const depth = Math.random()
    return {
      x,
      y,
      anchorX: x,
      anchorY: y,
      phase: Math.random() * TAU,
      speedX: 0.1 + Math.random() * 0.22,
      speedY: 0.1 + Math.random() * 0.22,
      drift: 4 + depth * 9,
      depth,
      radius: 0.7 + depth * depth * 1.5,
      proximity: 0,
    }
  })
}

function resize() {
  const element = canvas.value
  if (!element || !context) return

  width = window.innerWidth
  height = window.innerHeight
  scale = Math.min(window.devicePixelRatio || 1, 1.5)

  element.width = Math.round(width * scale)
  element.height = Math.round(height * scale)
  context.setTransform(scale, 0, 0, scale, 0, 0)
  context.lineCap = 'round'

  readTheme()
  createParticles()
  render(0)
}

function scheduleResize() {
  window.clearTimeout(resizeTimer)
  resizeTimer = window.setTimeout(resize, 150)
}

function drawConnections() {
  if (!context) return
  const line = palette.line

  for (let i = 0; i < particles.length; i++) {
    const first = particles[i]
    for (let j = i + 1; j < particles.length; j++) {
      const second = particles[j]
      const dx = first.x - second.x
      const dy = first.y - second.y
      const distanceSquared = dx * dx + dy * dy
      if (distanceSquared > CONNECTION_DISTANCE_SQ) continue

      const distance = Math.sqrt(distanceSquared)
      const proximity = Math.max(first.proximity, second.proximity)
      const depth = (first.depth + second.depth) / 2
      const distanceFade = 1 - distance / CONNECTION_DISTANCE

      let opacity = (0.04 + depth * 0.05) * distanceFade
      opacity += proximity * 0.15 * distanceFade
      if (opacity <= 0.002) continue

      context.strokeStyle = `rgba(${line[0]}, ${line[1]}, ${line[2]}, ${opacity.toFixed(3)})`
      context.lineWidth = 0.55 + proximity * 0.5
      context.beginPath()
      context.moveTo(first.x, first.y)
      context.lineTo(second.x, second.y)
      context.stroke()
    }
  }
}

function drawParticles() {
  if (!context) return
  const { particleDark, particleLight } = palette

  for (const particle of particles) {
    const t = particle.depth
    const r = mixChannel(particleLight[0], particleDark[0], t)
    const g = mixChannel(particleLight[1], particleDark[1], t)
    const b = mixChannel(particleLight[2], particleDark[2], t)

    const baseAlpha = 0.12 + particle.depth * 0.13
    const alpha = clamp(baseAlpha + particle.proximity * 0.2, 0, 0.45)
    const radius = particle.radius * (1 + particle.proximity * 0.3)

    context.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
    context.beginPath()
    context.arc(particle.x, particle.y, radius, 0, TAU)
    context.fill()
  }
}

function render(time: number) {
  if (!context) return
  context.clearRect(0, 0, width, height)

  const cursorEase = 0.14
  cursorX += (targetX - cursorX) * cursorEase
  cursorY += (targetY - cursorY) * cursorEase

  for (const particle of particles) {
    const driftX = Math.sin(time * particle.speedX + particle.phase) * particle.drift
    const driftY = Math.cos(time * particle.speedY + particle.phase * 1.3) * particle.drift
    let px = particle.anchorX + driftX
    let py = particle.anchorY + driftY

    let proximity = 0
    if (cursorActive) {
      const dx = cursorX - particle.x
      const dy = cursorY - particle.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < CURSOR_RADIUS) {
        proximity = 1 - distance / CURSOR_RADIUS
        proximity = proximity * proximity * (3 - 2 * proximity)
        if (distance > 0.001) {
          const pull = proximity * CURSOR_PULL
          px += (dx / distance) * pull
          py += (dy / distance) * pull
        }
      }
    }

    particle.proximity += (proximity - particle.proximity) * 0.2
    particle.x += (px - particle.x) * 0.07
    particle.y += (py - particle.y) * 0.07
  }

  drawConnections()
  drawParticles()
}

function animate(timestamp: number) {
  if (document.hidden || reducedMotion) return
  if (timestamp - lastFrame >= FRAME_INTERVAL) {
    lastFrame = timestamp
    render(timestamp / 1000)
  }
  animationFrame = window.requestAnimationFrame(animate)
}

function startAnimation() {
  window.cancelAnimationFrame(animationFrame)
  if (reducedMotion) {
    render(0)
    return
  }
  lastFrame = 0
  animationFrame = window.requestAnimationFrame(animate)
}

function onPointerMove(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  const element = canvas.value
  if (!element) return
  const rect = element.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return
  const x = (event.clientX - rect.left) * (width / rect.width)
  const y = (event.clientY - rect.top) * (height / rect.height)
  if (!cursorActive) {
    cursorX = x
    cursorY = y
  }
  targetX = x
  targetY = y
  cursorActive = true
}

function onPointerLeave(event: PointerEvent) {
  if (event.relatedTarget) return
  cursorActive = false
  targetX = -9999
  targetY = -9999
}

function onVisibilityChange() {
  if (document.hidden) {
    window.cancelAnimationFrame(animationFrame)
    return
  }
  startAnimation()
}

function onMotionChange(event: MediaQueryListEvent) {
  reducedMotion = event.matches
  if (reducedMotion) {
    window.cancelAnimationFrame(animationFrame)
    render(0)
  } else {
    startAnimation()
  }
}

function onThemeChange() {
  readTheme()
  if (reducedMotion) render(0)
}

onMounted(() => {
  context = canvas.value?.getContext('2d', { alpha: true }) || null
  if (!context) return

  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion = motionQuery.matches
  cursorEnabled = window.matchMedia('(hover: hover) and (pointer: fine)').matches

  resize()

  window.addEventListener('resize', scheduleResize, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerout', onPointerLeave, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange)
  motionQuery.addEventListener('change', onMotionChange)

  themeObserver = new MutationObserver(onThemeChange)
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  startAnimation()
})

onBeforeUnmount(() => {
  window.cancelAnimationFrame(animationFrame)
  window.clearTimeout(resizeTimer)
  window.removeEventListener('resize', scheduleResize)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerout', onPointerLeave)
  document.removeEventListener('visibilitychange', onVisibilityChange)
  motionQuery?.removeEventListener('change', onMotionChange)
  themeObserver?.disconnect()
  themeObserver = null
  particles = []
  context = null
})
</script>

<template>
  <canvas
    ref="canvas"
    class="particle-network"
    aria-hidden="true"
  />
</template>

<style scoped>
.particle-network {
  position: fixed;
  inset: 0;
  z-index: 5;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
  user-select: none;
  mix-blend-mode: multiply;
}

html[data-theme="dark"] .particle-network {
  mix-blend-mode: screen;
}

@media (prefers-reduced-motion: reduce) {
  .particle-network {
    opacity: 0.9;
  }
}
</style>
