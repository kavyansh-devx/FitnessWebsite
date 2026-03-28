import React from 'react'

const NavbarBG = () => {
  return (
    <div className='absolute inset-0 overflow-hidden'>
      <img
        src="https://i.pinimg.com/1200x/53/59/cc/5359cc29a70e9e1061b6c4326668df06.jpg"
        alt=""
        className='w-full h-full object-cover brightness-50 contrast-110'
        style={{transform: 'scale(1.05)'}}
      />
      {/* Blue accent glow */}
      <div className='absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl'/>
      <div className='absolute top-1/3 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl'/>
    </div>
  )
}

export default NavbarBG
