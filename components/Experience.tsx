'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function Experience() {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.timeline li'),
      { x: -12, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.section
      ref={ref}
      id="experience"
      className="section container"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">Experience</h2>
      <ol className="timeline">
        <li>
          <div className="timeline-point"></div>
          <div className="timeline-card">
          <h3>Full-stack Web & Software Developer — THEWEBCONCEPT</h3>
            <span className="muted">2024(September) — 2025(October)</span>
            <p>Built responsive web-apps and softwares for startups across fintech & SaaS.</p>
          </div>
        </li>
        
      </ol>
    </motion.section>
  )
}
