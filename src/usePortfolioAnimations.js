import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const REVEAL_GROUPS = [
  { section: '#about', selector: '#about [data-scroll-reveal]', stagger: 0.1 },
  { section: '#skills', selector: '#skills [data-scroll-reveal]', stagger: 0.075 },
  { section: '#experience', selector: '#experience [data-scroll-reveal]', stagger: 0.11 },
  { section: '#projects', selector: '#projects [data-scroll-reveal]', stagger: 0.12 },
  { section: '#achievements', selector: '#achievements [data-scroll-reveal]', stagger: 0.08 },
  { section: '#certifications', selector: '#certifications [data-scroll-reveal]', stagger: 0.07 },
  { section: '#contact', selector: '#contact [data-scroll-reveal]', stagger: 0.1 },
]

export default function usePortfolioAnimations(rootRef, backgroundState) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const media = gsap.matchMedia()
    media.add({
      reduceMotion: '(prefers-reduced-motion: reduce)',
      finePointer: '(hover: hover) and (pointer: fine)',
    }, ({ conditions }) => {
      if (conditions.reduceMotion) return undefined

      const heroCopy = root.querySelector('.hero-copy')
      const heroVisual = root.querySelector('.hero-visual')
      if (heroCopy) {
        gsap.fromTo(heroCopy, { y: 28 }, { y: 0, duration: 0.85, ease: 'power3.out' })
        gsap.to(heroCopy, {
          autoAlpha: 0.22,
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      }
      if (heroVisual) {
        gsap.fromTo(heroVisual, { y: 20, scale: 0.985 }, { y: 0, scale: 1, duration: 0.95, delay: 0.08, ease: 'power3.out' })
        gsap.to(heroVisual, {
          autoAlpha: 0.4,
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      }

      REVEAL_GROUPS.forEach(({ section, selector, stagger }) => {
        const trigger = root.querySelector(section)
        const targets = gsap.utils.toArray(selector, root)
        if (!trigger || targets.length === 0) return

        gsap.fromTo(targets,
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger,
            ease: 'power2.out',
            scrollTrigger: {
              trigger,
              start: 'top 84%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
            },
          },
        )
      })

      const ambientLayer = document.querySelector('.ambient-scroll-layer')
      if (ambientLayer) {
        gsap.to(ambientLayer, {
          xPercent: 2,
          yPercent: -2,
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          },
        })
      }

      gsap.to(backgroundState.current, {
        far: -14,
        mid: -32,
        near: -58,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      })

      const removeTiltListeners = []
      if (conditions.finePointer) {
        root.querySelectorAll('.project-card').forEach((card) => {
          gsap.set(card, { transformPerspective: 1000 })
          const rotateX = gsap.quickTo(card, 'rotationX', { duration: 0.45, ease: 'power2.out' })
          const rotateY = gsap.quickTo(card, 'rotationY', { duration: 0.45, ease: 'power2.out' })
          const depth = gsap.quickTo(card, 'z', { duration: 0.45, ease: 'power2.out' })
          const onPointerMove = (event) => {
            if (event.pointerType !== 'mouse') return
            const bounds = card.getBoundingClientRect()
            const x = (event.clientX - bounds.left) / bounds.width
            const y = (event.clientY - bounds.top) / bounds.height
            rotateX((0.5 - y) * 3.2)
            rotateY((x - 0.5) * 3.6)
            depth(5)
          }
          const onPointerLeave = () => {
            rotateX(0)
            rotateY(0)
            depth(0)
          }

          card.addEventListener('pointermove', onPointerMove, { passive: true })
          card.addEventListener('pointerleave', onPointerLeave)
          removeTiltListeners.push(() => {
            card.removeEventListener('pointermove', onPointerMove)
            card.removeEventListener('pointerleave', onPointerLeave)
          })
        })
      }

      ScrollTrigger.refresh()
      return () => removeTiltListeners.forEach((removeListener) => removeListener())
    })

    return () => media.revert()
  }, [rootRef, backgroundState])
}
