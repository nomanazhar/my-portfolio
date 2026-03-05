'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import {RiLinkedinFill, RiGithubLine} from '@remixicon/react'

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!ref.current) return
    const elems = ref.current.querySelectorAll('.hero-content > *')
    gsap.fromTo(
      elems,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
    gsap.fromTo(
      ref.current.querySelector('.blob'),
      { scale: 0.98, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.9, delay: 0.12, ease: 'power3.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.section
      ref={ref}
      className="hero container"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="hero-content">
        <h1>
          Hi, I&apos;m <span className="accent">NOMAN AZHAR</span>
        </h1>
        <p className="subtitle">
          Full-stack Web Developer crafting scalable,conversion-driven web experiences.
        </p>
        <div className="cta">
          <Link className="btn primary" href="#projects">
            View Projects
          </Link>
          <button className="icon-btn">
            <Link target='_blank' href="https://github.com/nomanazhar"><RiGithubLine size={25} /></Link>
          </button>
          <button className="icon-btn">
            <Link  target='_blank' href="https://www.linkedin.com/in/noman-azhar-01a620248/"><RiLinkedinFill size={25} /></Link>
          </button>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="profile-pic">
          <img
            src="/images/new-image.jpg"
            alt="Profile"
          />
        </div>
        <div className="blob">
          <img
                  src="/images/projects/Gemini_Generated_mine-bg.png"
                  alt=""
                  style={{ maxWidth: '100%', maxHeight: 320, borderRadius: 8 }}
          />
        </div>
      </div>
    </motion.section>
  )
}
