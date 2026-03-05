'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function FAQ() {
  useEffect(() => {
    const acc = document.getElementById('faq-acc')
    if (acc) {
      acc.addEventListener('click', function (e: Event) {
        const target = e.target as HTMLElement
        if (target.tagName === 'SUMMARY') {
          const item = target.parentElement
          if (item && acc) {
            for (const d of acc.querySelectorAll('details')) {
              if (d !== item) d.removeAttribute('open')
            }
          }
        }
      })
    }
  }, [])

  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.acc-item'),
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.section
      ref={ref}
      id="faq"
      className="section container"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">FAQ</h2>
      <div className="accordion" id="faq-acc">
        <details className="acc-item">
          <summary>What services do you offer?</summary>
          <div className="acc-panel">
            UI development, landing pages, performance optimization, and audits.
          </div>
        </details>
        <details className="acc-item">
          <summary>What is your typical timeline?</summary>
          <div className="acc-panel">
            1–3 weeks for small projects, 4–8 weeks for larger engagements.
          </div>
        </details>
        <details className="acc-item">
          <summary>Do you provide maintenance?</summary>
          <div className="acc-panel">
            Yes, ongoing support and iteration plans are available.
          </div>
        </details>
      </div>
    </motion.section>
  )
}
