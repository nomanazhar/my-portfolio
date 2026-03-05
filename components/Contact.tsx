'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function Contact() {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('input, textarea, button'),
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.section
      ref={ref}
      id="contact"
      className="section container"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">Contact</h2>
      <form className="contact" onSubmit={(e) => e.preventDefault()}>
        <div className="row">
          <input type="text" placeholder="Your name" aria-label="Your name" />
          <input type="email" placeholder="Email" aria-label="Email" />
        </div>
        <textarea rows={5} placeholder="Message" aria-label="Message"></textarea>
        <div className="row end">
          <button className="btn primary" type="submit">
            Send
          </button>
        </div>
      </form>
    </motion.section>
  )
}
