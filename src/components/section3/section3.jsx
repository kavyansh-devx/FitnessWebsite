import React, { useEffect, useRef } from 'react'
import UpperCard from './upperCard'
import LowerCard from './lowerCard'

const Section3 = () => {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.12 })
    ref.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className='w-full py-24 max-w-7xl mx-auto px-8'>
      <div className='reveal text-center mb-4'>
        <span className='section-label'><span className='w-1.5 h-1.5 bg-blue-400 rounded-full'/>Why Choose Us</span>
      </div>
      <h2 className='reveal font-display text-5xl text-white text-center mb-20 delay-1'>ADVANCED FEATURES, LOW COST</h2>
      <div className='flex flex-col gap-24'>
        <UpperCard />
        <LowerCard />
      </div>
    </div>
  )
}

export default Section3
