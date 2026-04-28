import React, { useEffect, useRef } from 'react'
import { Apple, Play } from 'lucide-react'

const Section6 = () => {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.15 })
    ref.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className='relative w-full overflow-hidden py-24'
      style={{background: 'var(--surface)'}}
    >
      {/* BG image */}
      <div className='absolute inset-0'>
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=60"
          alt=""
          className='w-full h-full object-cover opacity-10'
        />
        <div className='absolute inset-0 bg-gradient-to-r from-[var(--surface)] via-[var(--surface)]/80 to-transparent'/>
      </div>

      {/* Glow blob */}
      <div className='absolute right-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none'/>

      <div className='relative z-10 max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center gap-16'>
        {/* Text */}
        <div className='flex-1'>
          <div className='reveal mb-4'>
            <span className='section-label'><span className='w-1.5 h-1.5 bg-blue-400 rounded-full'/>Mobile App</span>
          </div>
          <h2 className='reveal font-display text-5xl md:text-6xl text-white mb-6 leading-tight delay-1'>
            DOWNLOAD THE APP<br/>GET MORE BENEFITS
          </h2>
          <p className='reveal text-gray-500 text-base leading-relaxed mb-10 max-w-md delay-2'>
            Take your training anywhere. Track workouts, connect with trainers, and stream live classes — all from your pocket. Available on iOS and Android.
          </p>
          <div className='reveal flex flex-wrap gap-4 delay-3'>
            <a
              href='https://www.apple.com/app-store/'
              target='_blank'
              rel='noreferrer'
              className='btn-glow flex items-center gap-3 px-6 py-3.5 bg-white text-black rounded-2xl font-semibold text-sm hover:bg-gray-100 transition-all'
            >
              <Apple size={20}/>
              <div className='text-left'>
                <div className='text-xs text-gray-500 leading-none'>Download on the</div>
                <div className='text-sm font-bold leading-tight'>App Store</div>
              </div>
            </a>
            <a
              href='https://play.google.com/store/apps'
              target='_blank'
              rel='noreferrer'
              className='btn-glow flex items-center gap-3 px-6 py-3.5 rounded-2xl font-semibold text-sm text-white transition-all'
              style={{background:'var(--surface2)', border:'1px solid var(--border)'}}
            >
              <Play size={18} className='text-blue-400'/>
              <div className='text-left'>
                <div className='text-xs text-gray-500 leading-none'>Get it on</div>
                <div className='text-sm font-bold leading-tight'>Google Play</div>
              </div>
            </a>
          </div>

          {/* Rating */}
          <div className='reveal flex items-center gap-4 mt-8 delay-4'>
            <div className='flex -space-x-2'>
              {['?w=40','?w=41','?w=42'].map((q,i) => (
                <img key={i} src={`https://i.pravatar.cc/36?img=${10+i}`} alt=""
                  className='w-9 h-9 rounded-full border-2 border-[var(--surface)] object-cover'/>
              ))}
            </div>
            <div>
              <div className='flex gap-0.5 mb-0.5'>
                {[...Array(5)].map((_,i) => (
                  <span key={i} className='text-yellow-400 text-xs'>★</span>
                ))}
              </div>
              <span className='text-gray-500 text-xs'>4.9 · 12k+ reviews</span>
            </div>
          </div>
        </div>

        {/* Phone mockup */}
        <div className='reveal-right flex-1 flex justify-center delay-2'>
          <div className='relative animate-float'>
            <div
              className='w-56 h-[460px] rounded-[40px] overflow-hidden shadow-2xl animate-pulse-glow'
              style={{border:'2px solid rgba(255,255,255,0.12)'}}
            >
              <img
                src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400&q=80"
                alt="App"
                className='w-full h-full object-cover'
              />
              <div className='absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 rounded-[40px]'/>
              <div className='absolute bottom-6 left-4 right-4'>
                <div className='glass rounded-2xl p-3 text-center'>
                  <p className='text-white text-xs font-semibold'>Today's Workout</p>
                  <p className='text-blue-400 text-xs mt-0.5'>Upper Body · 45 min</p>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div
              className='absolute -right-8 top-16 glass rounded-2xl p-3 text-white text-center shadow-xl'
              style={{minWidth:'100px'}}
            >
              <div className='text-2xl font-bold text-blue-400'>98%</div>
              <div className='text-xs text-gray-400'>Satisfaction</div>
            </div>
            <div
              className='absolute -left-8 bottom-24 glass rounded-2xl p-3 text-white shadow-xl'
              style={{minWidth:'100px'}}
            >
              <div className='text-2xl font-bold text-emerald-400'>120+</div>
              <div className='text-xs text-gray-400'>Workouts</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section6
