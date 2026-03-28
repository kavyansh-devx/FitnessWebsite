import React from 'react'
import { FaTwitter, FaInstagram } from "react-icons/fa";

const Card = ({ name, img, role = 'Head Trainer' }) => {
  return (
    <div className='trainer-card card-lift shrink-0 w-64 cursor-pointer' style={{borderRadius:'16px'}}>
      <img
        src={img}
        alt={name}
        className='w-64 h-80 object-cover grayscale'
        style={{borderRadius:'16px'}}
      />
      <div className='trainer-overlay'>
        <div className='w-full'>
          <div className='flex justify-between items-end'>
            <div>
              <p className='text-white font-semibold text-lg leading-tight'>{name}</p>
              <p className='text-blue-400 text-xs font-medium uppercase tracking-wider mt-0.5'>{role}</p>
            </div>
            <div className='flex gap-2'>
              <div className='w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500/40 transition-colors cursor-pointer'>
                <FaInstagram  size={13} className='text-white'/>
              </div>
              <div className='w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500/40 transition-colors cursor-pointer'>
                <FaTwitter size={13} className='text-white'/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card
