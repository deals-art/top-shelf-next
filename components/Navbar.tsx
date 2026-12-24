'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Reset the menu when the viewport crosses into the desktop layout (matches the
  // 768px breakpoint in globals.css), so it doesn't reappear when narrowed again.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e: MediaQueryListEvent) => { if (e.matches) setMobileOpen(false) }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        document.getElementById('nav-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const close = () => setMobileOpen(false)

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <div className="nav-inner">
        <a href="#" className="logo" aria-label="Top Shelf Acquisitions">
          <img src="/logo-script.png" alt="Top Shelf Acquisitions" className="logo-img" />
        </a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#what-we-buy">What We Buy</a></li>
          <li><a href="#portfolio">Track Record</a></li>
          <li><a href="#contact" className="nav-cta">Get An Offer</a></li>
        </ul>
        <button
          id="nav-toggle"
          type="button"
          className="hamburger"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen(v => !v)}
        >
          <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        <a href="#about" onClick={close}>About</a>
        <a href="#what-we-buy" onClick={close}>What We Buy</a>
        <a href="#portfolio" onClick={close}>Track Record</a>
        <a href="#contact" onClick={close}>Get An Offer</a>
      </div>
    </nav>
  )
}
