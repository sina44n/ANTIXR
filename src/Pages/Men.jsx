import React, { useState, useEffect } from 'react'
import MenHero_img from '../assets/images/MenHero_img.png'
import ProductCard from '../Components/ProductCard'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'




function Men() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [products, setProducts] = useState([])

  const filters = ['All', 'Brands', 'Shape', 'Price']

  const navigate = useNavigate()


  useEffect(() => {
    axios.get('http://localhost:5000/products?gender=men')
      .then((response) => setProducts(response.data))
      .catch((err) => console.log(err.message))

  }, [])






  return (
    <>
      {/* Men Hero Image */}
      {/* <section className='w-full px-4 sm:px-6 lg:px-10
                          mt-20 sm:mt-2
                          pt-12 sm:pt-20'> */}

      <section className='w-full px-4 sm:px-6 lg:px-10 mt-20
                    min-[642px]:max-[767px]:mt-14 min-[768px]:mt-2
                    pt-12 sm:pt-20'>

        <div className='relative w-full h-[180px] sm:h-[280px] md:h-[320px] lg:h-[465px] overflow-hidden 
                       rounded-xl'>

          <img src={MenHero_img} alt='ANTIXR Men Sunglasses Collection'
            className='block w-full h-full object-cover object-[75%_top] sm:object-center' />






          {/* Hero Text Content */}
          <div className='absolute left-[6%] top-[20%] w-[48%] flex flex-col items-start'>

            {/* Small Top Label */}
            <div className='flex items-center gap-2 w-full mb-[clamp(5px,1.2vw,16px)]'>

              <span className='text-white/80 text-[clamp(6px,0.65vw,10px)]
                     tracking-widest whitespace-nowrap'> EST 2010 </span>

              <div className='h-px bg-white/40 flex-1'></div>
            </div>




            {/* Main Heading */}
            <h1 className='font-serif text-white text-[clamp(17px,3.2vw,46px)]
                 leading-[1.08] tracking-wide'>

              <span className='block'>SEE THE WORLD</span>
              <span className='block'>IN STYLE</span>

            </h1>



            {/* Description */}
            <p className='text-white/80 text-[clamp(6px,0.75vw,11px)]
                leading-[1.6] mt-[clamp(5px,1vw,13px)]'>
              Exclusive eyewear collection crafted
              <br />
              for those who appreciate quality,
              <br />
              style and comfort.
            </p>




            {/* Buttons */}
            <div className='flex items-center flex-wrap gap-[clamp(8px,1.5vw,22px)]
                  mt-[clamp(8px,1.7vw,22px)]'>

              <button onClick={()=>navigate('/allProducts')}
                      className='flex items-center gap-2 bg-[#52665D] hover:bg-[#40534A]
                       text-white rounded-full px-[clamp(8px,1.4vw,18px)]
                       py-[clamp(5px,0.7vw,10px)] text-[clamp(6px,0.65vw,10px)]
                       transition-colors'>

                SHOP COLLECTION <span>↗</span>
              </button>


              <button className='text-white text-[clamp(6px,0.65vw,10px)]
                       hover:text-white/70 transition-colors'> EXPLORE MORE </button>

            </div>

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
              > New Arrivals </h2>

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




        {/* Products Grid */}
        {/* <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5 mt-20">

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

export default Men
