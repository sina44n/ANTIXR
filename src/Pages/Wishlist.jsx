import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'
import WishlistEmpty_img from '../assets/images/WishlistEmpty.png'






function Wishlist() {
  const navigate = useNavigate()

  // Get wishlist products from Redux
  const wishlistProducts = useSelector((state) => {
    return state.wishlist.products
  })




  

  return (

    <section className='w-full min-h-screen bg-[#F4F1EA] px-4 sm:px-6 lg:px-10 mt-20 min-[642px]:max-[767px]:mt-14
                        min-[768px]:mt-0 pt-12 sm:pt-27 pb-16'>


      {/* ================================= */}
      {/* EMPTY WISHLIST */}
      {/* ================================= */}

      {wishlistProducts.length === 0 ? (

        <div className='min-h-[65vh] flex flex-col items-center justify-center text-center'>

          {/* Empty Wishlist Image */}

          <div className='w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[400px]
                          translate-y-12'>

            <img src={WishlistEmpty_img} alt='Empty wishlist illustration'
                 className='w-full h-auto object-contain'/>

          </div>





          {/* Empty Wishlist Text */}

          <div className='flex flex-col items-center text-center mt-5 sm:mt-6 max-w-[500px]'>

            <h2 className='text-[#0B1C1C] text-xl sm:text-2xl md:text-3xl font-bold tracking-tight'>
              Oops!
            </h2>

            <h3 className='text-[#0B1C1C] text-xl sm:text-2xl font-bold mt-1'>
              Your Wishlist is Empty.
            </h3>

            <p className='text-[#77776F] text-sm sm:text-base md:text-lg leading-relaxed mt-3 max-w-[420px]'>
              Save the styles you love in one place.
              Explore our eyewear collection and add
              your favourites to your wishlist!
            </p>

          </div>





          {/* Continue Shopping Button */}

          <button
            type='button'
            onClick={() => navigate('/allProducts')}
            className='w-full max-w-[320px] sm:max-w-[360px] mt-7 sm:mt-8 py-3.5 sm:py-4
                       rounded-xl bg-[#0B1C1C] text-white text-sm sm:text-base font-semibold 
                       hover:bg-[#253531] transition-colors duration-300'>
            Continue Shopping
          </button>

        </div>

      ) : (


        /* ================================= */
        /* WISHLIST PRODUCTS */
        /* ================================= */

        <div className='w-full'>


          {/* Wishlist Heading */}

          <div className='flex flex-col items-center text-center mb-10 sm:mb-12'>

            <h2 className='font-serif text-2xl sm:text-3xl md:text-4xl text-[#0B1C1C]'>
              My Wishlist
            </h2>

            <div className='w-10 sm:w-14 h-[2px] bg-[#557D18] rounded-full mt-3'></div>

            <p className='text-sm sm:text-base text-[#77776F] mt-3'>

              {wishlistProducts.length}
              {' '}
              {wishlistProducts.length === 1 ? 'item' : 'items'}
              {' '}saved for later

            </p>

          </div>







          {/* Products Grid */}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4
                          xl:grid-cols-5 gap-3 sm:gap-5">

            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product}/>))}

          </div>






          {/* Continue Shopping Button */}

          <div className='flex justify-center mt-25'>

            <button
              type='button'
              onClick={() => navigate('/allProducts')}
              className='px-7 py-3 rounded-full border border-[#0B1C1C] text-white bg-[#0B1C1C]
                         text-md font-semibold transition-colors duration-300 hover:bg-[#253531]'>

              Continue Shopping
            </button>

          </div>

        </div>

      )}


      <br />
      <br />
   
      


    </section>

  )

}

export default Wishlist
