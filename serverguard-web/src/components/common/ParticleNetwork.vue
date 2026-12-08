<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  ax: number
  ay: number
  anchorX: number
  anchorY: number
  restX: number
  restY: number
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

const CURSOR_RADIUS = 240
const CURSOR_RADIUS_SQ = CURSOR_RADIUS * CURSOR_RADIUS
const CURSOR_STIFFNESS = 16
const SPRING_STIFFNESS = 9
const NEIGHBOR_STIFFNESS = 0.45
const DAMPING = 9
const MAX_SPEED = 900
const MAX_SPEED_SQ = MAX_SPEED * MAX_SPEED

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
      vx: 0,
      vy: 0,
      ax: 0,
      ay: 0,
      anchorX: x,
      anchorY: y,
      restX: x,
      restY: y,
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
  render(0, 0)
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

function render(time: number, dt: number) {
  if (!context) return
  context.clearRect(0, 0, width, height)

  if (dt > 0) {
    const cursorLerp = 1 - Math.exp(-22 * dt)
    cursorX += (targetX - cursorX) * cursorLerp
    cursorY += (targetY - cursorY) * cursorLerp
  }

  // Reset accelerations and refresh each particle's drifting rest position.
  for (const particle of particles) {
    const speedX = reducedMotion ? 0 : particle.speedX
    const speedY = reducedMotion ? 0 : particle.speedY
    const amp = reducedMotion ? 0 : particle.drift
    particle.restX = particle.anchorX + Math.sin(time * speedX + particle.phase) * amp
    particle.restY = particle.anchorY + Math.cos(time * speedY + particle.phase * 1.3) * amp
    particle.ax = (particle.restX - particle.x) * SPRING_STIFFNESS
    particle.ay = (particle.restY - particle.y) * SPRING_STIFFNESS
  }

  // Cursor attraction + proximity (drives both motion and visibility).
  const proximityLerp = dt > 0 ? Math.min(1, 14 * dt) : 0
  for (const particle of particles) {
    let proximity = 0
    if (cursorActive) {
      const dx = cursorX - particle.x
      const dy = cursorY - particle.y
      const distanceSquared = dx * dx + dy * dy
      if (distanceSquared < CURSOR_RADIUS_SQ) {
        const distance = Math.sqrt(distanceSquared)
        let falloff = 1 - distance / CURSOR_RADIUS
        falloff = falloff * falloff * (3 - 2 * falloff)
        proximity = falloff
        particle.ax += dx * CURSOR_STIFFNESS * falloff
        particle.ay += dy * CURSOR_STIFFNESS * falloff
      }
    }
    particle.proximity += (proximity - particle.proximity) * (proximityLerp || 0.2)
  }

  // Light lattice coupling so connected nodes drag each other organically.
  for (let i = 0; i < particles.length; i++) {
    const first = particles[i]
    for (let j = i + 1; j < particles.length; j++) {
      const second = particles[j]
      const restDx = first.restX - second.restX
      const restDy = first.restY - second.restY
      if (restDx * restDx + restDy * restDy > CONNECTION_DISTANCE_SQ) continue

      const offsetX = (first.x - second.x) - restDx
      const offsetY = (first.y - second.y) - restDy
      const forceX = offsetX * NEIGHBOR_STIFFNESS
      const forceY = offsetY * NEIGHBOR_STIFFNESS
      first.ax -= forceX
      first.ay -= forceY
      second.ax += forceX
      second.ay += forceY
    }
  }

  // Integrate spring-damper physics.
  if (dt > 0) {
    const damping = Math.exp(-DAMPING * dt)
    for (const particle of particles) {
      particle.vx = (particle.vx + particle.ax * dt) * damping
      particle.vy = (particle.vy + particle.ay * dt) * damping

      const speedSquared = particle.vx * particle.vx + particle.vy * particle.vy
      if (speedSquared > MAX_SPEED_SQ) {
        const limit = MAX_SPEED / Math.sqrt(speedSquared)
        particle.vx *= limit
        particle.vy *= limit
      }

      particle.x += particle.vx * dt
      particle.y += particle.vy * dt
    }
  }

  drawConnections()
  drawParticles()
}

function animate(timestamp: number) {
  if (document.hidden) return
  if (timestamp - lastFrame >= FRAME_INTERVAL) {
    const dt = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.05) : FRAME_INTERVAL / 1000
    lastFrame = timestamp
    render(timestamp / 1000, dt)
  }
  animationFrame = window.requestAnimationFrame(animate)
}

function startAnimation() {
  window.cancelAnimationFrame(animationFrame)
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
}

function onThemeChange() {
  readTheme()
  render(0, 0)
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
