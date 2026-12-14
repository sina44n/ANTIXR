import React, { useState, useEffect } from 'react'
import WomenHero_img from '../assets/images/WomenHero_img.png'
import ProductCard from '../components/ProductCard'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'






function Women() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [products, setProducts] = useState([])

  const filters = ['All', 'Brands', 'Shape', 'Price']
   const navigate = useNavigate()



  useEffect(() => {
  axios.get('http://localhost:5000/products?gender=women')
    .then((response) => setProducts(response.data))
    .catch((err) => console.log(err.message))

}, [])




  return (
    <>
      {/* Women Hero Image */}
      {/* <section className='w-full px-4 sm:px-6 lg:px-10 mt-20 sm:mt-2 pt-12 sm:pt-20'> */}
      <section className='w-full px-4 sm:px-6 lg:px-10 mt-20
                    min-[642px]:max-[767px]:mt-14 min-[768px]:mt-2
                    pt-12 sm:pt-20'>

        <div className='relative w-full h-[180px] sm:h-[280px] md:h-[320px] lg:h-[465px]
                        overflow-hidden rounded-xl'>

          <img src={WomenHero_img} alt='ANTIXR Women Sunglasses Collection'
            className='block w-full h-full object-cover object-center rounded-xl' />


          {/* Hero Text Content */}
          <div className='absolute left-[7%] top-1/2 -translate-y-1/2 w-[48%] flex flex-col items-start'>

            {/* Small Label */}
            <p className='text-[clamp(6px,0.7vw,10px)] tracking-[0.18em] font-medium text-[#536044] 
                mb-[clamp(4px,1vw,14px)]'> NEW COLLECTION </p>



            {/* Main Heading */}
            <h1 className='font-serif font-medium text-[clamp(16px,4vw,58px)] leading-[1.05] 
                  tracking-tight text-[#35452E]'>

              <span className='block'>See Beyond</span>
              <span className='block text-[#171717]'>The Ordinary</span>

            </h1>




            {/* Description */}
            <p className='text-[clamp(6px,0.9vw,13px)] leading-[1.5] text-[#42443D] mt-[clamp(5px,1vw,14px)]'>

              <span className='block'>Timeless frames. Modern vision.</span>
              <span className='block'>Designed for those who</span>
              <span className='block'>define their own style.</span>

            </p>




            {/* Explore Collection Button */}
            <button onClick={()=>navigate('/allProducts')}
            
                  className='flex items-center gap-2 bg-[#40583A] hover:bg-[#30452B]
                     text-white rounded-full px-[clamp(9px,1.8vw,24px)]
                     py-[clamp(5px,0.8vw,12px)] text-[clamp(6px,0.85vw,12px)]
                     font-medium transition-colors mt-[clamp(7px,1.5vw,20px)]'
            > Explore Collection <span className='text-[1.3em]'> → </span>
            </button>

          </div>


        </div>




        {/* NEW ARRIVALS FILTER SECTION */}
        <section aria-labelledby="men-new-arrivals-heading"
          className="w-full px-4 sm:px-6 lg:px-10 mt-10 sm:mt-19">

          <div className="w-full flex flex-col items-center gap-5 sm:gap-7 lg:gap-8">



            {/* NEW ARRIVALS TITLE */}
            <div className="flex flex-col items-center gap-3">

              <h2 id="men-new-arrivals-heading"
                  className="font-serif text-lg sm:text-3xl text-[#171717]
                             text-center tracking-tight uppercase"
              > Handpicked For You </h2>

              {/* SMALL CENTER LINE */}
              <div className="w-10 sm:w-14 h-[2px] bg-[#557D18] rounded-full"></div>

            </div>





            {/* FILTER BUTTONS */}
            <nav aria-label="Men's product filters"
              className="w-full flex items-center justify-center gap-2 sm:gap-4"

            > {filters.map((filter) => (
              <button key={filter} type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 rounded-full px-5 sm:px-5 md:px-17 py-2 sm:py-2.5
                      text-[9px] sm:text-xs whitespace-nowrap transition-colors duration-200
            ${activeFilter === filter
                    ? 'bg-[#304C3D] text-white' : 'bg-[#F0EEE8] text-[#55554F] hover:bg-[#E5E2D9]'}`}
              > {filter} </button>
            ))}
            </nav>




          </div>
        </section>

      




{/* 

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5 mt-20">

          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

        </div> */}


        <div className="grid grid-cols-2 sm:grid-cols-3
                lg:grid-cols-4 xl:grid-cols-5
                gap-3 sm:gap-5 mt-20">

          {products.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>



      </section>

      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />

    </>
  )
}

export default Women



