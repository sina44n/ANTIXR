import React from 'react'
import { Search, X } from 'lucide-react'







function SearchOverlay({ closeSearch }) {

  return (
    <div className='fixed inset-0 z-50 bg-[#111111]/95 backdrop-blur-md p-4 sm:p-6 md:p-10 lg:p-16 overflow-y-auto'>

      {/* Header */}
      <div className='flex justify-between items-center gap-4'>

        <h1 className='text-white text-3xl sm:text-4xl md:text-6xl font-semibold'> Search ANTIXR </h1>

        <button onClick={closeSearch} aria-label='Close search' className='text-white shrink-0 cursor-pointer'>
          <X size={28} className='sm:w-8 sm:h-8 md:w-9 md:h-9' />
        </button>

      </div>


      {/* Search Input */}
      <input type='text' placeholder='Looking for sunglasses, brands or styles?'
             className='w-full mt-8 sm:mt-10 bg-transparent border-b border-white py-4 sm:py-5 text-base 
                        sm:text-xl md:text-3xl text-white outline-none placeholder:text-gray-400' />


      {/* Trending Searches */}
      <div className='mt-8 sm:mt-10'>

        <h2 className='text-gray-400 text-xs sm:text-sm font-semibold mb-4 sm:mb-5'> TRENDING SEARCHES </h2>

        {['Aviator Sunglasses', 'Black Sunglasses', 'Retro Collection'].map((item) => (

          <div key={item} className='flex items-center gap-3 sm:gap-4 border-t border-white/20
                          py-4 sm:py-5 text-gray-300 text-sm sm:text-base'>
            <Search size={18} className='shrink-0' /> <p>{item}</p>
          </div>

        ))}

      </div>

    </div>
  )
}

export default SearchOverlay
