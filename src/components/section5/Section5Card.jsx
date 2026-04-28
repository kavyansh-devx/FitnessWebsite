import React from 'react'
import { ArrowUpRight } from 'lucide-react'

const Section5Card = ({ plan, popular }) => {
  const startPlan = () => {
    window.location.href = `mailto:hello@trainingclub.fit?subject=${encodeURIComponent(`Start ${plan.plan}`)}`
  }

  return (
    <div
      className={`card-lift flex-1 max-w-xs p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 ${
        popular ? 'pricing-popular' : ''
      }`}
      style={popular ? {} : { background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      <div>
        <p className='text-gray-400 text-xs font-semibold uppercase tracking-widest mb-2'>{plan.plan}</p>
        <div className='flex items-end gap-1 mb-6'>
          <span className={`font-display text-5xl ${popular ? 'text-blue-400' : 'text-white'}`}>{plan.price}</span>
          <span className='text-gray-500 text-sm mb-2'>/month</span>
        </div>
        <div className='w-full h-px mb-6' style={{background:'var(--border)'}}/>
        <ul className='flex flex-col gap-3'>
          {[plan.feature1, plan.feature2, plan.feature3, plan.feature4].map((f, i) => (
            <li key={i} className='feature-check'>{f}</li>
          ))}
        </ul>
      </div>

      <div className='flex items-center gap-3 mt-8'>
        <button
          onClick={startPlan}
          className={`btn-glow flex-1 py-3 rounded-full text-sm font-semibold transition-all ${
            popular
              ? 'bg-blue-500 text-white'
              : 'bg-white text-black hover:bg-gray-100'
          }`}
        >
          Join Now
        </button>
        <button
          onClick={startPlan}
          aria-label={`Start ${plan.plan}`}
          className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
            popular
              ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500 hover:text-white'
              : 'bg-black text-white hover:bg-gray-800'
          }`}
        >
          <ArrowUpRight size={16}/>
        </button>
      </div>
    </div>
  )
}

export default Section5Card
