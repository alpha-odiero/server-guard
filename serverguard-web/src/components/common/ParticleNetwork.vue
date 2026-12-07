<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface Particle {
  x: number
  y: number
  anchorX: number
  anchorY: number
  phase: number
  speed: number
  drift: number
  depth: number
  radius: number
  proximity: number
}

const canvas = ref<HTMLCanvasElement | null>(null)
const connectionDistance = 136
const cursorRadius = 190
const frameInterval = 1000 / 30

let context: CanvasRenderingContext2D | null = null
let particles: Particle[] = []
let width = 0
let height = 0
let scale = 1
let zoomScale = 1
let animationFrame = 0
let lastFrame = 0
let reducedMotion = false
let cursorEnabled = false
let cursorX = -1000
let cursorY = -1000

function resize() {
  const element = canvas.value
  if (!element || !context) return

  width = window.innerWidth
  height = window.innerHeight
  scale = Math.min(window.devicePixelRatio || 1, 1.5)
  const parsedZoom = Number.parseFloat(getComputedStyle(document.documentElement).zoom)
  zoomScale = Number.isFinite(parsedZoom) && parsedZoom > 0 ? parsedZoom : 1
  element.width = Math.round(width * scale)
  element.height = Math.round(height * scale)
  context.setTransform(scale, 0, 0, scale, 0, 0)

  const count = Math.min(160, Math.max(38, Math.round(width * height / 8500)))
  particles = Array.from({ length: count }, () => {
    const x = Math.random() * width
    const y = Math.random() * height
    const depth = Math.random()
    return {
      x,
      y,
      anchorX: x,
      anchorY: y,
      phase: Math.random() * Math.PI * 2,
      speed: 0.12 + Math.random() * 0.22,
      drift: 3 + Math.random() * 8,
      depth,
      radius: 0.75 + depth * 1.25,
      proximity: 0,
    }
  })

  render(0)
}

function render(time: number) {
  if (!context) return
  context.clearRect(0, 0, width, height)

  for (const particle of particles) {
    const driftX = Math.sin(time * particle.speed + particle.phase) * particle.drift
    const driftY = Math.cos(time * particle.speed * 0.8 + particle.phase) * particle.drift
    let targetX = particle.anchorX + driftX
    let targetY = particle.anchorY + driftY

    if (cursorEnabled) {
      const dx = cursorX - particle.x
      const dy = cursorY - particle.y
      const distance = Math.sqrt(dx * dx + dy * dy)
      particle.proximity = Math.max(0, 1 - distance / cursorRadius)
      if (particle.proximity > 0 && distance > 0) {
        const attraction = particle.proximity * 10
        targetX += dx / distance * attraction
        targetY += dy / distance * attraction
      }
    } else {
      particle.proximity = 0
    }

    particle.x += (targetX - particle.x) * 0.045
    particle.y += (targetY - particle.y) * 0.045
  }

  for (let i = 0; i < particles.length; i++) {
    const first = particles[i]
    for (let j = i + 1; j < particles.length; j++) {
      const second = particles[j]
      const dx = first.x - second.x
      const dy = first.y - second.y
      const distanceSquared = dx * dx + dy * dy
      if (distanceSquared > connectionDistance * connectionDistance) continue

      const distance = Math.sqrt(distanceSquared)
      const proximity = Math.max(first.proximity, second.proximity)
      const depth = (first.depth + second.depth) / 2
      const distanceFade = 0.38 + (1 - distance / connectionDistance) * 0.62
      const opacity = (0.055 + depth * 0.035) * (1 + proximity * 0.65) * distanceFade
      context.strokeStyle = `rgba(65, 70, 78, ${opacity})`
      context.lineWidth = 0.7
      context.beginPath()
      context.moveTo(first.x, first.y)
      context.lineTo(second.x, second.y)
      context.stroke()
    }
  }

  for (const particle of particles) {
    const opacity = 0.17 + particle.depth * 0.11 + particle.proximity * 0.24
    context.fillStyle = particle.depth > 0.8 ? '#30343a' : '#69717b'
    context.globalAlpha = opacity
    context.beginPath()
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
    context.fill()
  }
  context.globalAlpha = 1
}

function animate(timestamp: number) {
  if (document.hidden || reducedMotion) return
  if (timestamp - lastFrame >= frameInterval) {
    lastFrame = timestamp
    render(timestamp / 1000)
  }
  animationFrame = window.requestAnimationFrame(animate)
}

function onPointerMove(event: PointerEvent) {
  if (!cursorEnabled || event.pointerType === 'touch') return
  cursorX = event.clientX / zoomScale
  cursorY = event.clientY / zoomScale
}

function onPointerLeave(event: PointerEvent) {
  if (event.relatedTarget) return
  cursorX = -1000
  cursorY = -1000
}

function onVisibilityChange() {
  if (document.hidden) {
    window.cancelAnimationFrame(animationFrame)
    return
  }
  if (!reducedMotion) {
    lastFrame = 0
    animationFrame = window.requestAnimationFrame(animate)
  }
}

onMounted(() => {
  context = canvas.value?.getContext('2d') || null
  if (!context) return

  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  cursorEnabled = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  resize()

  window.addEventListener('resize', resize, { passive: true })
  if (cursorEnabled) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerout', onPointerLeave, { passive: true })
  }
  document.addEventListener('visibilitychange', onVisibilityChange)

  if (!reducedMotion) animationFrame = window.requestAnimationFrame(animate)
})

onBeforeUnmount(() => {
  window.cancelAnimationFrame(animationFrame)
  window.removeEventListener('resize', resize)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerout', onPointerLeave)
  document.removeEventListener('visibilitychange', onVisibilityChange)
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
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
