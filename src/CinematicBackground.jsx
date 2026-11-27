import { useEffect, useRef } from 'react'

const COLORS = ['112, 166, 255', '67, 215, 238', '153, 116, 255']
const LAYERS = [
  { name: 'far', fraction: 0.46, depth: 0.34, speed: 0.45, size: 0.7, wave: 5, connections: 120, lineAlpha: 0.075, dotAlpha: 0.25 },
  { name: 'mid', fraction: 0.34, depth: 0.68, speed: 0.75, size: 0.95, wave: 8, connections: 145, lineAlpha: 0.095, dotAlpha: 0.4 },
  { name: 'near', fraction: 0.2, depth: 1, speed: 1.1, size: 1.2, wave: 12, connections: 172, lineAlpha: 0.12, dotAlpha: 0.55 },
]

export default function CinematicBackground({ scrollState }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobileQuery = window.matchMedia('(max-width: 700px)')
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)')
    const pointer = { x: 0, y: 0, active: false }
    let width = 0
    let height = 0
    let layers = []
    let frameId = 0
    let lastFrameTime = 0
    let pointerX = 0
    let pointerY = 0
    let reducedMotion = reducedMotionQuery.matches
    let isMobile = mobileQuery.matches || coarsePointerQuery.matches

    function createParticles() {
      const desiredCount = Math.round((width * height) / (isMobile ? 42000 : 28000))
      const total = isMobile
        ? Math.min(20, Math.max(12, desiredCount))
        : Math.min(74, Math.max(32, desiredCount))
      let assigned = 0

      layers = LAYERS.map((layer, index) => {
        const count = index === LAYERS.length - 1
          ? total - assigned
          : Math.round(total * layer.fraction)
        assigned += count

        return {
          ...layer,
          particles: Array.from({ length: count }, (_, particleIndex) => {
            const direction = () => (Math.random() * 2 - 1) * layer.speed * 0.16
            return {
              x: Math.random() * width,
              y: Math.random() * height,
              vx: direction(),
              vy: direction(),
              phase: Math.random() * Math.PI * 2,
              radius: layer.size * (0.75 + Math.random() * 0.6),
              color: COLORS[(particleIndex + index) % COLORS.length],
            }
          }),
        }
      })
    }

    function wrap(value, limit) {
      return ((value % limit) + limit) % limit
    }

    function draw(time) {
      const delta = lastFrameTime
        ? Math.min((time - lastFrameTime) / 16.67, 2)
        : 1
      lastFrameTime = time
      context.clearRect(0, 0, width, height)

      const canParallax = !reducedMotion && !isMobile && pointer.active
      const targetX = canParallax ? ((pointer.x / width) - 0.5) * 12 : 0
      const targetY = canParallax ? ((pointer.y / height) - 0.5) * 12 : 0
      pointerX += (targetX - pointerX) * 0.035 * delta
      pointerY += (targetY - pointerY) * 0.035 * delta

      layers.forEach((layer) => {
        const scrollOffset = scrollState.current[layer.name] || 0
        const waveTime = time * 0.00022 * layer.speed
        const parallaxX = pointerX * layer.depth
        const parallaxY = pointerY * layer.depth + scrollOffset

        context.save()
        context.translate(parallaxX, parallaxY)

        const visibleParticles = layer.particles.map((particle) => {
          if (!reducedMotion) {
            particle.x = wrap(particle.x + particle.vx * delta, width)
            particle.y = wrap(particle.y + particle.vy * delta, height)
          }

          const waveX = Math.sin(waveTime + particle.phase) * layer.wave
          const waveY = Math.cos(waveTime * 0.82 + particle.phase) * layer.wave * 0.58
          return {
            x: particle.x + waveX,
            y: particle.y + waveY,
            radius: particle.radius,
            color: particle.color,
          }
        })

        const maxDistanceSquared = layer.connections * layer.connections
        for (let first = 0; first < visibleParticles.length; first += 1) {
          const particle = visibleParticles[first]
          for (let second = first + 1; second < visibleParticles.length; second += 1) {
            const neighbor = visibleParticles[second]
            const dx = particle.x - neighbor.x
            const dy = particle.y - neighbor.y
            const distanceSquared = dx * dx + dy * dy
            if (distanceSquared > maxDistanceSquared) continue

            const strength = 1 - Math.sqrt(distanceSquared) / layer.connections
            context.beginPath()
            context.moveTo(particle.x, particle.y)
            context.lineTo(neighbor.x, neighbor.y)
            context.strokeStyle = `rgba(${particle.color}, ${strength * layer.lineAlpha})`
            context.lineWidth = 0.65 + layer.depth * 0.2
            context.stroke()
          }

          context.beginPath()
          context.arc(particle.x, particle.y, particle.radius * 3, 0, Math.PI * 2)
          context.fillStyle = `rgba(${particle.color}, ${layer.dotAlpha * 0.2})`
          context.fill()

          context.beginPath()
          context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
          context.fillStyle = `rgba(${particle.color}, ${layer.dotAlpha})`
          context.fill()
        }

        context.restore()
      })
    }

    function animate(time) {
      frameId = 0
      draw(time)
      if (!reducedMotion && !document.hidden) {
        frameId = window.requestAnimationFrame(animate)
      }
    }

    function startAnimation() {
      if (document.hidden) return
      if (reducedMotion) {
        if (frameId) window.cancelAnimationFrame(frameId)
        frameId = 0
        lastFrameTime = 0
        draw(0)
      } else if (!frameId) {
        frameId = window.requestAnimationFrame(animate)
      }
    }

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      isMobile = mobileQuery.matches || coarsePointerQuery.matches

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      createParticles()
      startAnimation()
    }

    function handlePointerMove(event) {
      if (isMobile || reducedMotion || event.pointerType !== 'mouse') return
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
    }

    function clearPointer() {
      pointer.active = false
    }

    function handleMotionChange() {
      reducedMotion = reducedMotionQuery.matches
      if (reducedMotion) {
        pointer.active = false
        pointerX = 0
        pointerY = 0
      }
      startAnimation()
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        if (frameId) window.cancelAnimationFrame(frameId)
        frameId = 0
      } else {
        startAnimation()
      }
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', clearPointer)
    window.addEventListener('blur', clearPointer)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    reducedMotionQuery.addEventListener('change', handleMotionChange)
    mobileQuery.addEventListener('change', resize)
    coarsePointerQuery.addEventListener('change', resize)
    resize()

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', clearPointer)
      window.removeEventListener('blur', clearPointer)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      reducedMotionQuery.removeEventListener('change', handleMotionChange)
      mobileQuery.removeEventListener('change', resize)
      coarsePointerQuery.removeEventListener('change', resize)
    }
  }, [scrollState])

  return (
    <div className="cinematic-background" aria-hidden="true">
      <div className="ambient-scroll-layer">
        <div className="ambient-glow" />
      </div>
      <canvas ref={canvasRef} className="cinematic-particle-canvas" />
    </div>
  )
}
