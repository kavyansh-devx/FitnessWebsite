import React, { useEffect, useRef } from 'react'
import Section5Card from './Section5Card'
import pricingPlans from './planData'

const Section5 = () => {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="pricing">
    <div ref={ref} className='w-full py-24 max-w-7xl mx-auto px-8'>
      <div className='reveal text-center mb-3'>
        <span className='section-label'><span className='w-1.5 h-1.5 bg-blue-400 rounded-full'/>Pricing</span>
      </div>
      <h2 className='reveal font-display text-5xl text-white text-center mb-4 delay-1'>CHOOSE YOUR PLAN</h2>
      <p className='reveal text-gray-500 text-center text-base mb-16 delay-2'>No hidden fees. Cancel anytime. Start free for 7 days.</p>
      <div className='reveal delay-3 flex flex-col md:flex-row gap-6 justify-center items-stretch'>
        {pricingPlans.map((plan, index) => (
          <Section5Card key={index} plan={plan} popular={index === 1} />
        ))}
      </div>
    </div>
    </section>
  )
}

export default Section5
