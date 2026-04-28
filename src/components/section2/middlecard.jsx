import React from 'react'
import { HeartPulse, Flame } from 'lucide-react'

const StatCard = ({ icon: MetricIcon, label, value, color, animated }) => (
  <div
    className='w-45 p-5 rounded-2xl flex flex-col gap-2'
    style={{background:'var(--surface2)', border:'1px solid var(--border)'}}
  >
    <div className='w-10 h-10 rounded-xl flex items-center justify-center' style={{background: `${color}18`}}>
      {React.createElement(MetricIcon, {
        size: 18,
        style: { color },
        className: animated ? 'animate-bpm' : '',
      })}
    </div>
    <span className='text-gray-500 text-xs uppercase tracking-wider font-medium'>{label}</span>
    <span className='text-white text-2xl font-bold'>{value}</span>
    {/* Mini bar */}
    <div className='h-1 w-full rounded-full' style={{background:'var(--border)'}}>
      <div className='h-1 rounded-full transition-all duration-1000' style={{width:'72%', background: color}}/>
    </div>
  </div>
)

const MiddleCard = () => {
  return (
    <div className='flex flex-col gap-5 items-center py-8'>
      <StatCard icon={HeartPulse} label="Heart Rate" value="124 BPM" color="#ef4444" animated />
      <div
        className='w-44 p-5 rounded-2xl'
        style={{background:'rgba(59,130,246,0.08)', border:'1px solid rgba(59,130,246,0.2)'}}
      >
        <div className='text-center'>
          <div className='text-blue-400 text-xs uppercase tracking-wider font-medium mb-2'>Today's Goal</div>
          <div className='relative w-20 h-20 mx-auto mb-3'>
            <svg className='w-full h-full -rotate-90' viewBox='0 0 36 36'>
              <circle cx='18' cy='18' r='15.9' fill='none' stroke='var(--border)' strokeWidth='2'/>
              <circle cx='18' cy='18' r='15.9' fill='none' stroke='#3b82f6' strokeWidth='2'
                strokeDasharray='75 100' strokeLinecap='round'/>
            </svg>
            <div className='absolute inset-0 flex items-center justify-center'>
              <span className='text-white font-bold text-lg'>75%</span>
            </div>
          </div>
          <div className='text-gray-400 text-xs'>520 / 700 kcal</div>
        </div>
      </div>
      <StatCard icon={Flame} label="Calories Burned" value="520 kcal" color="#f97316" />
    </div>
  )
}

export default MiddleCard
