import React from 'react'

const metrics = [
  { label: 'Strength Score', value: 87, color: '#3b82f6' },
  { label: 'Cardio Level',   value: 72, color: '#10b981' },
  { label: 'Flexibility',    value: 60, color: '#f59e0b' },
]

const LowerCard = () => {
  return (
    <div className='flex flex-col md:flex-row-reverse justify-between items-center gap-16'>
      <div className='reveal-right flex-1'>
        <h3 className='font-display text-4xl text-white mb-5 leading-tight'>SMART WORKOUT AND HEALTH METRICS</h3>
        <p className='text-gray-500 leading-relaxed mb-8'>
          Track every rep, every heartbeat, every milestone. Our intelligent metrics system adapts to your performance and helps you break through plateaus with data-backed insights.
        </p>
        <div className='flex flex-col gap-5'>
          {metrics.map((m, i) => (
            <div key={i}>
              <div className='flex justify-between mb-1.5'>
                <span className='text-gray-400 text-sm font-medium'>{m.label}</span>
                <span className='text-white text-sm font-semibold'>{m.value}%</span>
              </div>
              <div className='h-1.5 w-full rounded-full' style={{background:'var(--border)'}}>
                <div
                  className='h-1.5 rounded-full transition-all duration-1000'
                  style={{width: `${m.value}%`, background: m.color}}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className='reveal-left flex-1 flex justify-center'>
        <div className='relative group'>
          <div className='absolute -inset-4 bg-emerald-500/10 rounded-3xl blur-xl group-hover:bg-emerald-500/20 transition-all duration-500'/>
          <img
            src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=600&q=80"
            alt="Health Metrics"
            className='relative w-96 h-80 object-cover rounded-3xl grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl'
          />
        </div>
      </div>
    </div>
  )
}

export default LowerCard
