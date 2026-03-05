'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function Header() {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current,
      { y: -12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
    gsap.fromTo(
      ref.current.querySelectorAll('.nav-links li'),
      { y: -6, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, delay: 0.08, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.header
      ref={ref}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="site-header"
    >
      <nav className="nav container">
        <Link href="/" className="logo">
          MyPortfolio
        </Link>
        <ul className="nav-links">
          <li><a href="#skills">Skills</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><Link href="/resume">Resume</Link></li>
          {/* <li><a href="#testimonials">Testimonials</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#faq">FAQ</a></li> */}
          {/* <li><a href="#contact">Contact</a></li> */}
        </ul>
      </nav>
    </motion.header>
  )
}
