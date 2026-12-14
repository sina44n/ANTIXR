import React from 'react'
import { Link } from 'react-router-dom'
import {InstagramLogo, WhatsappLogo, GithubLogo, LinkedinLogo} from '@phosphor-icons/react'




function Footer() {




  return (
                         //   bg-[#0D0D0D]
    <footer className='w-full bg-[#0b1c1c] text-[#C7C7CC] px-5 sm:px-10 lg:px-16 py-12 sm:py-14'>

      <div className='max-w-7xl mx-auto grid grid-cols-3 gap-x-3 gap-y-10 sm:gap-x-6
                      lg:grid-cols-4 lg:gap-16'>

        {/* Brand & Social Media */}
        <section className='col-span-3 lg:col-span-1 flex flex-col items-center text-center
                            lg:items-start lg:text-left'>

          <Link to='/home' className='inline-block'>
            <h2 className='text-white text-4xl font-light tracking-wide'> ANTIXR </h2>
            <p className='text-white text-[9px] tracking-[0.35em] text-center'> SUNGLASSES </p>
          </Link>


          <p className='mt-6 max-w-xs text-sm leading-7 text-[#A5A5AB]'>
            Your look. Your rules. Premium sunglasses
            for men and women.
          </p>




          {/* Social Media Icons */}
          <div className='flex items-center justify-center lg:justify-start gap-6 mt-8'>

            
            <a href='https://www.instagram.com/sina44n/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Instagram'
              className='text-white hover:text-[#C49A55] transition-colors duration-300'
            >
              <InstagramLogo size={25} weight='regular' />
            </a>

            
            <a href='https://wa.me/919562534310'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='WhatsApp'
              className='text-white hover:text-[#C49A55] transition-colors duration-300'
            >
              <WhatsappLogo size={25} weight='regular' />
            </a>

            
            <a href='https://github.com/sina44n'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='GitHub'
              className='text-white hover:text-[#C49A55] transition-colors duration-300'
            >
              <GithubLogo size={25} weight='regular' />
            </a>

            
            <a href='https://www.linkedin.com/in/sina44n/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='LinkedIn'
              className='text-white hover:text-[#C49A55] transition-colors duration-300'
            >
              <LinkedinLogo size={25} weight='regular' />
            </a>

          </div>
        </section>






        {/* Shop */}
        <section className='min-w-0 flex flex-col items-center text-center lg:items-start lg:text-left'>

          <h3 className='text-[#C49A55] text-[11px] sm:text-xs font-bold tracking-[0.15em] 
                         sm:tracking-[0.25em] mb-6'> SHOP </h3>

          <ul className='space-y-4 text-[11px] sm:text-sm'>
            <li>
              <Link to='/men' className='hover:text-white transition-colors'> New arrivals</Link>
            </li>

            <li>
              <Link to='/men' className='hover:text-white transition-colors'> Sunglasses </Link>
            </li>

            <li>
              <Link to='/men' className='hover:text-white transition-colors'> Men </Link>
            </li>

            <li>
              <Link to='/women' className='hover:text-white transition-colors'> Women </Link>
            </li>

            <li>
              <Link to='/about' className='hover:text-white transition-colors'> Our story </Link>
            </li>
          </ul>
        </section>





        {/* Help */}
        <section className='min-w-0 flex flex-col items-center text-center lg:items-start lg:text-left'>

          <h3 className='text-[#C49A55] text-[11px] sm:text-xs font-bold tracking-[0.15em] 
                         sm:tracking-[0.25em] mb-6'> HELP </h3>

          <ul className='space-y-4 text-[11px] sm:text-sm'>
            <li>
              <Link to='/contact' className='hover:text-white transition-colors'> Delivery </Link>
            </li>

            <li>
              <Link to='/contact' className='hover:text-white transition-colors'> Returns and exchange </Link>
            </li>

            <li>
              <Link to='/contact' className='hover:text-white transition-colors'> Warranty </Link>
            </li>

            <li>
              <Link to='/contact' className='hover:text-white transition-colors'> FAQs </Link>
            </li>

            <li>
              <Link to='/contact' className='hover:text-white transition-colors'> Contact us </Link>
            </li>
          </ul>
        </section>





        {/* Account */}
        <section className='min-w-0 flex flex-col items-center text-center lg:items-start lg:text-left'>

          <h3 className='text-[#C49A55] text-[11px] sm:text-xs font-bold tracking-[0.15em] 
                         sm:tracking-[0.25em] mb-6'> ACCOUNT </h3>

          <ul className='space-y-4 text-[11px] sm:text-sm'>
            <li>
              <Link to='/account' className='hover:text-white transition-colors'> Sign in </Link>
            </li>

            <li>
              <Link to='/wishlist' className='hover:text-white transition-colors'> Wishlist </Link>
            </li>

            <li>
              <Link to='/cart' className='hover:text-white transition-colors'> Cart </Link>
            </li>
          </ul>
        </section>

      </div>




      {/* Bottom Copyright */}
      <div className='max-w-7xl mx-auto border-t border-[#29292D] mt-12 sm:mt-14 pt-6'>

        <p className='text-xs text-[#77777F] text-center sm:text-left'>
          © {new Date().getFullYear()} ANTIXR. All rights reserved.
        </p>

      </div>

    </footer>
  )
}

export default Footer
