import { useEffect, useRef } from "react"

function StarsBackground({ starCount = 180 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = canvas.parentElement
    const ctx = canvas.getContext("2d")

    let width = 0
    let height = 0
    let stars = []
    let animationId

    function resizeCanvas() {
      width = container.clientWidth
      height = container.clientHeight

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = width * pixelRatio
      canvas.height = height * pixelRatio

      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      createStars()
    }

    function createStars() {
      stars = []

      for (let i = 0; i < starCount; i++) {
        const isPurple = Math.random() > 0.72

        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,

          radius: Math.random() * 1.25 + 0.35,

          baseAlpha: Math.random() * 0.45 + 0.25,

          twinkleSpeed:
            Math.random() * 0.012 + 0.003,

          phase:
            Math.random() * Math.PI * 2,

          driftX:
            (Math.random() - 0.5) * 0.08,

          driftY:
            (Math.random() - 0.5) * 0.08,

          color: isPurple
            ? "139, 124, 255"
            : "255, 255, 255"
        })
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height)

      for (const star of stars) {

        star.phase += star.twinkleSpeed

        const twinkle =
          Math.sin(star.phase) * 0.18

        const alpha =
          Math.max(
            0.08,
            star.baseAlpha + twinkle
          )

        star.x += star.driftX
        star.y += star.driftY

        if (star.x < 0) {
          star.x = width
        }

        if (star.x > width) {
          star.x = 0
        }

        if (star.y < 0) {
          star.y = height
        }

        if (star.y > height) {
          star.y = 0
        }

        ctx.beginPath()

        ctx.arc(
          star.x,
          star.y,
          star.radius,
          0,
          Math.PI * 2
        )

        ctx.fillStyle =
          `rgba(${star.color}, ${alpha})`

        ctx.fill()
      }

      animationId =
        requestAnimationFrame(animate)
    }

    const resizeObserver =
      new ResizeObserver(resizeCanvas)

    resizeObserver.observe(container)

    resizeCanvas()
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      resizeObserver.disconnect()
    }
  }, [starCount])

  return (
    <canvas
      ref={canvasRef}
      className="stars-background"
      aria-hidden="true"
    />
  )
}

export default StarsBackground