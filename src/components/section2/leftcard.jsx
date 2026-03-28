import React from 'react'

const LeftCard = () => {
  return (
    <div className='relative group'>
      <div className='overflow-hidden rounded-2xl w-72 h-96'>
        <img
          src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80"
          alt="Muscle Max"
          className='w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-2xl'/>
      </div>
      {/* Floating card */}
      <div
        className='animate-float absolute -bottom-6 -right-6 w-52 p-4 rounded-2xl text-white rotate-2 shadow-xl'
        style={{background:'var(--surface2)', border:'1px solid var(--border)'}}
      >
        <div className='flex items-center gap-2 mb-2'>
          <div className='w-2 h-2 bg-blue-400 rounded-full animate-pulse'/>
          <span className='text-xs text-gray-400 font-medium uppercase tracking-wider'>Muscle Max</span>
        </div>
        <p className='text-gray-400 text-xs leading-relaxed'>Build strength & power with our elite resistance training program.</p>
      </div>
    </div>
  )
}

export default LeftCard
