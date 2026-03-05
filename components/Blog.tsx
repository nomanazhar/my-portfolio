'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function Blog() {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.blog-card'),
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.section
      ref={ref}
      id="blog"
      className="section container"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">Latest Articles</h2>
      <div className="grid blog">
        <article className="card blog-card">
          <h3>Improve Core Web Vitals</h3>
          <p className="muted">Practical steps to speed up your site.</p>
          <a className="link" href="#">
            Read
          </a>
        </article>
        <article className="card blog-card">
          <h3>Design Systems 101</h3>
          <p className="muted">How to build consistent, scalable UIs.</p>
          <a className="link" href="#">
            Read
          </a>
        </article>
      </div>
    </motion.section>
  )
}
