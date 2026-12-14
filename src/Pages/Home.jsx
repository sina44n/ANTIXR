// import React from 'react'
// import { useNavigate, Link } from 'react-router-dom'
// import {Glasses, ShieldCheck, Truck, ArrowUpRight} from 'lucide-react'
// import HomePage_img from '../assets/images/HomePage_img.png'
// import Men_img from '../assets/images/Men_img.png'
// import Women_img from '../assets/images/Women_img.jpg'




// function Home() {
//   const navigate = useNavigate()

//   return (
//     <div className="w-full">
//                                                              {/* lg:h-[625px]  */}
//       <section className="relative w-full h-[620px] sm:h-[680px] lg:h-screen overflow-hidden">

//         {/* Background Image */}
//         <img src={HomePage_img} alt="ANTIXR Premium Sunglasses Collection"
//              className="absolute inset-0 w-full h-full object-cover object-[38%_center] lg:object-center"/>



//         {/* Mobile Background Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/60 to-transparent"/>


//         {/* Hero Content */}
//         <div className="absolute bottom-8 left-5 right-5 sm:bottom-10 sm:left-8 sm:right-8
//                         lg:top-[30%] lg:bottom-auto lg:left-auto lg:right-[5%] lg:w-[42%] xl:w-[34%]
//                         2xl:w-[30%] flex flex-col items-start">


//           {/* Heading */}
//           <h1 className="w-full font-['Anton'] text-[#0B1C1C] text-[clamp(42px,10vw,58px)]
//                          sm:text-[clamp(50px,7vw,66px)] lg:text-[clamp(42px,4.3vw,62px)] leading-[1.08]"
//                         > SHADES FOR <span className="block text-[#557D18]"> BOLDER DAYS</span></h1>



//           {/* Description - Desktop Only */}
//           <p className="hidden lg:block mt-5 w-full text-gray-600 text-[clamp(13px,0.85vw,16px)]
//                         leading-[1.55]">
//             Discover premium sunglasses designed for every moment.
//             Express your style, protect your eyes, and make every
//             day look brighter.
//           </p>



//           {/* Shop Now Button */}
//           <button onClick={() => navigate('/allProducts')}
//                   className="mt-5 lg:mt-6 inline-flex items-center justify-between gap-4 bg-[#0B1C1C]
//                              text-white pl-6 pr-2.5 py-2 sm:pl-7 sm:pr-3 sm:py-2.5 rounded-full
//                              text-sm sm:text-base font-semibold whitespace-nowrap hover:bg-[#193333]
//                              transition-all duration-300 group "
            
//             > Shop Now <span className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center
//                                        rounded-full bg-[#B8D943] text-[#0B1C1C] group-hover:rotate-45
//                                        transition-transform duration-300">
//               <ArrowUpRight size={20} strokeWidth={2} /></span>
//           </button>




//           {/* Features - Desktop Only */}
//           <div className="hidden lg:grid grid-cols-3 w-full mt-9 pt-5 border-t border-gray-300/70">

//             {/* Trendy Designs */}
//             <div className=" flex items-center justify-start gap-2 pr-2">
//               <Glasses size={23} strokeWidth={1.7} className="text-[#0B1C1C] shrink-0"/>

//               <p className="text-[clamp(11px,0.85vw,14px)] text-[#0B1C1C] leading-[1.5]"
//                  > Trendy <span className="block">Designs</span>
//               </p>
//             </div>




//             {/* UV Protection */}
//             <div className="flex items-center justify-center gap-2 px-2 border-l border-gray-300/70">
//               <ShieldCheck size={23} strokeWidth={1.7} className="text-[#0B1C1C] shrink-0"/>

//               <p className=" text-[clamp(11px,0.85vw,14px)] text-[#0B1C1C] leading-[1.5]"
//                  > UV400 <span className="block">Protection</span>
//               </p>
//             </div>




//             {/* Free Shipping */}
//             <div className="flex items-center justify-end gap-2 pl-2 border-l border-gray-300/70">
//               <Truck size={23} strokeWidth={1.7} className="text-[#0B1C1C] shrink-0"/>

//               <p className="text-[clamp(11px,0.85vw,14px)] text-[#0B1C1C] leading-[1.5]"
//                  > Fast & Free <span className="block"> Shipping </span>
//               </p>
//             </div>




//           </div>

//         </div>

//       </section>




//       {/* Men & Women Collections */}
//       <section className='w-full px-4 sm:px-6 lg:px-12 py-10 sm:py-14'>

//         <div className='max-w-5xl mx-auto grid grid-cols-2 gap-4 sm:gap-6'>

//           {/* Men Collection */}
//           <Link to='/men' className='group relative block overflow-hidden rounded-xl'>
//             <img src={Men_img} alt='Men Sunglasses'
//                  className='w-full h-48 sm:h-60 lg:h-64 xl:h-72 object-contain transition-transform 
//                             duration-500'/>

//             <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent'/>

//             <h2 className='absolute bottom-4 left-3 sm:bottom-6 sm:left-6 text-white 
//                            text-sm sm:text-xl lg:text-2xl font-semibold'
//                            > Men Sunglasses </h2>
//           </Link>




//           {/* Women Collection */}
//           <Link to='/women' className='group relative block overflow-hidden rounded-xl'>
//             <img src={Women_img} alt='Women Sunglasses'
//                  className='w-full h-48 sm:h-60 lg:h-64 xl:h-72 object-contain transition-transform 
//                             duration-500'/>

//             <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent'/>

//             <h2 className='absolute bottom-4 left-3 sm:bottom-6 sm:left-6 text-white text-sm 
//                            sm:text-xl lg:text-2xl font-semibold'> Women Sunglasses </h2>
//           </Link>

//         </div>

//       </section>



//     </div>
//   )
// }

// export default Home












// import React, { useState, useEffect, useRef } from 'react'
// import { useNavigate, Link } from 'react-router-dom'
// import {
//   Glasses,
//   ShieldCheck,
//   Truck,
//   ArrowUpRight,
//   ChevronLeft,
//   ChevronRight
// } from 'lucide-react'

// import axios from 'axios'

// import HomePage_img from '../assets/images/HomePage_img.png'
// import Men_img from '../assets/images/Men_img.png'
// import Women_img from '../assets/images/Women_img.jpg'

// import ProductCard from '../components/ProductCard'


// function Home() {

//   const navigate = useNavigate()

//   const [products, setProducts] = useState([])

//   const carouselRef = useRef(null)


//   // FETCH PRODUCTS

//   useEffect(() => {

//     axios.get('http://localhost:5000/products')

//       .then((response) => {
//         setProducts(response.data)
//       })

//       .catch((err) => {
//         console.log(err.message)
//       })

//   }, [])


//   // CAROUSEL SCROLL

//   const scrollCarousel = (direction) => {

//     if (carouselRef.current) {

//       carouselRef.current.scrollBy({
//         left: direction === 'left' ? -300 : 300,
//         behavior: 'smooth'
//       })

//     }

//   }


//   return (

//     <div className='w-full bg-[#F4F1EA]'>

//       {/* ================================= */}
//       {/* HERO SECTION */}
//       {/* ================================= */}

//       <section className='relative w-full
//                           h-[620px] sm:h-[680px]
//                           lg:h-screen
//                           overflow-hidden'>

//         <img
//           src={HomePage_img}
//           alt='ANTIXR Premium Sunglasses Collection'
//           className='absolute inset-0
//                      w-full h-full
//                      object-cover
//                      object-[38%_center]
//                      lg:object-center'
//         />


//         {/* MOBILE OVERLAY */}

//         <div className='absolute inset-0
//                         bg-gradient-to-t
//                         from-white/95
//                         via-white/60
//                         to-transparent' />


//         {/* HERO CONTENT */}

//         <div className='absolute
//                         bottom-8 left-5 right-5
//                         sm:bottom-10 sm:left-8 sm:right-8
//                         lg:top-[30%] lg:bottom-auto
//                         lg:left-auto lg:right-[5%]
//                         lg:w-[42%] xl:w-[34%]
//                         2xl:w-[30%]
//                         flex flex-col items-start'>


//           <h1 className="w-full font-['Anton']
//                          text-[#0B1C1C]
//                          text-[clamp(42px,10vw,58px)]
//                          sm:text-[clamp(50px,7vw,66px)]
//                          lg:text-[clamp(42px,4.3vw,62px)]
//                          leading-[1.08]">

//             SHADES FOR

//             <span className='block text-[#557D18]'>
//               BOLDER DAYS
//             </span>

//           </h1>


//           <p className='hidden lg:block
//                         mt-5 w-full
//                         text-gray-600
//                         text-[clamp(13px,0.85vw,16px)]
//                         leading-[1.55]'>

//             Discover premium sunglasses designed for every moment.
//             Express your style, protect your eyes, and make every
//             day look brighter.

//           </p>


//           <button
//             onClick={() => navigate('/allProducts')}
//             className='mt-5 lg:mt-6
//                        inline-flex items-center
//                        justify-between gap-4
//                        bg-[#0B1C1C]
//                        text-white
//                        pl-6 pr-2.5 py-2
//                        sm:pl-7 sm:pr-3 sm:py-2.5
//                        rounded-full
//                        text-sm sm:text-base
//                        font-semibold
//                        whitespace-nowrap
//                        hover:bg-[#193333]
//                        transition-all duration-300
//                        group'
//           >

//             Shop Now

//             <span className='w-9 h-9 sm:w-10 sm:h-10
//                              flex items-center justify-center
//                              rounded-full
//                              bg-[#B8D943]
//                              text-[#0B1C1C]
//                              group-hover:rotate-45
//                              transition-transform duration-300'>

//               <ArrowUpRight size={20} />

//             </span>

//           </button>


//           {/* HERO FEATURES */}

//           <div className='hidden lg:grid
//                           grid-cols-3 w-full
//                           mt-9 pt-5
//                           border-t border-gray-300/70'>

//             <div className='flex items-center
//                             justify-start gap-2 pr-2'>

//               <Glasses size={23} />

//               <p className='text-sm leading-[1.5]'>
//                 Trendy
//                 <span className='block'>Designs</span>
//               </p>

//             </div>


//             <div className='flex items-center
//                             justify-center gap-2 px-2
//                             border-l border-gray-300/70'>

//               <ShieldCheck size={23} />

//               <p className='text-sm leading-[1.5]'>
//                 UV400
//                 <span className='block'>Protection</span>
//               </p>

//             </div>


//             <div className='flex items-center
//                             justify-end gap-2 pl-2
//                             border-l border-gray-300/70'>

//               <Truck size={23} />

//               <p className='text-sm leading-[1.5]'>
//                 Fast & Free
//                 <span className='block'>Shipping</span>
//               </p>

//             </div>

//           </div>

//         </div>

//       </section>



//       {/* ================================= */}
//       {/* SHOP BY COLLECTION */}
//       {/* ================================= */}

//       <section className='w-full
//                           px-4 sm:px-6 lg:px-12
//                           py-12 sm:py-16 lg:py-20'>

//         <div className='max-w-[1200px] mx-auto'>

//           <div className='text-center mb-8 sm:mb-10'>

//             <p className='text-xs tracking-[0.2em]
//                           text-[#557D18] uppercase'>

//               FIND YOUR STYLE

//             </p>

//             <h2 className='font-serif
//                            text-2xl sm:text-3xl
//                            md:text-4xl mt-3'>

//               Shop by Collection

//             </h2>

//           </div>


//           <div className='grid grid-cols-2
//                           gap-3 sm:gap-6'>

//             {/* MEN */}

//             <Link
//               to='/men'
//               className='group relative block
//                          overflow-hidden rounded-xl'
//             >

//               <img
//                 src={Men_img}
//                 alt='Men Sunglasses'
//                 className='w-full
//                            h-[190px] sm:h-[280px]
//                            lg:h-[380px]
//                            object-cover
//                            transition-transform
//                            duration-700
//                            group-hover:scale-105'
//               />

//               <div className='absolute inset-0
//                               bg-gradient-to-t
//                               from-black/60
//                               via-transparent
//                               to-transparent' />

//               <div className='absolute
//                               bottom-4 left-3
//                               sm:bottom-7 sm:left-7
//                               text-white'>

//                 <h3 className='font-serif
//                                text-lg sm:text-2xl
//                                lg:text-3xl'>

//                   Men

//                 </h3>

//                 <p className='text-[10px] sm:text-sm
//                               mt-1 flex items-center gap-1'>

//                   Explore Collection
//                   <ArrowUpRight size={14} />

//                 </p>

//               </div>

//             </Link>


//             {/* WOMEN */}

//             <Link
//               to='/women'
//               className='group relative block
//                          overflow-hidden rounded-xl'
//             >

//               <img
//                 src={Women_img}
//                 alt='Women Sunglasses'
//                 className='w-full
//                            h-[190px] sm:h-[280px]
//                            lg:h-[380px]
//                            object-cover
//                            transition-transform
//                            duration-700
//                            group-hover:scale-105'
//               />

//               <div className='absolute inset-0
//                               bg-gradient-to-t
//                               from-black/60
//                               via-transparent
//                               to-transparent' />

//               <div className='absolute
//                               bottom-4 left-3
//                               sm:bottom-7 sm:left-7
//                               text-white'>

//                 <h3 className='font-serif
//                                text-lg sm:text-2xl
//                                lg:text-3xl'>

//                   Women

//                 </h3>

//                 <p className='text-[10px] sm:text-sm
//                               mt-1 flex items-center gap-1'>

//                   Explore Collection
//                   <ArrowUpRight size={14} />

//                 </p>

//               </div>

//             </Link>

//           </div>

//         </div>

//       </section>



//       {/* ================================= */}
//       {/* FEATURED PRODUCTS CAROUSEL */}
//       {/* ================================= */}

//       <section className='w-full
//                           bg-[#EEEAE0]
//                           py-14 sm:py-16 lg:py-20
//                           overflow-hidden'>

//         <div className='max-w-[1400px] mx-auto'>

//           {/* SECTION HEADING */}

//           <div className='text-center
//                           px-4 sm:px-6
//                           mb-9 sm:mb-12'>

//             <p className='text-xs
//                           tracking-[0.22em]
//                           uppercase text-[#557D18]'>

//               OUR COLLECTION

//             </p>

//             <h2 className='font-serif
//                            text-3xl sm:text-4xl
//                            md:text-5xl
//                            text-[#0B1C1C] mt-3'>

//               Featured Products

//             </h2>

//             <p className='text-xs sm:text-sm
//                           text-[#77776F]
//                           mt-3'>

//               Explore eyewear styles worth discovering.

//             </p>

//           </div>


//           {/* CAROUSEL */}

//           <div className='relative px-4 sm:px-6 lg:px-10'>

//             {/* LEFT ARROW */}

//             <button
//               type='button'
//               onClick={() => scrollCarousel('left')}
//               aria-label='Scroll products left'
//               className='absolute z-10
//                          left-2 sm:left-4
//                          top-1/2 -translate-y-1/2
//                          w-9 h-9 sm:w-11 sm:h-11
//                          rounded-full
//                          bg-white shadow-md
//                          flex items-center justify-center
//                          hover:bg-[#B8D943]
//                          transition-colors'
//             >

//               <ChevronLeft size={21} />

//             </button>


//             {/* PRODUCT LIST */}

//             <div
//               ref={carouselRef}
//               className='flex items-stretch
//                          gap-3 sm:gap-5
//                          overflow-x-auto
//                          scroll-smooth
//                          snap-x snap-mandatory
//                          pb-5
//                          [scrollbar-width:none]
//                          [&::-webkit-scrollbar]:hidden'
//             >

//               {products.slice(0, 12).map((product) => (

//                 <div
//                   key={product.id}
//                   className='shrink-0
//                              w-[72%]
//                              sm:w-[42%]
//                              md:w-[30%]
//                              lg:w-[23%]
//                              xl:w-[19%]
//                              snap-start'
//                 >

//                   <ProductCard product={product} />

//                 </div>

//               ))}

//             </div>


//             {/* RIGHT ARROW */}

//             <button
//               type='button'
//               onClick={() => scrollCarousel('right')}
//               aria-label='Scroll products right'
//               className='absolute z-10
//                          right-2 sm:right-4
//                          top-1/2 -translate-y-1/2
//                          w-9 h-9 sm:w-11 sm:h-11
//                          rounded-full
//                          bg-white shadow-md
//                          flex items-center justify-center
//                          hover:bg-[#B8D943]
//                          transition-colors'
//             >

//               <ChevronRight size={21} />

//             </button>

//           </div>


//           {/* VIEW ALL */}

//           <div className='flex justify-center mt-7'>

//             <button
//               type='button'
//               onClick={() => navigate('/allProducts')}
//               className='inline-flex items-center gap-2
//                          border border-[#253531]
//                          text-[#253531]
//                          px-7 py-3
//                          rounded-full
//                          text-sm font-medium
//                          hover:bg-[#253531]
//                          hover:text-white
//                          transition-colors duration-300'
//             >

//               View All Products

//               <ArrowUpRight size={17} />

//             </button>

//           </div>

//         </div>

//       </section>



//       {/* ================================= */}
//       {/* BRAND IMAGE SHOWCASE */}
//       {/* ================================= */}

//       <section className='w-full
//                           px-4 sm:px-6 lg:px-12
//                           py-14 sm:py-20'>

//         <div className='relative
//                         max-w-[1200px]
//                         mx-auto
//                         min-h-[260px]
//                         sm:min-h-[350px]
//                         lg:min-h-[430px]
//                         rounded-2xl
//                         overflow-hidden
//                         bg-[#D9D8C8]'>

//           {/* ADD YOUR BRAND IMAGE HERE */}

//           <img
//             src='/images/HomeBrandShowcase.jpg'
//             alt='ANTIXR Eyewear Campaign'
//             className='absolute inset-0
//                        w-full h-full
//                        object-cover'
//           />


//           {/* IMAGE OVERLAY */}

//           <div className='absolute inset-0
//                           bg-gradient-to-r
//                           from-black/55
//                           via-black/20
//                           to-transparent' />


//           {/* TEXT */}

//           <div className='absolute
//                           left-[6%]
//                           top-1/2
//                           -translate-y-1/2
//                           max-w-[65%]
//                           text-white'>

//             <p className='text-[10px] sm:text-xs
//                           tracking-[0.2em]
//                           uppercase'>

//               ANTIXR EYEWEAR

//             </p>

//             <h2 className='font-serif
//                            text-2xl sm:text-4xl
//                            lg:text-5xl
//                            leading-tight mt-3'>

//               Own Your
//               <span className='block italic'>
//                 Perspective.
//               </span>

//             </h2>

//             <button
//               onClick={() => navigate('/allProducts')}
//               className='mt-5
//                          inline-flex items-center gap-2
//                          bg-white text-[#0B1C1C]
//                          px-5 py-3
//                          rounded-full
//                          text-xs sm:text-sm
//                          font-medium
//                          hover:bg-[#B8D943]
//                          transition-colors'
//             >

//               Discover More

//               <ArrowUpRight size={16} />

//             </button>

//           </div>

//         </div>

//       </section>



//     </div>

//   )

// }

// export default Home
















// import React, { useState, useEffect, useRef } from 'react'
// import { useNavigate, Link } from 'react-router-dom'

// import {
//   Glasses,
//   ShieldCheck,
//   Truck,
//   ArrowUpRight,
//   Heart,
//   ShoppingCart,
//   Star,
//   ChevronLeft,
//   ChevronRight,
//   Sparkles
// } from 'lucide-react'

// import axios from 'axios'

// import HomePage_img from '../assets/images/HomePage_img.png'
// import Men_img from '../assets/images/Men_img.png'
// import Women_img from '../assets/images/Women_img.jpg'


// // Read saved products from browser storage
// const readStorage = (key) => {
//   try {
//     const saved = localStorage.getItem(key)
//     const parsed = saved ? JSON.parse(saved) : []

//     return Array.isArray(parsed) ? parsed : []
//   } catch {
//     return []
//   }
// }


// // Format product price
// const formatPrice = (price) => {
//   const amount = Number(price)

//   if (!Number.isFinite(amount)) {
//     return 'Price unavailable'
//   }

//   return `₹${amount.toLocaleString('en-IN')}`
// }


// function Home() {

//   const navigate = useNavigate()

//   const [products, setProducts] = useState([])
//   const [wishlistIds, setWishlistIds] = useState([])

//   const [activeIndex, setActiveIndex] = useState(0)
//   const [notice, setNotice] = useState('')

//   const carouselRef = useRef(null)


//   // =================================
//   // FETCH PRODUCTS
//   // =================================

//   useEffect(() => {

//     axios.get('http://localhost:5000/products')

//       .then((response) => {
//         setProducts(response.data)
//       })

//       .catch((err) => {
//         console.log('Products loading error:', err.message)
//       })

//   }, [])


//   // =================================
//   // LOAD WISHLIST
//   // =================================

//   useEffect(() => {

//     const savedWishlist = readStorage('antixr_wishlist')

//     setWishlistIds(
//       savedWishlist.map((item) => String(item.id))
//     )

//   }, [])


//   // =================================
//   // NOTICE MESSAGE
//   // =================================

//   useEffect(() => {

//     if (!notice) return

//     const timer = setTimeout(() => {
//       setNotice('')
//     }, 2500)

//     return () => clearTimeout(timer)

//   }, [notice])


//   // =================================
//   // FEATURED PRODUCTS
//   // =================================

//   const featuredProducts = products.slice(0, 10)


//   // Center first product when products load

//   useEffect(() => {

//     if (featuredProducts.length === 0) return

//     setActiveIndex(0)

//     const timer = setTimeout(() => {

//       const firstCard = carouselRef.current?.querySelector(
//         '[data-featured-card="true"]'
//       )

//       firstCard?.scrollIntoView({
//         behavior: 'smooth',
//         block: 'nearest',
//         inline: 'center'
//       })

//     }, 100)

//     return () => clearTimeout(timer)

//   }, [products.length])


//   // =================================
//   // UPDATE ACTIVE CAROUSEL CARD
//   // =================================

//   const handleCarouselScroll = () => {

//     const track = carouselRef.current

//     if (!track) return

//     const cards = Array.from(
//       track.querySelectorAll('[data-featured-card="true"]')
//     )

//     const centerPosition =
//       track.getBoundingClientRect().left + track.clientWidth / 2

//     let closestIndex = 0
//     let closestDistance = Infinity

//     cards.forEach((card, index) => {

//       const cardCenter =
//         card.getBoundingClientRect().left +
//         card.getBoundingClientRect().width / 2

//       const distance = Math.abs(centerPosition - cardCenter)

//       if (distance < closestDistance) {
//         closestDistance = distance
//         closestIndex = index
//       }

//     })

//     setActiveIndex(closestIndex)

//   }


//   // =================================
//   // CAROUSEL NAVIGATION
//   // =================================

//   const goToProduct = (index) => {

//     const track = carouselRef.current

//     if (!track) return

//     const cards = track.querySelectorAll(
//       '[data-featured-card="true"]'
//     )

//     if (!cards[index]) return

//     cards[index].scrollIntoView({
//       behavior: 'smooth',
//       block: 'nearest',
//       inline: 'center'
//     })

//   }


//   const moveCarousel = (direction) => {

//     let nextIndex = activeIndex + direction

//     if (nextIndex < 0) {
//       nextIndex = 0
//     }

//     if (nextIndex >= featuredProducts.length) {
//       nextIndex = featuredProducts.length - 1
//     }

//     goToProduct(nextIndex)

//   }


//   // =================================
//   // ADD / REMOVE WISHLIST
//   // =================================

//   const toggleWishlist = (product) => {

//     const savedWishlist = readStorage('antixr_wishlist')

//     const alreadySaved = savedWishlist.some(
//       (item) => String(item.id) === String(product.id)
//     )

//     let updatedWishlist

//     if (alreadySaved) {

//       updatedWishlist = savedWishlist.filter(
//         (item) => String(item.id) !== String(product.id)
//       )

//       setNotice('Removed from wishlist')

//     } else {

//       updatedWishlist = [...savedWishlist, product]

//       setNotice('Added to wishlist')

//     }

//     localStorage.setItem(
//       'antixr_wishlist',
//       JSON.stringify(updatedWishlist)
//     )

//     setWishlistIds(
//       updatedWishlist.map((item) => String(item.id))
//     )

//     window.dispatchEvent(
//       new Event('antixr:wishlist-updated')
//     )

//   }


//   // =================================
//   // ADD TO CART
//   // =================================

//   const addToCart = (product) => {

//     const savedCart = readStorage('antixr_cart')

//     const existingProduct = savedCart.find(
//       (item) => String(item.id) === String(product.id)
//     )

//     let updatedCart

//     if (existingProduct) {

//       updatedCart = savedCart.map((item) => {

//         if (String(item.id) === String(product.id)) {

//           return {
//             ...item,
//             quantity: (Number(item.quantity) || 1) + 1
//           }

//         }

//         return item

//       })

//     } else {

//       updatedCart = [
//         ...savedCart,
//         {
//           ...product,
//           quantity: 1
//         }
//       ]

//     }

//     localStorage.setItem(
//       'antixr_cart',
//       JSON.stringify(updatedCart)
//     )

//     window.dispatchEvent(
//       new Event('antixr:cart-updated')
//     )

//     setNotice('Added to your cart')

//   }


//   // =================================
//   // BADGE LABELS
//   // =================================

//   const badgeLabels = [
//     'ANTIXR EDIT',
//     'STYLE PICK',
//     'SIGNATURE',
//     'FEATURED'
//   ]


//   return (

//     <main className='w-full bg-[#F4F1EA] text-[#0B1C1C]'>

//       {/* ================================= */}
//       {/* 01 - HERO SECTION */}
//       {/* ================================= */}

//       <section className='relative w-full
//                           h-[620px] sm:h-[680px]
//                           lg:h-screen
//                           overflow-hidden'>

//         <img
//           src={HomePage_img}
//           alt='ANTIXR Premium Sunglasses Collection'
//           className='absolute inset-0
//                      w-full h-full
//                      object-cover
//                      object-[38%_center]
//                      lg:object-center'
//         />

//         {/* MOBILE OVERLAY */}

//         <div className='absolute inset-0
//                         bg-gradient-to-t
//                         from-white/95
//                         via-white/60
//                         to-transparent' />


//         {/* HERO CONTENT */}

//         <div className='absolute
//                         bottom-8 left-5 right-5
//                         sm:bottom-10 sm:left-8 sm:right-8
//                         lg:top-[30%] lg:bottom-auto
//                         lg:left-auto lg:right-[5%]
//                         lg:w-[42%] xl:w-[34%]
//                         2xl:w-[30%]
//                         flex flex-col items-start'>


//           <h1 className="w-full font-['Anton']
//                          text-[#0B1C1C]
//                          text-[clamp(42px,10vw,58px)]
//                          sm:text-[clamp(50px,7vw,66px)]
//                          lg:text-[clamp(42px,4.3vw,62px)]
//                          leading-[1.08]">

//             SHADES FOR

//             <span className='block text-[#557D18]'>
//               BOLDER DAYS
//             </span>

//           </h1>


//           <p className='hidden lg:block
//                         mt-5 w-full
//                         text-gray-600
//                         text-[clamp(13px,0.85vw,16px)]
//                         leading-[1.55]'>

//             Discover premium sunglasses designed for every moment.
//             Express your style, protect your eyes, and make every
//             day look brighter.

//           </p>


//           <button
//             onClick={() => navigate('/allProducts')}
//             className='mt-5 lg:mt-6
//                        inline-flex items-center
//                        justify-between gap-4
//                        bg-[#0B1C1C]
//                        text-white
//                        pl-6 pr-2.5 py-2
//                        sm:pl-7 sm:pr-3 sm:py-2.5
//                        rounded-full
//                        text-sm sm:text-base
//                        font-semibold
//                        whitespace-nowrap
//                        hover:bg-[#193333]
//                        transition-all duration-300
//                        group'
//           >

//             Shop Now

//             <span className='w-9 h-9 sm:w-10 sm:h-10
//                              flex items-center justify-center
//                              rounded-full
//                              bg-[#B8D943]
//                              text-[#0B1C1C]
//                              group-hover:rotate-45
//                              transition-transform duration-300'>

//               <ArrowUpRight size={20} />

//             </span>

//           </button>


//           {/* HERO FEATURES */}

//           <div className='hidden lg:grid
//                           grid-cols-3 w-full
//                           mt-9 pt-5
//                           border-t border-gray-300/70'>

//             <div className='flex items-center
//                             justify-start gap-2 pr-2'>

//               <Glasses size={23} />

//               <p className='text-sm leading-[1.5]'>
//                 Trendy
//                 <span className='block'>Designs</span>
//               </p>

//             </div>


//             <div className='flex items-center
//                             justify-center gap-2 px-2
//                             border-l border-gray-300/70'>

//               <ShieldCheck size={23} />

//               <p className='text-sm leading-[1.5]'>
//                 UV400
//                 <span className='block'>Protection</span>
//               </p>

//             </div>


//             <div className='flex items-center
//                             justify-end gap-2 pl-2
//                             border-l border-gray-300/70'>

//               <Truck size={23} />

//               <p className='text-sm leading-[1.5]'>
//                 Fast & Free
//                 <span className='block'>Shipping</span>
//               </p>

//             </div>

//           </div>

//         </div>

//       </section>



//       {/* ================================= */}
//       {/* 02 - MEN & WOMEN COLLECTION */}
//       {/* ================================= */}

//       <section className='w-full
//                           px-4 sm:px-6 lg:px-12
//                           py-14 sm:py-16 lg:py-20'>

//         <div className='max-w-[1200px] mx-auto'>

//           <div className='text-center mb-8 sm:mb-10'>

//             <p className='text-xs tracking-[0.22em]
//                           uppercase text-[#557D18]'>

//               FIND YOUR STYLE

//             </p>

//             <h2 className='font-serif
//                            text-2xl sm:text-3xl
//                            md:text-4xl mt-3'>

//               Shop by Collection

//             </h2>

//           </div>


//           <div className='grid grid-cols-2 gap-3 sm:gap-6'>

//             {/* MEN COLLECTION */}

//             <Link
//               to='/men'
//               className='group relative block
//                          overflow-hidden rounded-xl
//                          bg-[#E9E5DA]'
//             >

//               <img
//                 src={Men_img}
//                 alt='Men Sunglasses'
//                 className='w-full
//                            h-[190px] sm:h-[280px]
//                            lg:h-[380px]
//                            object-contain
//                            transition-transform
//                            duration-700
//                            group-hover:scale-105'
//               />

//               <div className='absolute inset-0
//                               bg-gradient-to-t
//                               from-black/60
//                               via-transparent
//                               to-transparent' />


//               <div className='absolute
//                               bottom-4 left-3
//                               sm:bottom-7 sm:left-7
//                               text-white'>

//                 <h3 className='font-serif
//                                text-lg sm:text-2xl
//                                lg:text-3xl'>

//                   Men

//                 </h3>

//                 <p className='text-[10px] sm:text-sm
//                               mt-1 flex items-center gap-1'>

//                   Explore Collection
//                   <ArrowUpRight size={14} />

//                 </p>

//               </div>

//             </Link>


//             {/* WOMEN COLLECTION */}

//             <Link
//               to='/women'
//               className='group relative block
//                          overflow-hidden rounded-xl
//                          bg-[#E9E5DA]'
//             >

//               <img
//                 src={Women_img}
//                 alt='Women Sunglasses'
//                 className='w-full
//                            h-[190px] sm:h-[280px]
//                            lg:h-[380px]
//                            object-contain
//                            transition-transform
//                            duration-700
//                            group-hover:scale-105'
//               />

//               <div className='absolute inset-0
//                               bg-gradient-to-t
//                               from-black/60
//                               via-transparent
//                               to-transparent' />


//               <div className='absolute
//                               bottom-4 left-3
//                               sm:bottom-7 sm:left-7
//                               text-white'>

//                 <h3 className='font-serif
//                                text-lg sm:text-2xl
//                                lg:text-3xl'>

//                   Women

//                 </h3>

//                 <p className='text-[10px] sm:text-sm
//                               mt-1 flex items-center gap-1'>

//                   Explore Collection
//                   <ArrowUpRight size={14} />

//                 </p>

//               </div>

//             </Link>

//           </div>

//         </div>

//       </section>



//       {/* ================================= */}
//       {/* 03 - FEATURED PRODUCTS CAROUSEL */}
//       {/* ================================= */}

//       <section className='w-full
//                           bg-[#EEEAE0]
//                           py-14 sm:py-16 lg:py-20
//                           overflow-hidden'>

//         <div className='max-w-[1500px] mx-auto'>


//           {/* HEADING */}

//           <div className='text-center
//                           px-4 sm:px-6
//                           mb-8 sm:mb-12'>

//             <p className='text-[10px] sm:text-xs
//                           tracking-[0.25em]
//                           uppercase text-[#557D18]'>

//               OUR COLLECTION

//             </p>

//             <h2 className='font-serif
//                            text-3xl sm:text-4xl
//                            md:text-5xl
//                            text-[#0B1C1C] mt-3'>

//               Featured Products

//             </h2>

//             <p className='text-xs sm:text-sm
//                           text-[#77776F]
//                           mt-3'>

//               Explore our eyewear collection and find your style.

//             </p>

//           </div>


//           {/* CAROUSEL AREA */}

//           <div className='relative w-full'>


//             {/* LEFT ARROW */}

//             <button
//               type='button'
//               onClick={() => moveCarousel(-1)}
//               disabled={activeIndex === 0}
//               aria-label='Previous products'
//               className='absolute z-20
//                          left-3 sm:left-5 lg:left-8
//                          top-1/2 -translate-y-1/2
//                          w-9 h-9 sm:w-11 sm:h-11
//                          rounded-full bg-white
//                          shadow-md
//                          flex items-center justify-center
//                          text-[#253531]
//                          hover:bg-[#B8D943]
//                          disabled:opacity-40
//                          transition-colors'
//             >

//               <ChevronLeft size={21} />

//             </button>


//             {/* PRODUCT TRACK */}

//             <div
//               ref={carouselRef}
//               onScroll={handleCarouselScroll}
//               className='w-full flex items-stretch
//                          gap-4 sm:gap-5
//                          overflow-x-auto
//                          snap-x snap-mandatory
//                          scroll-smooth
//                          py-5
//                          px-[11vw]
//                          sm:px-[calc((100%-300px)/2)]
//                          [scrollbar-width:none]
//                          [&::-webkit-scrollbar]:hidden'
//             >

//               {featuredProducts.map((product, index) => {

//                 const isWishlisted = wishlistIds.includes(
//                   String(product.id)
//                 )

//                 const isActive = activeIndex === index

//                 const badge = badgeLabels[index % badgeLabels.length]

//                 return (

//                   <article
//                     key={product.id}
//                     data-featured-card='true'
//                     className={`shrink-0
//                                 w-[78vw] max-w-[330px]
//                                 sm:w-[300px]
//                                 snap-center
//                                 rounded-2xl
//                                 bg-[#FBFAF7]
//                                 overflow-hidden
//                                 border border-[#E4DFD4]
//                                 transition-all duration-500
//                                 origin-center
//                                 ${isActive
//                                   ? 'scale-100 opacity-100 shadow-[0_14px_35px_rgba(38,34,24,0.14)]'
//                                   : 'scale-[0.94] opacity-85 shadow-sm'
//                                 }`}
//                   >


//                     {/* PRODUCT IMAGE */}

//                     <div className='relative
//                                     w-full
//                                     aspect-square
//                                     bg-[#F1EFEB]
//                                     overflow-hidden'>

//                       {/* PRODUCT BADGE */}

//                       <span className='absolute
//                                        top-3 left-3 z-10
//                                        px-3 py-1
//                                        rounded-full
//                                        bg-[#E8DFC9]
//                                        text-[#65573B]
//                                        text-[9px] sm:text-[10px]
//                                        font-semibold
//                                        tracking-wide'>

//                         {product.badge || badge}

//                       </span>


//                       {/* WISHLIST HEART */}

//                       <button
//                         type='button'
//                         onClick={() => toggleWishlist(product)}
//                         aria-label={
//                           isWishlisted
//                             ? 'Remove from wishlist'
//                             : 'Add to wishlist'
//                         }
//                         className='absolute
//                                    top-3 right-3 z-10
//                                    w-9 h-9
//                                    rounded-full
//                                    bg-white/90
//                                    flex items-center
//                                    justify-center
//                                    hover:bg-[#B8D943]
//                                    transition-colors'
//                       >

//                         <Heart
//                           size={19}
//                           strokeWidth={1.7}
//                           className={
//                             isWishlisted
//                               ? 'fill-[#557D18] text-[#557D18]'
//                               : 'text-[#253531]'
//                           }
//                         />

//                       </button>


//                       {/* PRODUCT IMAGE */}

//                       <img
//                         src={product.thumbnail}
//                         alt={product.altText || product.name}
//                         className='w-full h-full
//                                    object-contain p-5
//                                    transition-transform
//                                    duration-500
//                                    hover:scale-105'
//                       />

//                     </div>


//                     {/* PRODUCT DETAILS */}

//                     <div className='px-4 sm:px-5
//                                     pt-4 pb-4 sm:pb-5
//                                     flex flex-col'>

//                       <h3 className='font-serif
//                                      text-base sm:text-lg
//                                      text-[#24241F]
//                                      leading-snug
//                                      line-clamp-1'>

//                         {product.name}

//                       </h3>


//                       <p className='text-[11px] sm:text-xs
//                                     text-[#88847B]
//                                     leading-relaxed
//                                     mt-1
//                                     line-clamp-2
//                                     min-h-[32px]'>

//                         {product.description ||
//                           'Discover a style that makes every look your own.'}

//                       </p>


//                       {/* RATING - SHOW ONLY IF AVAILABLE */}

//                       {product.rating && (

//                         <div className='flex items-center
//                                         gap-1.5 mt-2'>

//                           <Star
//                             size={13}
//                             fill='#C69B45'
//                             stroke='#C69B45'
//                           />

//                           <span className='text-[11px]
//                                            text-[#665F51]'>

//                             {product.rating}

//                             {product.reviewCount
//                               ? ` (${product.reviewCount})`
//                               : ''
//                             }

//                           </span>

//                         </div>

//                       )}


//                       {/* PRICE AND CART */}

//                       <div className='flex items-center
//                                       justify-between
//                                       gap-2 mt-4'>

//                         <p className='text-base sm:text-lg
//                                       font-semibold
//                                       text-[#171713]'>

//                           {formatPrice(product.price)}

//                         </p>


//                         <button
//                           type='button'
//                           onClick={() => addToCart(product)}
//                           className='flex items-center
//                                      justify-center gap-2
//                                      rounded-full
//                                      bg-[#D7C5A3]
//                                      hover:bg-[#253531]
//                                      hover:text-white
//                                      text-[#342D21]
//                                      px-3 sm:px-4
//                                      py-2.5
//                                      text-[10px] sm:text-xs
//                                      font-medium
//                                      transition-colors duration-300'
//                         >

//                           <ShoppingCart size={14} />

//                           Add to Cart

//                         </button>

//                       </div>

//                     </div>

//                   </article>

//                 )

//               })}


//               {/* EMPTY PRODUCT MESSAGE */}

//               {featuredProducts.length === 0 && (

//                 <div className='w-full text-center py-12'>

//                   <p className='text-sm text-[#77776F]'>

//                     Products will appear here.

//                   </p>

//                 </div>

//               )}

//             </div>


//             {/* RIGHT ARROW */}

//             <button
//               type='button'
//               onClick={() => moveCarousel(1)}
//               disabled={
//                 featuredProducts.length === 0 ||
//                 activeIndex === featuredProducts.length - 1
//               }
//               aria-label='Next products'
//               className='absolute z-20
//                          right-3 sm:right-5 lg:right-8
//                          top-1/2 -translate-y-1/2
//                          w-9 h-9 sm:w-11 sm:h-11
//                          rounded-full bg-white
//                          shadow-md
//                          flex items-center justify-center
//                          text-[#253531]
//                          hover:bg-[#B8D943]
//                          disabled:opacity-40
//                          transition-colors'
//             >

//               <ChevronRight size={21} />

//             </button>

//           </div>


//           {/* PAGINATION DOTS */}

//           {featuredProducts.length > 1 && (

//             <div className='flex items-center
//                             justify-center gap-2 mt-5'>

//               {featuredProducts.map((product, index) => (

//                 <button
//                   key={product.id}
//                   type='button'
//                   onClick={() => goToProduct(index)}
//                   aria-label={`Show featured product ${index + 1}`}
//                   className={`rounded-full
//                               transition-all duration-300
//                     ${activeIndex === index
//                       ? 'w-6 h-2 bg-[#557D18]'
//                       : 'w-2 h-2 bg-[#C9C1B0] hover:bg-[#8D9B6A]'
//                     }`}
//                 />

//               ))}

//             </div>

//           )}


//           {/* VIEW ALL BUTTON */}

//           <div className='flex justify-center mt-8 sm:mt-10'>

//             <button
//               type='button'
//               onClick={() => navigate('/allProducts')}
//               className='inline-flex items-center gap-2
//                          border border-[#253531]
//                          text-[#253531]
//                          px-7 py-3
//                          rounded-full
//                          text-xs sm:text-sm
//                          font-medium
//                          hover:bg-[#253531]
//                          hover:text-white
//                          transition-colors duration-300'
//             >

//               View All Products

//               <ArrowUpRight size={17} />

//             </button>

//           </div>

//         </div>

//       </section>



//       {/* ================================= */}
//       {/* 04 - EXPLORE BY FRAME SHAPE */}
//       {/* ================================= */}

//       <section className='w-full
//                           px-4 sm:px-6 lg:px-12
//                           py-14 sm:py-16 lg:py-20'>

//         <div className='max-w-[1200px] mx-auto'>


//           {/* HEADING */}

//           <div className='flex items-end
//                           justify-between gap-4
//                           mb-8 sm:mb-10'>

//             <div>

//               <p className='text-[10px] sm:text-xs
//                             tracking-[0.22em]
//                             uppercase text-[#557D18]'>

//                 FIND YOUR FRAME

//               </p>

//               <h2 className='font-serif
//                              text-2xl sm:text-3xl
//                              md:text-4xl mt-3'>

//                 Explore by Shape

//               </h2>

//             </div>


//             <button
//               onClick={() => navigate('/allProducts')}
//               className='shrink-0
//                          text-[10px] sm:text-sm
//                          flex items-center gap-1
//                          text-[#557D18]
//                          hover:text-[#0B1C1C]'
//             >

//               View All
//               <ArrowUpRight size={15} />

//             </button>

//           </div>


//           {/* SHAPE CARDS */}

//           <div className='grid grid-cols-2
//                           sm:grid-cols-4
//                           gap-3 sm:gap-5'>


//             {/* AVIATOR */}

//             <Link
//               to='/allProducts'
//               className='group text-center'
//             >

//               <div className='aspect-[4/3]
//                               bg-[#EBE6DA]
//                               rounded-xl
//                               overflow-hidden
//                               flex items-center justify-center'>

//                 <img
//                   src='/images/frames/aviator.png'
//                   alt='Aviator Sunglasses'
//                   className='w-full h-full
//                              object-contain p-4
//                              group-hover:scale-110
//                              transition-transform duration-500'
//                 />

//               </div>

//               <h3 className='font-serif
//                              text-base sm:text-lg
//                              mt-3'>

//                 Aviator

//               </h3>

//             </Link>


//             {/* WAYFARER */}

//             <Link
//               to='/allProducts'
//               className='group text-center'
//             >

//               <div className='aspect-[4/3]
//                               bg-[#EBE6DA]
//                               rounded-xl
//                               overflow-hidden
//                               flex items-center justify-center'>

//                 <img
//                   src='/images/frames/wayfarer.png'
//                   alt='Wayfarer Sunglasses'
//                   className='w-full h-full
//                              object-contain p-4
//                              group-hover:scale-110
//                              transition-transform duration-500'
//                 />

//               </div>

//               <h3 className='font-serif
//                              text-base sm:text-lg
//                              mt-3'>

//                 Wayfarer

//               </h3>

//             </Link>


//             {/* ROUND */}

//             <Link
//               to='/allProducts'
//               className='group text-center'
//             >

//               <div className='aspect-[4/3]
//                               bg-[#EBE6DA]
//                               rounded-xl
//                               overflow-hidden
//                               flex items-center justify-center'>

//                 <img
//                   src='/images/frames/round.png'
//                   alt='Round Sunglasses'
//                   className='w-full h-full
//                              object-contain p-4
//                              group-hover:scale-110
//                              transition-transform duration-500'
//                 />

//               </div>

//               <h3 className='font-serif
//                              text-base sm:text-lg
//                              mt-3'>

//                 Round

//               </h3>

//             </Link>


//             {/* CAT EYE */}

//             <Link
//               to='/allProducts'
//               className='group text-center'
//             >

//               <div className='aspect-[4/3]
//                               bg-[#EBE6DA]
//                               rounded-xl
//                               overflow-hidden
//                               flex items-center justify-center'>

//                 <img
//                   src='/images/frames/cat-eye.png'
//                   alt='Cat Eye Sunglasses'
//                   className='w-full h-full
//                              object-contain p-4
//                              group-hover:scale-110
//                              transition-transform duration-500'
//                 />

//               </div>

//               <h3 className='font-serif
//                              text-base sm:text-lg
//                              mt-3'>

//                 Cat-Eye

//               </h3>

//             </Link>

//           </div>

//         </div>

//       </section>



//       {/* ================================= */}
//       {/* 05 - EDITORIAL CAMPAIGN */}
//       {/* ================================= */}

//       <section className='w-full
//                           px-4 sm:px-6 lg:px-12
//                           pb-14 sm:pb-20'>

//         <div className='relative
//                         max-w-[1200px]
//                         mx-auto
//                         h-[290px] sm:h-[370px]
//                         lg:h-[460px]
//                         rounded-2xl
//                         overflow-hidden
//                         bg-[#CFCBBE]'>

//           {/* CAMPAIGN IMAGE */}

//           <img
//             src='/images/HomeBrandShowcase.jpg'
//             alt='ANTIXR Eyewear Campaign'
//             className='absolute inset-0
//                        w-full h-full
//                        object-cover'
//           />


//           {/* OVERLAY */}

//           <div className='absolute inset-0
//                           bg-gradient-to-r
//                           from-black/65
//                           via-black/25
//                           to-transparent' />


//           {/* CAMPAIGN CONTENT */}

//           <div className='absolute
//                           left-[7%]
//                           top-1/2
//                           -translate-y-1/2
//                           max-w-[75%]
//                           sm:max-w-[55%]
//                           text-white'>

//             <p className='text-[9px] sm:text-xs
//                           tracking-[0.25em]
//                           uppercase'>

//               THE ANTIXR EDIT

//             </p>

//             <h2 className='font-serif
//                            text-3xl sm:text-4xl
//                            lg:text-6xl
//                            leading-tight mt-4'>

//               Own Your

//               <span className='block italic text-[#D7C58E]'>

//                 Perspective.

//               </span>

//             </h2>

//             <button
//               onClick={() => navigate('/allProducts')}
//               className='mt-6
//                          inline-flex items-center gap-2
//                          bg-white text-[#0B1C1C]
//                          px-5 sm:px-7 py-3
//                          rounded-full
//                          text-xs sm:text-sm
//                          font-semibold
//                          hover:bg-[#B8D943]
//                          transition-colors duration-300'
//             >

//               Discover Collection

//               <ArrowUpRight size={16} />

//             </button>

//           </div>

//         </div>

//       </section>



//       {/* ================================= */}
//       {/* 06 - WHY ANTIXR */}
//       {/* ================================= */}

//       <section className='w-full
//                           bg-[#EAE8DE]
//                           px-4 sm:px-6 lg:px-12
//                           py-14 sm:py-16 lg:py-20'>

//         <div className='max-w-[1200px] mx-auto'>

//           <div className='text-center mb-9 sm:mb-12'>

//             <p className='text-[10px] sm:text-xs
//                           tracking-[0.22em]
//                           uppercase text-[#557D18]'>

//               THE ANTIXR EXPERIENCE

//             </p>

//             <h2 className='font-serif
//                            text-2xl sm:text-3xl
//                            md:text-4xl mt-3'>

//               More than just eyewear.

//             </h2>

//           </div>


//           <div className='grid grid-cols-1
//                           sm:grid-cols-3 gap-5 sm:gap-8'>

//             {/* FEATURE 1 */}

//             <div className='flex flex-col
//                             items-center text-center
//                             px-4 py-5'>

//               <div className='w-14 h-14
//                               rounded-full bg-white
//                               flex items-center justify-center
//                               text-[#557D18]'>

//                 <Glasses size={25} />

//               </div>

//               <h3 className='font-serif
//                              text-lg sm:text-xl mt-4'>

//                 Personal Style

//               </h3>

//               <p className='text-xs sm:text-sm
//                             text-[#77776F]
//                             leading-relaxed
//                             mt-2 max-w-[260px]'>

//                 Explore different styles and
//                 discover the frames that reflect you.

//               </p>

//             </div>


//             {/* FEATURE 2 */}

//             <div className='flex flex-col
//                             items-center text-center
//                             px-4 py-5'>

//               <div className='w-14 h-14
//                               rounded-full bg-white
//                               flex items-center justify-center
//                               text-[#557D18]'>

//                 <Sparkles size={25} />

//               </div>

//               <h3 className='font-serif
//                              text-lg sm:text-xl mt-4'>

//                 Everyday Expression

//               </h3>

//               <p className='text-xs sm:text-sm
//                             text-[#77776F]
//                             leading-relaxed
//                             mt-2 max-w-[260px]'>

//                 Find eyewear that complements
//                 your everyday look and personality.

//               </p>

//             </div>


//             {/* FEATURE 3 */}

//             <div className='flex flex-col
//                             items-center text-center
//                             px-4 py-5'>

//               <div className='w-14 h-14
//                               rounded-full bg-white
//                               flex items-center justify-center
//                               text-[#557D18]'>

//                 <ShieldCheck size={25} />

//               </div>

//               <h3 className='font-serif
//                              text-lg sm:text-xl mt-4'>

//                 Made for Your Choice

//               </h3>

//               <p className='text-xs sm:text-sm
//                             text-[#77776F]
//                             leading-relaxed
//                             mt-2 max-w-[260px]'>

//                 Browse our collections and choose
//                 the eyewear that feels right for you.

//               </p>

//             </div>

//           </div>

//         </div>

//       </section>



//       {/* ================================= */}
//       {/* CART / WISHLIST NOTICE */}
//       {/* ================================= */}

//       {notice && (

//         <div className='fixed bottom-5 left-1/2
//                         -translate-x-1/2 z-[100]
//                         px-5 py-3
//                         rounded-full
//                         bg-[#253531]
//                         text-white
//                         text-xs sm:text-sm
//                         shadow-xl
//                         whitespace-nowrap'>

//           {notice}

//         </div>

//       )}

//     </main>

//   )

// }

// export default Home
















import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'

import {
  Glasses,
  ShieldCheck,
  Truck,
  ArrowUpRight,
  Heart,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react'

import axios from 'axios'

import HomePage_img from '../assets/images/HomePage_img.png'
import Men_img from '../assets/images/Men_img.png'
import Women_img from '../assets/images/Women_img.jpg'


function Home() {

  const navigate = useNavigate()

  // Products from the database
  const [products, setProducts] = useState([])

  // Products saved in the wishlist
  const [wishlistIds, setWishlistIds] = useState([])

  // Reference to the product carousel
  const carouselRef = useRef(null)


  // =====================================
  // 1. GET PRODUCTS FROM THE DATABASE
  // =====================================

  useEffect(() => {

    axios.get('http://localhost:5000/products')

      .then((response) => {
        setProducts(response.data)
      })

      .catch((error) => {
        console.log('Error loading products:', error.message)
      })

  }, [])


  // =====================================
  // 2. GET SAVED WISHLIST PRODUCTS
  // =====================================

  useEffect(() => {

    const savedWishlist = JSON.parse(
      localStorage.getItem('antixr_wishlist') || '[]'
    )

    const savedIds = savedWishlist.map((product) => {
      return String(product.id)
    })

    setWishlistIds(savedIds)

  }, [])


  // =====================================
  // 3. ADD OR REMOVE WISHLIST PRODUCT
  // =====================================

  const handleWishlist = (product) => {

    const savedWishlist = JSON.parse(
      localStorage.getItem('antixr_wishlist') || '[]'
    )

    // Check whether the product is already saved
    const productExists = savedWishlist.some((item) => {
      return String(item.id) === String(product.id)
    })

    let updatedWishlist

    if (productExists) {

      // Remove the product
      updatedWishlist = savedWishlist.filter((item) => {
        return String(item.id) !== String(product.id)
      })

    } else {

      // Add the product
      updatedWishlist = [...savedWishlist, product]

    }

    // Save the updated wishlist
    localStorage.setItem(
      'antixr_wishlist',
      JSON.stringify(updatedWishlist)
    )

    // Update the heart icon
    setWishlistIds(
      updatedWishlist.map((item) => String(item.id))
    )

  }


  // =====================================
  // 4. ADD PRODUCT TO CART
  // =====================================

  const handleAddToCart = (product) => {

    const savedCart = JSON.parse(
      localStorage.getItem('antixr_cart') || '[]'
    )

    // Check whether the product is already in the cart
    const productExists = savedCart.find((item) => {
      return String(item.id) === String(product.id)
    })

    let updatedCart

    if (productExists) {

      // Increase the quantity
      updatedCart = savedCart.map((item) => {

        if (String(item.id) === String(product.id)) {

          return {
            ...item,
            quantity: (Number(item.quantity) || 1) + 1
          }

        }

        return item

      })

    } else {

      // Add the product for the first time
      updatedCart = [
        ...savedCart,
        {
          ...product,
          quantity: 1
        }
      ]

    }

    // Save the updated cart
    localStorage.setItem(
      'antixr_cart',
      JSON.stringify(updatedCart)
    )

  }


  // =====================================
  // 5. MOVE THE PRODUCT CAROUSEL
  // =====================================

  const scrollProducts = (direction) => {

    if (carouselRef.current) {

      if (direction === 'left') {

        carouselRef.current.scrollBy({
          left: -320,
          behavior: 'smooth'
        })

      } else {

        carouselRef.current.scrollBy({
          left: 320,
          behavior: 'smooth'
        })

      }

    }

  }


  // Show only the first 10 products
  const featuredProducts = products.slice(0, 10)


  return (

    <main className='w-full bg-[#F4F1EA] text-[#0B1C1C]'>


      {/* ===================================== */}
      {/* 01. HERO SECTION */}
      {/* ===================================== */}

      <section className='relative w-full
                          h-[620px] sm:h-[680px]
                          lg:h-screen
                          overflow-hidden'>

        <img
          src={HomePage_img}
          alt='ANTIXR Premium Sunglasses'
          className='absolute inset-0
                     w-full h-full
                     object-cover
                     object-[38%_center]
                     lg:object-center'
        />


        {/* Mobile background overlay */}

        <div className='absolute inset-0
                        bg-gradient-to-t
                        from-white/95
                        via-white/60
                        to-transparent
                        lg:hidden'>
        </div>


        {/* Hero content */}

        <div className='absolute
                        bottom-8 left-5 right-5
                        sm:bottom-10 sm:left-8 sm:right-8
                        lg:top-[30%] lg:bottom-auto
                        lg:left-auto lg:right-[5%]
                        lg:w-[42%] xl:w-[34%]
                        2xl:w-[30%]
                        flex flex-col items-start'>

          <h1 className="w-full font-['Anton']
                         text-[#0B1C1C]
                         text-[clamp(42px,10vw,58px)]
                         sm:text-[clamp(50px,7vw,66px)]
                         lg:text-[clamp(42px,4.3vw,62px)]
                         leading-[1.08]">

            SHADES FOR

            <span className='block text-[#557D18]'>
              BOLDER DAYS
            </span>

          </h1>


          <p className='hidden lg:block
                        mt-5 w-full
                        text-gray-600
                        text-sm leading-relaxed'>

            Discover premium sunglasses designed for every moment.
            Express your style, protect your eyes, and make every
            day look brighter.

          </p>


          <button
            onClick={() => navigate('/allProducts')}
            className='mt-5 lg:mt-6
                       flex items-center gap-4
                       bg-[#0B1C1C]
                       text-white
                       pl-6 pr-2.5 py-2
                       sm:pl-7 sm:pr-3 sm:py-2.5
                       rounded-full
                       text-sm sm:text-base
                       font-semibold
                       hover:bg-[#193333]
                       transition-colors
                       group'>

            Shop Now

            <span className='w-9 h-9 sm:w-10 sm:h-10
                             flex items-center justify-center
                             rounded-full
                             bg-[#B8D943]
                             text-[#0B1C1C]
                             group-hover:rotate-45
                             transition-transform'>

              <ArrowUpRight size={20} />

            </span>

          </button>


          {/* Features shown on desktop */}

          <div className='hidden lg:grid
                          grid-cols-3 w-full
                          mt-9 pt-5
                          border-t border-gray-300/70'>

            <div className='flex items-center gap-2'>

              <Glasses size={23} />

              <p className='text-sm leading-relaxed'>
                Trendy
                <span className='block'>Designs</span>
              </p>

            </div>


            <div className='flex items-center
                            justify-center gap-2
                            border-l border-gray-300/70'>

              <ShieldCheck size={23} />

              <p className='text-sm leading-relaxed'>
                UV400
                <span className='block'>Protection</span>
              </p>

            </div>


            <div className='flex items-center
                            justify-end gap-2
                            border-l border-gray-300/70'>

              <Truck size={23} />

              <p className='text-sm leading-relaxed'>
                Fast & Free
                <span className='block'>Shipping</span>
              </p>

            </div>

          </div>

        </div>

      </section>



      {/* ===================================== */}
      {/* 02. SHOP BY COLLECTION */}
      {/* ===================================== */}

      <section className='w-full
                          px-4 sm:px-6 lg:px-12
                          py-14 sm:py-16 lg:py-20'>

        <div className='max-w-[1200px] mx-auto'>

          <div className='text-center mb-8 sm:mb-10'>

            <p className='text-xs tracking-[0.22em]
                          uppercase text-[#557D18]'>

              FIND YOUR STYLE

            </p>

            <h2 className='font-serif
                           text-2xl sm:text-3xl
                           md:text-4xl mt-3'>

              Shop by Collection

            </h2>

          </div>


          <div className='grid grid-cols-2 gap-3 sm:gap-6'>

            {/* Men */}

            <Link
              to='/men'
              className='group relative block
                         overflow-hidden rounded-xl'>

              <img
                src={Men_img}
                alt='Men Sunglasses'
                className='w-full
                           h-[190px] sm:h-[280px]
                           lg:h-[380px]
                           object-contain
                           transition-transform duration-500
                           group-hover:scale-105'
              />

              <div className='absolute inset-0
                              bg-gradient-to-t
                              from-black/60
                              to-transparent' />

              <div className='absolute
                              bottom-4 left-3
                              sm:bottom-7 sm:left-7
                              text-white'>

                <h3 className='font-serif
                               text-lg sm:text-2xl
                               lg:text-3xl'>

                  Men

                </h3>

                <p className='text-xs sm:text-sm
                              mt-1 flex items-center gap-1'>

                  Explore Collection
                  <ArrowUpRight size={14} />

                </p>

              </div>

            </Link>


            {/* Women */}

            <Link
              to='/women'
              className='group relative block
                         overflow-hidden rounded-xl'>

              <img
                src={Women_img}
                alt='Women Sunglasses'
                className='w-full
                           h-[190px] sm:h-[280px]
                           lg:h-[380px]
                           object-contain
                           transition-transform duration-500
                           group-hover:scale-105'
              />

              <div className='absolute inset-0
                              bg-gradient-to-t
                              from-black/60
                              to-transparent' />

              <div className='absolute
                              bottom-4 left-3
                              sm:bottom-7 sm:left-7
                              text-white'>

                <h3 className='font-serif
                               text-lg sm:text-2xl
                               lg:text-3xl'>

                  Women

                </h3>

                <p className='text-xs sm:text-sm
                              mt-1 flex items-center gap-1'>

                  Explore Collection
                  <ArrowUpRight size={14} />

                </p>

              </div>

            </Link>

          </div>

        </div>

      </section>



      {/* ===================================== */}
      {/* 03. FEATURED PRODUCTS */}
      {/* ===================================== */}

      <section className='w-full
                          bg-[#EEEAE0]
                          py-14 sm:py-16 lg:py-20
                          overflow-hidden'>

        <div className='max-w-[1400px] mx-auto'>


          {/* Heading */}

          <div className='text-center px-4 mb-9 sm:mb-12'>

            <p className='text-xs tracking-[0.22em]
                          uppercase text-[#557D18]'>

              OUR COLLECTION

            </p>

            <h2 className='font-serif
                           text-3xl sm:text-4xl
                           md:text-5xl mt-3'>

              Featured Products

            </h2>

            <p className='text-xs sm:text-sm
                          text-[#77776F] mt-3'>

              Explore eyewear that matches your style.

            </p>

          </div>


          {/* Product carousel */}

          <div className='relative px-4 sm:px-6 lg:px-10'>


            {/* Left arrow */}

            <button
              type='button'
              onClick={() => scrollProducts('left')}
              aria-label='Previous products'
              className='absolute z-10
                         left-5 top-1/2 -translate-y-1/2
                         w-10 h-10 sm:w-11 sm:h-11
                         rounded-full bg-white shadow-md
                         flex items-center justify-center
                         hover:bg-[#B8D943]
                         transition-colors'>

              <ChevronLeft size={21} />

            </button>


            {/* Product cards */}

            <div
              ref={carouselRef}
              className='flex gap-4 sm:gap-5
                         overflow-x-auto
                         scroll-smooth
                         snap-x snap-mandatory
                         py-5
                         px-10
                         [scrollbar-width:none]
                         [&::-webkit-scrollbar]:hidden'>

              {featuredProducts.map((product, index) => {

                return (

                  <article
                    key={product.id}
                    className='shrink-0
                               w-[250px] sm:w-[280px]
                               md:w-[300px]
                               snap-center
                               rounded-xl
                               bg-[#FBFAF7]
                               border border-[#E4DFD4]
                               overflow-hidden
                               shadow-sm
                               hover:shadow-lg
                               transition-shadow duration-300'>


                    {/* Product image */}

                    <div className='relative
                                    w-full aspect-square
                                    bg-[#F1EFEB]'>

                      <span className='absolute
                                       top-3 left-3 z-10
                                       rounded-full
                                       bg-[#E8DFC9]
                                       px-3 py-1
                                       text-[10px]
                                       font-semibold
                                       text-[#65573B]'>

                        {index === 0 ? 'FEATURED' : 'ANTIXR EDIT'}

                      </span>


                      {/* Wishlist button */}

                      <button
                        type='button'
                        onClick={() => handleWishlist(product)}
                        aria-label='Toggle wishlist'
                        className='absolute top-3 right-3 z-10
                                   w-9 h-9 rounded-full
                                   bg-white
                                   flex items-center justify-center
                                   hover:bg-[#B8D943]'>

                        <Heart
                          size={19}
                          className={
                            wishlistIds.includes(String(product.id))
                              ? 'fill-[#557D18] text-[#557D18]'
                              : 'text-[#253531]'
                          }
                        />

                      </button>


                      <img
                        src={product.thumbnail}
                        alt={product.altText || product.name}
                        className='w-full h-full
                                   object-contain p-5'
                      />

                    </div>


                    {/* Product information */}

                    <div className='p-4 sm:p-5'>

                      <h3 className='font-serif
                                     text-base sm:text-lg
                                     text-[#24241F]'>

                        {product.name}

                      </h3>

                      <p className='text-xs
                                    text-[#88847B]
                                    mt-2'>

                        Discover a style that makes
                        every look your own.

                      </p>


                      <div className='flex items-center
                                      justify-between gap-2 mt-5'>

                        <p className='text-base sm:text-lg
                                      font-semibold'>

                          ₹{Number(product.price).toLocaleString('en-IN')}

                        </p>


                        <button
                          type='button'
                          onClick={() => handleAddToCart(product)}
                          className='flex items-center gap-2
                                     rounded-full
                                     bg-[#D7C5A3]
                                     text-[#342D21]
                                     px-3 py-2.5
                                     text-[10px] sm:text-xs
                                     font-medium
                                     hover:bg-[#253531]
                                     hover:text-white
                                     transition-colors'>

                          <ShoppingCart size={14} />

                          Add to Cart

                        </button>

                      </div>

                    </div>

                  </article>

                )

              })}


              {/* Show this message when no products are available */}

              {featuredProducts.length === 0 && (

                <p className='w-full text-center
                              text-sm text-[#77776F]
                              py-12'>

                  No products available.

                </p>

              )}

            </div>


            {/* Right arrow */}

            <button
              type='button'
              onClick={() => scrollProducts('right')}
              aria-label='Next products'
              className='absolute z-10
                         right-5 top-1/2 -translate-y-1/2
                         w-10 h-10 sm:w-11 sm:h-11
                         rounded-full bg-white shadow-md
                         flex items-center justify-center
                         hover:bg-[#B8D943]
                         transition-colors'>

              <ChevronRight size={21} />

            </button>

          </div>


          {/* View all button */}

          <div className='flex justify-center mt-8'>

            <button
              onClick={() => navigate('/allProducts')}
              className='flex items-center gap-2
                         border border-[#253531]
                         text-[#253531]
                         px-7 py-3 rounded-full
                         text-sm font-medium
                         hover:bg-[#253531]
                         hover:text-white
                         transition-colors'>

              View All Products
              <ArrowUpRight size={17} />

            </button>

          </div>

        </div>

      </section>



      {/* ===================================== */}
      {/* 04. EXPLORE BY FRAME SHAPE */}
      {/* ===================================== */}

      <section className='w-full
                          px-4 sm:px-6 lg:px-12
                          py-14 sm:py-16 lg:py-20'>

        <div className='max-w-[1200px] mx-auto'>

          <div className='text-center mb-8 sm:mb-10'>

            <p className='text-xs tracking-[0.22em]
                          uppercase text-[#557D18]'>

              FIND YOUR FRAME

            </p>

            <h2 className='font-serif
                           text-2xl sm:text-3xl
                           md:text-4xl mt-3'>

              Explore by Shape

            </h2>

          </div>


          <div className='grid grid-cols-2
                          sm:grid-cols-4 gap-3 sm:gap-5'>

            {/* Aviator */}

            <Link to='/allProducts' className='group text-center'>

              <div className='aspect-[4/3]
                              bg-[#EBE6DA]
                              rounded-xl overflow-hidden'>

                <img
                  src='/images/frames/aviator.png'
                  alt='Aviator sunglasses'
                  className='w-full h-full object-contain p-4
                             group-hover:scale-110
                             transition-transform duration-500'
                />

              </div>

              <h3 className='font-serif text-base sm:text-lg mt-3'>
                Aviator
              </h3>

            </Link>


            {/* Wayfarer */}

            <Link to='/allProducts' className='group text-center'>

              <div className='aspect-[4/3]
                              bg-[#EBE6DA]
                              rounded-xl overflow-hidden'>

                <img
                  src='/images/frames/wayfarer.png'
                  alt='Wayfarer sunglasses'
                  className='w-full h-full object-contain p-4
                             group-hover:scale-110
                             transition-transform duration-500'
                />

              </div>

              <h3 className='font-serif text-base sm:text-lg mt-3'>
                Wayfarer
              </h3>

            </Link>


            {/* Round */}

            <Link to='/allProducts' className='group text-center'>

              <div className='aspect-[4/3]
                              bg-[#EBE6DA]
                              rounded-xl overflow-hidden'>

                <img
                  src='/images/frames/round.png'
                  alt='Round sunglasses'
                  className='w-full h-full object-contain p-4
                             group-hover:scale-110
                             transition-transform duration-500'
                />

              </div>

              <h3 className='font-serif text-base sm:text-lg mt-3'>
                Round
              </h3>

            </Link>


            {/* Cat Eye */}

            <Link to='/allProducts' className='group text-center'>

              <div className='aspect-[4/3]
                              bg-[#EBE6DA]
                              rounded-xl overflow-hidden'>

                <img
                  src='/images/frames/cat-eye.png'
                  alt='Cat eye sunglasses'
                  className='w-full h-full object-contain p-4
                             group-hover:scale-110
                             transition-transform duration-500'
                />

              </div>

              <h3 className='font-serif text-base sm:text-lg mt-3'>
                Cat-Eye
              </h3>

            </Link>

          </div>

        </div>

      </section>



      {/* ===================================== */}
      {/* 05. BRAND CAMPAIGN BANNER */}
      {/* ===================================== */}

      <section className='w-full
                          px-4 sm:px-6 lg:px-12
                          pb-14 sm:pb-20'>

        <div className='relative
                        max-w-[1200px] mx-auto
                        h-[290px] sm:h-[370px]
                        lg:h-[460px]
                        rounded-2xl
                        overflow-hidden
                        bg-[#CFCBBE]'>

          <img
            src='/images/HomeBrandShowcase.jpg'
            alt='ANTIXR eyewear campaign'
            className='absolute inset-0
                       w-full h-full object-cover'
          />


          <div className='absolute inset-0
                          bg-gradient-to-r
                          from-black/65
                          via-black/25
                          to-transparent'>
          </div>


          <div className='absolute
                          left-[7%] top-1/2
                          -translate-y-1/2
                          max-w-[75%] sm:max-w-[55%]
                          text-white'>

            <p className='text-[10px] sm:text-xs
                          tracking-[0.22em] uppercase'>

              THE ANTIXR EDIT

            </p>

            <h2 className='font-serif
                           text-3xl sm:text-4xl
                           lg:text-6xl
                           leading-tight mt-4'>

              Own Your

              <span className='block italic text-[#D7C58E]'>
                Perspective.
              </span>

            </h2>

            <button
              onClick={() => navigate('/allProducts')}
              className='mt-6
                         flex items-center gap-2
                         bg-white text-[#0B1C1C]
                         px-5 sm:px-7 py-3
                         rounded-full
                         text-xs sm:text-sm
                         font-semibold
                         hover:bg-[#B8D943]
                         transition-colors'>

              Discover Collection

              <ArrowUpRight size={16} />

            </button>

          </div>

        </div>

      </section>



      {/* ===================================== */}
      {/* 06. WHY ANTIXR */}
      {/* ===================================== */}

      <section className='w-full
                          bg-[#EAE8DE]
                          px-4 sm:px-6 lg:px-12
                          py-14 sm:py-16 lg:py-20'>

        <div className='max-w-[1200px] mx-auto'>

          <div className='text-center mb-9 sm:mb-12'>

            <p className='text-xs tracking-[0.22em]
                          uppercase text-[#557D18]'>

              THE ANTIXR EXPERIENCE

            </p>

            <h2 className='font-serif
                           text-2xl sm:text-3xl
                           md:text-4xl mt-3'>

              More than just eyewear.

            </h2>

          </div>


          <div className='grid grid-cols-1
                          sm:grid-cols-3 gap-5 sm:gap-8'>


            <div className='flex flex-col
                            items-center text-center p-5'>

              <div className='w-14 h-14
                              rounded-full bg-white
                              flex items-center justify-center
                              text-[#557D18]'>

                <Glasses size={25} />

              </div>

              <h3 className='font-serif text-lg mt-4'>

                Personal Style

              </h3>

              <p className='text-xs sm:text-sm
                            text-[#77776F]
                            leading-relaxed
                            mt-2 max-w-[260px]'>

                Explore different styles and discover
                the frames that reflect you.

              </p>

            </div>


            <div className='flex flex-col
                            items-center text-center p-5'>

              <div className='w-14 h-14
                              rounded-full bg-white
                              flex items-center justify-center
                              text-[#557D18]'>

                <Sparkles size={25} />

              </div>

              <h3 className='font-serif text-lg mt-4'>

                Everyday Expression

              </h3>

              <p className='text-xs sm:text-sm
                            text-[#77776F]
                            leading-relaxed
                            mt-2 max-w-[260px]'>

                Find eyewear that complements your
                everyday look and personality.

              </p>

            </div>


            <div className='flex flex-col
                            items-center text-center p-5'>

              <div className='w-14 h-14
                              rounded-full bg-white
                              flex items-center justify-center
                              text-[#557D18]'>

                <ShieldCheck size={25} />

              </div>

              <h3 className='font-serif text-lg mt-4'>

                Made for Your Choice

              </h3>

              <p className='text-xs sm:text-sm
                            text-[#77776F]
                            leading-relaxed
                            mt-2 max-w-[260px]'>

                Browse our collections and choose
                the eyewear that feels right for you.

              </p>

            </div>

          </div>

        </div>

      </section>


    </main>

  )

}

export default Home
