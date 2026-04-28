import React, { useEffect, useRef } from 'react'
import Section1Card from './section1Card'
import CardData from './CardData.jsx'

const Section1 = () => {
  const ref = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.15 })
    const el = ref.current
    if (el) {
      el.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el))
    }
    return () => observer.disconnect()
  }, [])

  const scrollPrograms = () => {
    cardsRef.current?.scrollBy({ left: 360, behavior: 'smooth' })
  }

  return (
    <section id="program">
    <div ref={ref} className='w-full py-20 px-8 max-w-7xl mx-auto'>
      <div className='reveal mb-3'>
        <span className='section-label'><span className='w-1.5 h-1.5 bg-blue-400 rounded-full' />Our Programs</span>
      </div>
      <div className='flex justify-between items-end mb-10'>
        <h1 className='reveal font-display text-5xl text-white delay-1'>EXPLORE OUR PROGRAMS</h1>
        <button
          onClick={scrollPrograms}
          className='reveal bg-transparent text-gray-500 text-sm cursor-pointer hover:text-blue-400 transition-colors delay-2'
        >
          View All →
        </button>
      </div>
      <div
        ref={cardsRef}
        className='reveal delay-3 flex flex-row overflow-x-auto gap-5 no-scrollbar pb-4 pt-10'
        onWheel={(e) => {
          e.preventDefault();
          e.currentTarget.scrollLeft += e.deltaY;
        }}
      >
        {CardData.map((item, index) => (
          <Section1Card key={index} title={item.title} description={item.description} index={index} />
        ))}
      </div>
    </div>
    </section>
  )
}

export default Section1
