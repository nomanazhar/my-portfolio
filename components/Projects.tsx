'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { projectsData } from '../data/projectsData'

export default function Projects() {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.card'),
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' }
    )
  }, [])

  return (
    <motion.section
      ref={ref}
      id="projects"
      className="section container"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">Featured Projects</h2>
      <div className="grid projects">
        {projectsData.map((project, idx) => (
          <motion.article
            className="card project-card"
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch' }}
          >
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column',gap:'12px', justifyContent: 'center' }}>
              {/* <div className="card-media">{project.media}</div> */}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {/* <a className="link" href={project.link} target="_blank" rel="noopener">
                {project.linkLabel}
              </a> */}
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {project.image && (
                <motion.img
                  src={project.image}
                  alt={project.title}
                  style={{ maxWidth: '100%', maxHeight: 320, borderRadius: 8 }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.08 }}
                />
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
