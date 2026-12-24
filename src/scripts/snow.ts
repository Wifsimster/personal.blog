interface Flake {
  x: number
  y: number
  depth: number
  phase: number
  sway: number
}

const FRAME_MS = 1000 / 30
const AREA_PER_FLAKE = 16000
const MIN_FLAKES = 18
const MAX_FLAKES = 90
const SPRITE_SIZE = 32

function createSprite(color: string): HTMLCanvasElement {
  const sprite = document.createElement('canvas')
  sprite.width = SPRITE_SIZE
  sprite.height = SPRITE_SIZE
  const ctx = sprite.getContext('2d')
  if (!ctx) return sprite
  const half = SPRITE_SIZE / 2
  const glow = ctx.createRadialGradient(half, half, 0, half, half, half)
  glow.addColorStop(0, `rgb(${color} / 1)`)
  glow.addColorStop(0.35, `rgb(${color} / 0.75)`)
  glow.addColorStop(1, `rgb(${color} / 0)`)
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE)
  return sprite
}

export function startSnow(): () => void {
  const canvas = document.createElement('canvas')
  canvas.className = 'holiday-snow'
  canvas.setAttribute('aria-hidden', 'true')
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  document.body.prepend(canvas)

  let width = 0
  let height = 0
  let flakes: Flake[] = []
  let sprite = createSprite('255 255 255')
  let rafId = 0
  let last = 0

  const createFlake = (): Flake => ({
    x: Math.random() * width,
    y: Math.random() * height,
    depth: Math.random() ** 1.6,
    phase: Math.random() * Math.PI * 2,
    sway: 0.3 + Math.random() * 0.5
  })

  const recolor = () => {
    sprite = createSprite(getComputedStyle(canvas).getPropertyValue('--snow-color').trim())
  }

  const resize = () => {
    const nextWidth = window.innerWidth
    const nextHeight = window.innerHeight
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    if (width && height) {
      for (const flake of flakes) {
        flake.x *= nextWidth / width
        flake.y *= nextHeight / height
      }
    }
    width = nextWidth
    height = nextHeight
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    const count = Math.min(MAX_FLAKES, Math.max(MIN_FLAKES, Math.round((width * height) / AREA_PER_FLAKE)))
    flakes = flakes.slice(0, count)
    while (flakes.length < count) flakes.push(createFlake())
  }

  const draw = (now: number) => {
    rafId = requestAnimationFrame(draw)
    const elapsed = now - last
    if (elapsed < FRAME_MS - 1) return
    last = now
    const dt = Math.min(elapsed, 100) / 1000
    const wind = Math.sin(now / 9000) * 10
    ctx.clearRect(0, 0, width, height)
    for (const flake of flakes) {
      const size = 4 + flake.depth * 9
      flake.phase += flake.sway * dt
      flake.y += (14 + flake.depth * 34) * dt
      flake.x += (wind + Math.sin(flake.phase) * 12) * (0.4 + flake.depth * 0.6) * dt
      if (flake.y > height + size) {
        flake.y = -size
        flake.x = Math.random() * width
      }
      if (flake.x > width + size) flake.x = -size
      else if (flake.x < -size) flake.x = width + size
      ctx.globalAlpha = 0.35 + flake.depth * 0.55
      ctx.drawImage(sprite, flake.x - size / 2, flake.y - size / 2, size, size)
    }
  }

  const play = () => {
    cancelAnimationFrame(rafId)
    if (document.hidden) return
    last = performance.now()
    rafId = requestAnimationFrame(draw)
  }

  const themeObserver = new MutationObserver(recolor)
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', play)
  recolor()
  resize()
  play()

  return () => {
    cancelAnimationFrame(rafId)
    themeObserver.disconnect()
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', play)
    canvas.remove()
  }
}
