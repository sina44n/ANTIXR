
import React from 'react'
import { useNavigate } from 'react-router-dom'
import CartEmpty_img from '../assets/images/WishlistEmpty.png'

function Cart() {

  const navigate = useNavigate()

  return (

    <section className='w-full min-h-screen bg-[#F4F1EA]
                        flex flex-col items-center justify-center
                        px-4 py-10'>

      {/* EMPTY CART IMAGE */}

      <div className='w-full max-w-[280px]
                      sm:max-w-[340px]
                      md:max-w-[380px]
                      lg:max-w-[400px]
                      translate-y-12'>
        <img
          src={CartEmpty_img}
          alt='Empty shopping cart illustration'
          className='w-full h-auto object-contain'
        />
      </div>

      {/* EMPTY CART TEXT */}

      <div className='flex flex-col items-center
                      text-center mt-5 sm:mt-6
                      max-w-[500px]'>

        <h2 className='text-[#0B1C1C]
                       text-xl sm:text-2xl md:text-3xl
                       font-bold tracking-tight'>
          Oops!
        </h2>

        <h3 className='text-[#0B1C1C]
                       text-xl sm:text-2xl
                       font-bold mt-1'>
          Your Cart is Empty.
        </h3>

        <p className='text-[#77776F]
                      text-sm sm:text-base md:text-lg
                      leading-relaxed
                      mt-3 max-w-[420px]'>
          Looks like you haven't added anything
          to your cart yet. Explore our eyewear
          collection and find your perfect pair!
        </p>

      </div>

      {/* CONTINUE SHOPPING BUTTON */}

      <button
        type='button'
        onClick={() => navigate('/home')}
        className='w-full max-w-[320px]
                   sm:max-w-[360px]
                   mt-7 sm:mt-8
                   py-3.5 sm:py-4
                   rounded-xl
                   bg-[#0B1C1C]
                   text-white
                   text-sm sm:text-base
                   font-semibold
                   hover:bg-[#253531]
                   transition-colors duration-300'
      >
        Continue Shopping
      </button>

    </section>
  )
}

export default Cart
