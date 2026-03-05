'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function Testimonials() {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.quote'),
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.section
      ref={ref}
      id="testimonials"
      className="section container"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">Testimonials</h2>
      <div className="grid testimonials">
        <blockquote className="quote">
          <p>&ldquo;Delivered beyond expectations — fast, clean, and accessible.&rdquo;</p>
          <footer>— Client A</footer>
        </blockquote>
        <blockquote className="quote">
          <p>&ldquo;A joy to work with. Great communication and thoughtful UX.&rdquo;</p>
          <footer>— Client B</footer>
        </blockquote>
      </div>
    </motion.section>
  )
}
