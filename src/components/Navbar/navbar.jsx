import React, { useState, useEffect } from 'react'
import NavbarBG from './navbarBG'
import { Menu, X } from 'lucide-react'

const Navbar = () => {

  const smoothScroll = (targetY, duration = 800) => {
    const startY = window.scrollY
    const diff = targetY - startY
    let startTime = null

    const easeInOut = (t) => {
      return t < 0.5
        ? 2 * t * t
        : 1 - Math.pow(-2 * t + 2, 2) / 2
    }

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const time = timestamp - startTime
      const progress = Math.min(time / duration, 1)

      window.scrollTo(0, startY + diff * easeInOut(progress))

      if (time < duration) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('Home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      // Update active link based on scroll position
      const sections = ['Home', 'Program', 'Community', 'Pricing']
      for (const section of sections) {
        const el = document.getElementById(section.toLowerCase())
        if (el) {
          const { top, bottom } = el.getBoundingClientRect()
          if (top <= 100 && bottom >= 100) {
            setActiveLink(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (link) => {
    setActiveLink(link)
    setMenuOpen(false)

    if (link === 'Home') {
      smoothScroll(0)
      return
    }

    const el = document.getElementById(link.toLowerCase())
    if (el) {
      const offset = 80
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      smoothScroll(top, 900)
    }
  }

  const scrollToExperience = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const stats = [
    { value: '120+', label: 'Active Students' },
    { value: '250+', label: 'Online Classes' },
    { value: '50+', label: 'Expert Trainers' },
    { value: '98%', label: 'Success Rate' },
  ]

  const navLinks = ['Home', 'Program', 'Community', 'Pricing']

  return (
    <div className='relative'>
      {/* Sticky navbar */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-3 shadow-lg shadow-black/40' : 'bg-transparent py-5'
          }`}
      >
        <div className='max-w-7xl mx-auto px-8 flex justify-between items-center'>
          {/* Logo */}
          <div
            className='flex items-center gap-2 cursor-pointer'
            onClick={() => handleNavClick('Home')}
            role='button'
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleNavClick('Home')}
          >
            <span className='font-display text-2xl text-white tracking-widest'>TRAINING CLUB</span>
          </div>

          {/* Nav links */}
          <nav className='hidden md:flex gap-10 items-center'>
            {navLinks.map(link => (
              <button
                key={link}
                onClick={() => handleNavClick(link)}
                className={`nav-link bg-transparent text-sm font-medium cursor-pointer transition-colors duration-300 ${activeLink === link ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
              >
                {link}
                {/* Active underline indicator */}
                {activeLink === link && (
                  <span className='block h-px bg-blue-400 mt-0.5 rounded-full' />
                )}
              </button>
            ))}
          </nav>

          {/* Buttons */}
          <div className='hidden md:flex gap-3 items-center'>
            <button
              onClick={() => handleNavClick('Pricing')}
              className='px-5 py-2 border border-white/20 text-white text-sm font-medium rounded-full hover:border-white/50 transition-all duration-300'
            >
              Login
            </button>
            <button
              onClick={() => handleNavClick('Pricing')}
              className='btn-glow px-5 py-2 bg-blue-500 text-white text-sm font-semibold rounded-full'
            >
              Get Started →
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className='md:hidden text-white'
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className='md:hidden glass mt-2 mx-4 rounded-2xl p-6 flex flex-col gap-4'>
            {navLinks.map(link => (
              <button
                key={link}
                onClick={() => handleNavClick(link)}
                className={`bg-transparent text-left text-base font-medium cursor-pointer transition-colors ${activeLink === link ? 'text-white' : 'text-gray-300 hover:text-white'
                  }`}
              >
                {link}
              </button>
            ))}
            <div className='flex gap-3 pt-2'>
              <button onClick={() => handleNavClick('Pricing')} className='flex-1 py-2 border border-white/20 text-white text-sm rounded-full'>Login</button>
              <button onClick={() => handleNavClick('Pricing')} className='flex-1 py-2 bg-blue-500 text-white text-sm font-semibold rounded-full'>Get Started</button>
            </div>
          </div>
        )}
      </header>

      {/* Hero — acts as the "Home" section */}
      <section id='home' className='relative w-full h-screen min-h-[700px] flex flex-col justify-end pb-20'>
        <NavbarBG />

        <div className='absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10' />
        <div className='absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 via-transparent to-transparent z-10' />

        <div className='relative z-20 max-w-7xl mx-auto px-8 w-full'>
          <div className='mb-8'>
            <h1 className='font-display text-[clamp(52px,9vw,120px)] text-white leading-[0.9] mb-6 max-w-3xl'
              style={{ animation: 'fadeUp 0.7s 0.1s ease both', opacity: 0, animationFillMode: 'forwards' }}>
              ELEVATE<br />
              <span className='shimmer-text'>YOUR</span><br />
              FITNESS
            </h1>
            <p className='text-gray-400 text-lg max-w-md leading-relaxed'
              style={{ animation: 'fadeUp 0.7s 0.25s ease both', opacity: 0, animationFillMode: 'forwards' }}>
              Expert guidance, personalized programs, and a community that pushes you to be your best every single day.
            </p>
            <div className='flex flex-wrap gap-4 mt-8'
              style={{ animation: 'fadeUp 0.7s 0.4s ease both', opacity: 0, animationFillMode: 'forwards' }}>
              <button
                onClick={() => handleNavClick('Program')}
                className='btn-glow px-7 py-3.5 bg-blue-500 text-white font-semibold rounded-full text-sm'
              >
                Start Your Journey →
              </button>
              <button
                onClick={scrollToExperience}
                className='px-7 py-3.5 border border-white/20 text-white font-medium rounded-full text-sm hover:bg-white/5 transition-all'
              >
                Watch Demo
              </button>
            </div>
          </div>

          <div className='flex flex-wrap gap-8 pt-8 border-t border-white/10'
            style={{ animation: 'fadeUp 0.7s 0.55s ease both', opacity: 0, animationFillMode: 'forwards' }}>
            {stats.map((s, i) => (
              <div key={i}>
                <div className='font-display text-4xl text-white'>{s.value}</div>
                <div className='text-gray-500 text-xs font-medium uppercase tracking-wider mt-0.5'>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className='absolute bottom-8 right-10 z-20 flex flex-col items-center gap-2 opacity-40'
          style={{ animation: 'fadeIn 1s 1s ease both', opacity: 0, animationFillMode: 'forwards' }}>
          <span className='text-white text-xs font-medium tracking-[0.2em] rotate-90 mb-8'>SCROLL</span>
          <div className='w-px h-12 bg-gradient-to-b from-white to-transparent' />
        </div>
      </section>
    </div>
  )
}

export default Navbar
