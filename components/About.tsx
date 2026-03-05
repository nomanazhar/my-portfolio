'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function About() {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.avatar, p'),
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.section
      ref={ref}
      id="about"
      className="section container"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">About</h2>
      <div className="about">
        <Image 
          className="avatar" 
          src="https://avatars.githubusercontent.com/u/9919?s=200&v=4" 
          alt="Profile avatar"
          width={100}
          height={100}
        />
        <p>
          I specialize in building fast, accessible, and maintainable web interfaces. I enjoy
          design systems, micro‑animations, and turning complex problems into simple UIs.
        </p>
      </div>
    </motion.section>
  )
}
