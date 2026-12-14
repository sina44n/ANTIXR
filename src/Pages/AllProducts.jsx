import React, { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import axios from 'axios'

function AllProducts() {

  const [products, setProducts] = useState([])

  useEffect(() => {

    axios.get('http://localhost:5000/products')
      .then((response) => setProducts(response.data))
      .catch((err) => console.log(err.message))

  }, [])

  return (

    // <section className='w-full px-4 sm:px-6 lg:px-10
    //                     mt-20
    //                     min-[642px]:max-[767px]:mt-14
    //                     min-[768px]:mt-2
    //                     pt-12 sm:pt-20'>

    <section className='w-full px-4 sm:px-6 lg:px-10
                    mt-20
                    min-[642px]:max-[767px]:mt-14
                    min-[768px]:mt-8
                    pt-12 sm:pt-20'>

      {/* PAGE HEADING */}

      <div className='w-full flex flex-col items-center
                      text-center'>

        <h1 className='font-serif
                       text-xl sm:text-3xl
                       text-[#171717]
                       tracking-tight uppercase'>

          Explore Our Collection

        </h1>

        {/* SMALL CENTER LINE */}

        <div className='w-10 sm:w-14 h-[2px]
                        bg-[#557D18]
                        rounded-full mt-3'>
        </div>

        {/* DESCRIPTION */}

        <p className='text-[#77776F]
                      text-xs sm:text-sm md:text-base
                      mt-4 max-w-[500px]
                      leading-relaxed'>

          Discover eyewear that matches your
          style and makes every look your own.

        </p>

      </div>


      {/* PRODUCTS GRID */}

      {/* <div className='grid grid-cols-2
                      sm:grid-cols-3
                      lg:grid-cols-4
                      xl:grid-cols-5
                      gap-3 sm:gap-5
                      mt-12 sm:mt-16'>

        {products.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
          />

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


      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>


    </section>


  

  )

}

export default AllProducts
