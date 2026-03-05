'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { RiFacebookCircleFill, RiTwitterXLine, RiLinkedinFill, RiGithubLine, RiCircleFill, RiDownloadLine } from '@remixicon/react'
import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.footer-inner, .socials a'),
      { y: 8, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.footer
      ref={ref}
      className="site-footer"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container footer-inner">
        <span>©{currentYear} <strong>NOMAN AZHAR</strong></span>
        <div className="socials">
          <Link target='_blank' href="https://github.com/nomanazhar">Github</Link>
          <Link  target='_blank' href="https://www.linkedin.com/in/noman-azhar-01a620248/">Linkedin</Link>
        </div>
      </div>
    </motion.footer>
  )
}
