import React, { useEffect, useRef } from 'react'
import LeftCard from './leftcard'
import MiddleCard from './middlecard'
import RightCard from './rightcard'

const Section2 = () => {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div id='experience' ref={ref} className='w-full py-24' style={{background: 'var(--surface)'}}>
      <div className='max-w-7xl mx-auto px-8'>
        <div className='reveal text-center mb-4'>
          <span className='section-label'><span className='w-1.5 h-1.5 bg-blue-400 rounded-full'/>Experience</span>
        </div>
        <h2 className='reveal font-display text-5xl md:text-6xl text-white text-center mb-16 delay-1'>
          DIVE INTO OUR DYNAMIC<br/>
          <span className='shimmer-text'>FITNESS EXPERIENCE</span>
        </h2>
        <div className='flex flex-col md:flex-row justify-center items-center gap-20'>
          <div className='reveal-left delay-2 w-full md:w-auto'><LeftCard /></div>
          <div className='reveal delay-3 w-full md:w-auto'><MiddleCard /></div>
          <div className='reveal-right delay-4 w-full md:w-auto'><RightCard /></div>
        </div>
      </div>
    </div>
  )
}

export default Section2
