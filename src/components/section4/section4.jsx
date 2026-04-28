import React, { useEffect, useRef } from 'react'
import Card from './Section4CardData'
import Trainers from './carddata'

const Section4 = () => {
  const ref = useRef(null)
  const trainersRef = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollTrainers = () => {
    trainersRef.current?.scrollBy({ left: 360, behavior: 'smooth' })
  }

  return (
    <section id="community">
      <div ref={ref} className='w-full py-24' style={{ background: 'var(--surface)' }}>
        <div className='max-w-7xl mx-auto px-8'>
          <div className='reveal mb-3'>
            <span className='section-label'><span className='w-1.5 h-1.5 bg-blue-400 rounded-full' />Our Team</span>
          </div>
          <div className='flex justify-between items-end mb-12'>
            <h2 className='reveal font-display text-5xl text-white delay-1'>
              MEET OUR<br />
              <span className='shimmer-text'>EXPERT TRAINERS</span>
            </h2>
            <button
              onClick={scrollTrainers}
              className='reveal bg-transparent text-gray-500 text-sm cursor-pointer hover:text-blue-400 transition-colors delay-2'
            >
              View All Trainers →
            </button>
          </div>
          <div
            ref={trainersRef}
            className='reveal delay-3 flex flex-row gap-6 overflow-x-auto no-scrollbar pb-4 pt-5'
            onWheel={(e) => {
              e.preventDefault();
              e.currentTarget.scrollLeft += e.deltaY;
            }}
          >
            {Trainers.map((trainer, index) => (
              <Card key={index} name={trainer.name} img={trainer.img} role={trainer.role} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Section4
