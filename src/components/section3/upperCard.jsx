import React from 'react'

const features = ['Personalised workout plans', 'Live trainer sessions', 'Progress tracking dashboard']

const UpperCard = () => {
  const scrollToPricing = () => {
    const pricing = document.getElementById('pricing')
    pricing?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className='flex flex-col md:flex-row justify-between items-center gap-16'>
      <div className='reveal-left flex-1'>
        <h3 className='font-display text-4xl text-white mb-5 leading-tight'>GET MORE WITH LOW COST ADVANCED FEATURES</h3>
        <p className='text-gray-500 leading-relaxed mb-8'>
          Access premium fitness tools at a fraction of the cost. Our platform delivers a full-stack training experience — from AI-powered programming to live coaching — designed to maximise your gains.
        </p>
        <div className='flex flex-col gap-3'>
          {features.map((f, i) => (
            <div key={i} className='feature-check'>{f}</div>
          ))}
        </div>
        <button
          onClick={scrollToPricing}
          className='btn-glow mt-10 px-7 py-3 bg-blue-500 text-white text-sm font-semibold rounded-full'
        >
          Explore Features →
        </button>
      </div>
      <div className='reveal-right flex-1 flex justify-center'>
        <div className='relative group'>
          <div className='absolute -inset-4 bg-blue-500/10 rounded-3xl blur-xl group-hover:bg-blue-500/20 transition-all duration-500'/>
          <img
            src="https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=600&q=80"
            alt="Features"
            className='relative w-96 h-80 object-cover rounded-3xl grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl'
          />
        </div>
      </div>
    </div>
  )
}

export default UpperCard
