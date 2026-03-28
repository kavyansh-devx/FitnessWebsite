import React from 'react'
import { Zap, Flame, Dumbbell, TrendingUp, Move, Activity } from 'lucide-react'

const icons = [Zap, Flame, Dumbbell, TrendingUp, Move, Activity]
const accents = ['#3b82f6','#f97316','#8b5cf6','#10b981','#ec4899','#f59e0b']

const Section1Card = ({ title, description, index = 0 }) => {
  const Icon = icons[index % icons.length]
  const color = accents[index % accents.length]
  return (
    <div
      className='card-lift w-68 shrink-0 p-6 rounded-2xl cursor-pointer group'
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      <div
        className='w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110'
        style={{ background: `${color}18`, border: `1px solid ${color}30` }}
      >
        <Icon size={20} style={{ color }} />
      </div>
      <h2 className='font-semibold text-lg text-white mb-2 group-hover:text-blue-400 transition-colors'>{title}</h2>
      <div className='w-8 h-0.5 rounded-full mb-3 transition-all duration-300 group-hover:w-full' style={{ background: color }}/>
      <p className='text-gray-500 text-sm leading-relaxed'>{description}</p>
    </div>
  )
}

export default Section1Card
