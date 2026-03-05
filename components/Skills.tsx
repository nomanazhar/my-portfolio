'use client'

import { useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function Skills() {
	const skills = [
		'Redis','Redux','Docker','JavaScript','TypeScript',
		'Supabase','PostgreSQL','MySQL','React','Next.js',
		'Git','MongoDB','Node.js','Tailwind CSS','Framer Motion',
    'GSAP','Animations',
	]
	const firstLen = skills.length

	// refs
	const containerRef = useRef<HTMLDivElement | null>(null)
	const trackRef = useRef<HTMLDivElement | null>(null)
	// store last manual offset to allow prev/next arithmetic
	const offsetRef = useRef(0)

	// helper: parse computed translateX (returns positive offset in px)
	const getCurrentOffset = useCallback(() => {
		const track = trackRef.current
		if (!track) return 0
		const style = window.getComputedStyle(track)
		const transform = style.transform
		if (!transform || transform === 'none') return 0
		const m = transform.match(/matrix\\(([-\\d\\.e]+),\\s*([-\\d\\.e]+),\\s*([-\\d\\.e]+),\\s*([-\\d\\.e]+),\\s*([-\\d\\.e]+),\\s*([-\\d\\.e]+)\\)/)
		if (m) {
			const tx = parseFloat(m[5])
			return Math.abs(tx) // tx is negative when moved left
		}
		return 0
	}, [])

	// compute single-set width (half of track.scrollWidth)
	const getSingleWidth = useCallback(() => {
		const track = trackRef.current
		return track ? track.scrollWidth / 2 : 0
	}, [])

	// pause CSS animation and prepare manual control
	const pauseMarquee = useCallback(() => {
		const track = trackRef.current
		if (!track) return
		// capture current computed transform and lock it so scrub starts from visual position
		const current = getCurrentOffset()
		offsetRef.current = current
		track.style.animationPlayState = 'paused'
		track.style.willChange = 'transform'
		// set transform to exact px position to avoid jump
		track.style.transform = `translateX(${-current}px)`
	}, [getCurrentOffset])

	// resume marquee (remove manual transform so CSS animation continues)
	const resumeMarquee = useCallback(() => {
		const track = trackRef.current
		if (!track) return
		// clear inline transform and resume animation — CSS animation will continue from its own timeline
		track.style.transform = ''
		track.style.animationPlayState = 'running'
		track.style.willChange = ''
	}, [])

	// scrub based on pointer position within container
	const onPointerMove = useCallback((e: PointerEvent) => {
		const container = containerRef.current
		const track = trackRef.current
		if (!container || !track) return
		const rect = container.getBoundingClientRect()
		const x = e.clientX - rect.left
		const ratio = Math.max(0, Math.min(1, x / rect.width))
		const singleWidth = getSingleWidth()
		// compute target offset within [0, singleWidth)
		const target = Math.round(ratio * singleWidth)
		offsetRef.current = target
		track.style.transform = `translateX(${-target}px)`
	}, [getSingleWidth])

	// pointer handlers
	useEffect(() => {
		const container = containerRef.current
		if (!container) return
		const handleEnter = () => pauseMarquee()
		const handleLeave = () => resumeMarquee()
		const handleMove = (ev: PointerEvent) => onPointerMove(ev)
		container.addEventListener('pointerenter', handleEnter)
		container.addEventListener('pointerleave', handleLeave)
		container.addEventListener('pointermove', handleMove)
		return () => {
			container.removeEventListener('pointerenter', handleEnter)
			container.removeEventListener('pointerleave', handleLeave)
			container.removeEventListener('pointermove', handleMove)
		}
	}, [pauseMarquee, resumeMarquee, onPointerMove])

	// prev / next control: animate by one item
	const moveByItems = useCallback((direction: 1 | -1) => {
		const track = trackRef.current
		if (!track) return
		const singleWidth = getSingleWidth()
		if (!singleWidth) return
		// find item width (approx first element)
		const firstItem = track.querySelector<HTMLElement>('.chip')
		const gap = 10 // matches CSS gap
		const itemWidth = firstItem ? Math.ceil(firstItem.offsetWidth + gap) : 120
		// next offset (positive)
		let next = offsetRef.current + direction * itemWidth
		// wrap
		if (next < 0) next += singleWidth
		if (next >= singleWidth) next = next % singleWidth
		offsetRef.current = next

		// animate to position and then resume marquee
		// pause CSS animation first to take control
		track.style.animationPlayState = 'paused'
		gsap.killTweensOf(track)
		gsap.to(track, {
			duration: 0.45,
			ease: 'power2.out',
			x: -next,
			force3D: true,
			onUpdate: () => {
				// keep inline transform in px (GSAP writes transform)
			},
			onComplete: () => {
				// keep the inline transform for visual continuity, then resume marquee after short delay
				setTimeout(() => {
					// clear GSAP'translate via style transform removal so CSS animation takes over
					track.style.transform = ''
					track.style.animationPlayState = 'running'
				}, 250)
			},
		})
	}, [getSingleWidth])

	// simple entrance reveal using GSAP (keep but clear props)
	useEffect(() => {
		const el = containerRef.current
		if (!el) return
		const items = el.querySelectorAll('.chip')
		gsap.fromTo(items, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.02, ease: 'power2.out', immediateRender: false, clearProps: 'opacity,transform' })
	}, [])

	return (
		<motion.section
			ref={containerRef}
			id="skills"
			className="section container"
			initial={false}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6 }}
		>
			<h2 className="section-title">Skills</h2>

			{/* marquee container */}
			<div className="skills-marquee" aria-label="Skills" ref={containerRef}>
				{/* track contains two copies for seamless loop */}
				<div className="marquee-track" role="list" ref={trackRef}>
					{skills.concat(skills).map((s, i) => (
						<button
							key={`${s}-${i}`}
							type="button"
							className="chip skill-btn"
							role="listitem"
							tabIndex={i < firstLen ? 0 : -1} // keep duplicates out of tab order
							aria-hidden={i < firstLen ? undefined : true}
						>
							{s}
						</button>
					))}
				</div>

				{/* Controls (Prev / Next) */}
				{/* <button
					className="skills-control prev"
					aria-label="Previous skills"
					onClick={() => moveByItems(-1)}
				>
				 ‹
				</button>
				<button
					className="skills-control next"
					aria-label="Next skills"
					onClick={() => moveByItems(1)}
				>
				 ›
				</button> */}
			</div>
		</motion.section>
	)
}
