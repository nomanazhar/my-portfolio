'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function Services() {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.card'),
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )

    // GSAP hover effect for card h3
    const cards = ref.current.querySelectorAll('.card')
    cards.forEach(card => {
      const h3 = card.querySelector('h3')
      if (!h3) return
      // Set default color to white
      h3.style.color = '#fff'
      const onEnter = () => {
        gsap.to(h3, {
          scale: 1.08,
          color: '#a259ff', // purplish color
          duration: 0.28,
          ease: 'power2.out'
        })
      }
      const onLeave = () => {
        gsap.to(h3, {
          scale: 1,
          color: '#fff', // revert to white
          duration: 0.22,
          ease: 'power2.in'
        })
      }
      card.addEventListener('mouseenter', onEnter)
      card.addEventListener('mouseleave', onLeave)
      // Cleanup
      return () => {
        card.removeEventListener('mouseenter', onEnter)
        card.removeEventListener('mouseleave', onLeave)
      }
    })
  }, [])

  return (
    <motion.section
      ref={ref}
      id="services"
      className="section container"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">Services</h2>
      <div className="grid services">
        
        <article className="card">
          <h3>Website Development</h3>
          <p>Full-stack websites built with clean architecture, high reliability, and modern UX — ship faster, scale easier, and look world-class.</p>
        </article>
        <article className="card">
          <h3>Software Development</h3>
          <p>End-to-end Software development with smooth flows, intuitive interfaces, and performance tuned for real-world users, not theory.”</p>
        </article>
        <article className="card">
          <h3>n8n Workflows</h3>
          <p>Automated workflows that cut manual work, eliminate bottlenecks, and streamline operations — build once, scale forever.</p>
        </article>
      </div>
    </motion.section>
  )
}
