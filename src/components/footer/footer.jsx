import React from "react"
import { FaYoutube, FaPinterest, FaFacebookF, FaInstagram } from "react-icons/fa"

const Footer = () => {
  const socials = [
    { icon: FaYoutube,   href: 'https://www.youtube.com/' },
    { icon: FaPinterest, href: 'https://www.pinterest.com/' },
    { icon: FaFacebookF, href: 'https://www.facebook.com/' },
    { icon: FaInstagram, href: 'https://www.instagram.com/' },
  ]

  const links = {
    ABOUT:   ['Our Story', 'Trainers', 'Programs', 'Community'],
    SUPPORT: ['Contact Us', 'Membership', 'Nutrition Guide', 'Privacy Policy', 'Terms & Conditions'],
    LINKS:   ['Strength Training', 'HIIT Classes', 'Yoga Mobility', 'Cardio Plans', 'Recovery Coaching'],
  }

  const linkTargets = {
    'Our Story': '#home',
    Trainers: '#community',
    Programs: '#program',
    Community: '#community',
    Membership: '#pricing',
    'Strength Training': '#program',
    'HIIT Classes': '#program',
    'Yoga Mobility': '#program',
    'Cardio Plans': '#program',
    'Recovery Coaching': '#program',
  }

  return (
    <footer style={{background:'var(--surface)', borderTop:'1px solid var(--border)'}}>
      {/* Marquee band */}
      <div
        className='overflow-hidden py-4'
        style={{borderBottom:'1px solid var(--border)'}}
      >
        <div className='animate-marquee flex gap-12 whitespace-nowrap w-max'>
          {[...Array(2)].map((_, outer) =>
            ['STRENGTH', 'ENDURANCE', 'PERFORMANCE', 'NUTRITION', 'RECOVERY', 'MINDSET', 'POWER'].map((word, i) => (
              <span key={`${outer}-${i}`} className='font-display text-xl text-gray-700 tracking-[0.2em]'>
                {word} <span className='text-blue-600'>✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-10 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-12'>
          {/* Brand */}
          <div>
            <div className='flex items-center gap-2 mb-5'>
              <div className='w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center font-display text-white'>T</div>
              <span className='font-display text-2xl text-white tracking-widest'>TRAINING CLUB</span>
            </div>
            <p className='text-gray-500 text-sm leading-7 mb-6'>
              Elevate your fitness journey with expert guidance and personalised programs. Achieve your goals, one rep at a time.
            </p>
            <div className='flex gap-3'>
              {socials.map(({ icon: SocialIcon, href }, i) => (
                <a key={i} href={href} target='_blank' rel='noreferrer'
                  className='w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:bg-blue-500 transition-all duration-300'
                  style={{border:'1px solid var(--border)'}}>
                  {React.createElement(SocialIcon, { size: 14 })}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h3 className='text-white text-xs font-bold uppercase tracking-[0.15em] mb-6'>{heading}</h3>
              <ul className='space-y-3'>
                {items.map(item => (
                  <li key={item}>
                    <a href={linkTargets[item] || 'mailto:hello@trainingclub.fit'} className='text-gray-500 text-sm hover:text-white transition-colors duration-200'>{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className='flex flex-col md:flex-row justify-between items-center gap-4 mt-16 pt-8'
          style={{borderTop:'1px solid var(--border)'}}
        >
          <p className='text-gray-600 text-xs'>© 2025 Training Club. All rights reserved.</p>
          <div className='flex gap-6'>
            {['Privacy Policy','Terms of Service','Cookie Policy'].map(l => (
              <a key={l} href='mailto:hello@trainingclub.fit' className='text-gray-600 text-xs hover:text-gray-400 transition-colors'>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
