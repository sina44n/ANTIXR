// import React from 'react'
// import Welcome_img from '../assets/images/Welcome-img.png'
// import WelcomeMobileView_img from '../assets/images/WelcomeMobileView_img.png'
// import { useNavigate } from 'react-router-dom'







// function Welcome() {
//   const navigate = useNavigate()



//   return (
//     <main className='relative w-full h-screen min-h-[100svh] overflow-hidden'>



//       {/* Responsive Background Image */}
//       <picture>
//         <source media='(max-width: 767px)' srcSet={WelcomeMobileView_img} />

//         <img src={Welcome_img} alt='ANTIXR Welcome'
//           className='absolute inset-0 w-full h-full object-cover object-center' />
//       </picture>




//       {/* Website Name - Mobile Only */}
//       <h1 className='absolute top-6 left-5 z-10 text-[#0B1C1C] text-2xl sm:text-3xl
//                font-extrabold tracking-[0.2em] md:hidden'> ANTIXR </h1>



//       {/* Go Shopping Button */}
//       <button type='button' onClick={() => navigate('/home')}
//               className='absolute bottom-6 sm:bottom-8 md:bottom-10 left-1/2 -translate-x-1/2
//                          w-[calc(100%-60px)] md:w-auto bg-white text-black md:bg-[#B8D943] md:text-[#0B1C1C]
//                          px-7 py-3 sm:px-10 sm:py-4 text-lg sm:text-xl md:text-2xl
//                          font-bold rounded-[15px] md:rounded-full cursor-pointer transition-all duration-300'
//             > Go Shopping ⟶
//       </button>



//     </main>
//   )
// }

// export default Welcome









import React from 'react'
import Welcome_img from '../assets/images/Welcome-img.png'
import WelcomeMobileView_img from '../assets/images/WelcomeMobileView_img.png'
import { useNavigate } from 'react-router-dom'

function Welcome() {
  const navigate = useNavigate()

  return (
    <main className='relative w-full h-[100dvh] min-h-[100svh] overflow-hidden'>

      {/* Responsive Background Image */}
      <picture className='absolute inset-0 block w-full h-full'>
        <source
          media='(max-width: 767px)'
          srcSet={WelcomeMobileView_img}
        />

        <img
          src={Welcome_img}
          alt='ANTIXR Welcome'
          className='absolute inset-0 w-full h-full object-cover object-center'
        />
      </picture>

      {/* Website Name - Mobile Only */}
      <h1 className='absolute top-6 left-5 z-10
                     text-[#0B1C1C] text-2xl sm:text-3xl
                     font-extrabold tracking-[0.2em] md:hidden'>
        ANTIXR
      </h1>

      {/* Go Shopping Button */}
      <button
        type='button'
        onClick={() => navigate('/home')}
        className='absolute bottom-6 sm:bottom-8 md:bottom-10
                   left-1/2 -translate-x-1/2
                   w-[calc(100%-60px)] md:w-auto
                   bg-white text-black
                   md:bg-[#B8D943] md:text-[#0B1C1C]
                   px-7 py-3 sm:px-10 sm:py-4
                   text-lg sm:text-xl md:text-2xl
                   font-bold rounded-[15px] md:rounded-full
                   cursor-pointer transition-all duration-300'
      >
        Go Shopping ⟶
      </button>

    </main>
  )
}

export default Welcome
