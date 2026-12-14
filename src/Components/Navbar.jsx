import React, { useState, useEffect } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Heart, Search, User, Menu, X, House } from 'lucide-react'
import SearchOverlay from './SearchOverlay.jsx'
import { useSelector } from 'react-redux'






function Navbar() {
  const [showSearch, setShowSearch] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const navigate = useNavigate()


  const navStyle = ({ isActive }) =>
    `px-3 lg:px-5 py-2 rounded-full text-sm font-medium
     whitespace-nowrap transition-all duration-300
     ${isActive ? 'bg-[#0B1C1C] text-white' : 'text-gray-700 hover:bg-gray-100'}`


  const mobileNavStyle = ({ isActive }) =>
    `flex items-center justify-center rounded-full p-3 transition-all duration-300
     ${isActive ? 'bg-white text-[#0B1C1C]' : 'text-white'}`

  // Close menu when another icon is clicked
  const closeMenu = () => { setShowMenu(false) }






  useEffect(() => {
    const handleScroll = () => { setIsScrolled(window.scrollY > 10) }

    window.addEventListener('scroll', handleScroll)

    return () => { window.removeEventListener('scroll', handleScroll) }
  }, [])





  // Get wishlist products from Redux
  const wishlistProducts = useSelector((state) => {
    return state.wishlist.products
  })

  // Total wishlist count
  const wishlistCount = wishlistProducts.length



  return (
    <>
      {/* Header */}
      {/* <header className='absolute top-0 left-0 z-30 w-full bg-white/95 md:bg-transparent
                         px-4 sm:px-6 md:px-8 lg:px-12 py-3'> */}
      <header className={`fixed top-0 left-0 z-50 w-full px-4 sm:px-6 md:px-8 lg:px-12 py-3
                         transition-all duration-300
      ${isScrolled ? 'bg-white/95 shadow-md backdrop-blur-md' : 'bg-white/95 md:bg-transparent'}`}>




        {/* Top Row */}
        <div className='flex items-center justify-between gap-3'>

          {/* Logo */}
          <Link to='/home' className='shrink-0' onClick={closeMenu}>
            <h1 className='text-[#0B1C1C] text-xl sm:text-2xl font-extrabold tracking-[0.15em] 
                           sm:tracking-[0.25em]'> ANTIXR </h1>
          </Link>



          {/* Desktop Navigation */}
          <nav className='hidden md:flex items-center gap-0.5 lg:gap-1
                          border border-gray-200 rounded-full p-1'>

            <NavLink to='/home' end className={navStyle}>Home</NavLink>
            <NavLink to='/men' className={navStyle}>Men</NavLink>
            <NavLink to='/women' className={navStyle}>Women</NavLink>
            <NavLink to='/about' className={navStyle}>About</NavLink>
            <NavLink to='/contact' className={navStyle}>Contact</NavLink>

          </nav>


          {/* Desktop Right Side */}
          <div className='hidden md:flex items-center gap-4 lg:gap-6
                          text-[#0B1C1C]'>

            {/* Search */}
            <button onClick={() => {
              closeMenu()
              setShowSearch(true)
            }}
              aria-label='Open search'
              className='flex items-center gap-2 border-b border-gray-400 pb-1.5 cursor-pointer'>
              <Search size={21} />
              <span className='hidden lg:block text-gray-500 text-sm'> Search </span>
            </button>



            {/* Wishlist */}
            {/* <Link to='/wishlist' aria-label='Wishlist' onClick={closeMenu}><Heart size={20} /></Link> */}
            {/* Wishlist Heart Icon */}
            <button
              type="button"
              onClick={() => navigate('/wishlist')}
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="relative flex items-center justify-center"
            >
              <Heart size={20} />

              {/* Wishlist Count Badge */}
              {wishlistCount > 0 && (
                <span
                  className="absolute -top-2 -right-3
                 w-5 h-5
                 flex items-center justify-center
                 rounded-full
                 bg-[#557D18]
                 text-white
                 text-xs font-medium"
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <Link to='/cart' aria-label='Shopping cart' onClick={closeMenu}><ShoppingCart size={20} /></Link>

            {/* Account */}
            <Link to='/account' aria-label='Account' onClick={closeMenu}><User size={20} /></Link>

          </div>

        </div>




        {/* Mobile Full Width Search */}
        <button
          onClick={() => {
            closeMenu()
            setShowSearch(true)
          }}
          aria-label='Open search'
          className='md:hidden mt-4 w-full flex items-center gap-3 bg-gray-100 border border-gray-200
                     rounded-full px-4 py-3 text-gray-500'
        ><Search size={20} />

          <span className='text-sm'> Search sunglasses, brands or styles... </span>
        </button>

      </header>




      {/* Mobile Bottom Navigation */}
      <nav className='md:hidden fixed bottom-4 left-4 right-4 z-40
                      bg-[#0B1C1C] rounded-full shadow-xl
                      px-3 py-2 flex items-center justify-between'>



        {/* Home */}
        <NavLink to='/home' end
                 className={mobileNavStyle}
                 onClick={closeMenu}
        >{({ isActive }) => (
          <div className='flex items-center gap-2'>
            <House size={22} />
            {isActive && (<span className='text-sm font-medium'>Home</span>)}
          </div>
        )}
        </NavLink>




        {/* Wishlist */}
        <NavLink to='/wishlist'
                 className={({ isActive }) => `${mobileNavStyle({ isActive })}
                            relative hover:bg-white hover:text-[#0B1C1C]` }
                 onClick={closeMenu}>


          {({ isActive }) => (
            <>
              {/* Wishlist Heart Icon */}
              <Heart size={22} />

              {/* Wishlist Count Badge */}
              {wishlistCount > 0 && (
                <span className={`absolute -top-0 -right-0 w-5 h-5 flex items-center justify-center
                      rounded-full text-xs font-medium
                      ${isActive ? 'bg-[#557D18] text-white' : 'bg-white text-[#557D18]' }`}
                > {wishlistCount} </span> )}
            </>
          )}
        </NavLink>



        {/* Cart */}
        <NavLink to='/cart' className={mobileNavStyle}
          onClick={closeMenu}> <ShoppingCart size={22} /> </NavLink>


        {/* Account */}
        <NavLink to='/account' className={mobileNavStyle}
          onClick={closeMenu}> <User size={22} /> </NavLink>


        {/* Menu */}
        <button onClick={() => setShowMenu(!showMenu)}
          aria-label='Toggle navigation menu'
          aria-expanded={showMenu}
          className='text-white p-3 rounded-full'
        >{showMenu ? <X size={22} /> : <Menu size={22} />}
        </button>

      </nav>




      {/* Mobile Menu */}
      {showMenu && (
        <nav className='md:hidden fixed bottom-24 left-4 right-4 z-40
                        bg-white rounded-full shadow-xl border
                        border-gray-100 p-2
                        flex items-center justify-between gap-1'>

          {['Men', 'Women', 'About', 'Contact'].map((item) => (

            <NavLink key={item} to={`/${item.toLowerCase()}`}
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex-1 text-center px-2 py-3 rounded-full
                               text-xs sm:text-sm font-medium whitespace-nowrap
                               transition-all duration-300

                              ${isActive ? 'bg-[#EAF4D3] text-[#0B1C1C]' : 'text-gray-700'}

                              hover:bg-[#EAF4D3] hover:text-[#0B1C1C] active:bg-[#EAF4D3]
                              focus-visible:outline-none
                              focus-visible:ring-2 focus-visible:ring-[#B8D943]`
              }> {item}
            </NavLink>

          ))}

        </nav>
      )}





      {/* Search Overlay */}
      {showSearch && (<SearchOverlay closeSearch={() => setShowSearch(false)} />)}

    </>
  )
}

export default Navbar












