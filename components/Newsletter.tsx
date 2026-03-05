'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function Newsletter() {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.newsletter, .section-title'),
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.section
      ref={ref}
      id="newsletter"
      className="section container"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="cta-box">
        <h2 className="section-title">Stay in the loop</h2>
        <p className="muted">Occasional updates about articles and projects. No spam.</p>
        <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your email" aria-label="Your email" />
          <button className="btn primary" type="submit">
            Subscribe
          </button>
        </form>
      </div>
    </motion.section>
  )
}
