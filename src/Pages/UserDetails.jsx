
import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  Heart,
  MapPin,
  User,
  LogOut,
  ShoppingBag,
  Star,
  ArrowRight
} from 'lucide-react'

function UserDetails() {

  const navigate = useNavigate()

  // Replace these empty arrays with your actual user data/API data.
  const orders = []
  const wishlistItems = []
  const addresses = []
  const reviews = []

  // Account statistics
  const stats = [
    {
      title: 'Total Orders',
      count: orders.length,
      icon: Package
    },
    {
      title: 'Wishlist Items',
      count: wishlistItems.length,
      icon: Heart
    },
    {
      title: 'Reviews',
      count: reviews.length,
      icon: Star
    },
    {
      title: 'Saved Addresses',
      count: addresses.length,
      icon: MapPin
    }
  ]

  // Sidebar navigation
  const menuItems = [
    {
      name: 'Dashboard',
      icon: LayoutDashboard,
      path: '/userdetails',
      active: true
    },
    {
      name: 'Orders',
      icon: Package,
      path: '/orders'
    },
    {
      name: 'Wishlist',
      icon: Heart,
      path: '/wishlist'
    },
    {
      name: 'Addresses',
      icon: MapPin,
      path: '/addresses'
    },
    {
      name: 'Profile',
      icon: User,
      path: '/profile'
    }
  ]

  return (

    <section className='w-full min-h-screen bg-[#F4F1EA]
                    px-4 sm:px-6 lg:px-10
                    pt-24 sm:pt-14
                    min-[643px]:max-[766px]:!pt-32
                    pb-10'>

      <div className='w-full max-w-[1100px] mx-auto'>

        {/* PAGE HEADING */}

        {/* <div className='text-center mb-8 sm:mb-10'> */}
        <div className='text-center mb-8 sm:mb-10 translate-y-7'>

          <h1 className='font-serif text-2xl sm:text-3xl
                         text-[#0B1C1C]'>
            My Account
          </h1>

          <p className='text-sm text-[#77776F] mt-2'>
            Welcome back!
          </p>

        </div>


        {/* DASHBOARD LAYOUT */}

        <div className='grid grid-cols-1
                        lg:grid-cols-[220px_1fr]
                        gap-5 sm:gap-7 lg:gap-6'>


          {/* LEFT SIDEBAR */}

          <aside className='w-full bg-white rounded-xl
                            overflow-hidden h-fit'>

            <nav className='grid grid-cols-2
                            sm:grid-cols-3
                            lg:grid-cols-1'>

              {menuItems.map((item) => {

                const Icon = item.icon

                return (

                  <button
                    key={item.name}
                    type='button'
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center
                                gap-2.5 sm:gap-3
                                px-4 sm:px-5
                                py-3.5 sm:py-4
                                text-left text-sm
                                transition-colors duration-200
                      ${item.active
                        ? 'bg-[#253531] text-white'
                        : 'text-[#696960] hover:bg-[#F4F1EA]'
                      }`}
                  >

                    <Icon size={17} strokeWidth={1.8} />

                    <span>{item.name}</span>

                  </button>

                )

              })}


              {/* LOGOUT */}

              <button
                type='button'
                onClick={() => navigate('/home')}
                className='w-full flex items-center
                           gap-2.5 sm:gap-3
                           px-4 sm:px-5
                           py-3.5 sm:py-4
                           text-left text-sm
                           text-red-500
                           hover:bg-red-50
                           transition-colors duration-200'
              >

                <LogOut size={17} strokeWidth={1.8} />

                <span>Logout</span>

              </button>

            </nav>

          </aside>


          {/* RIGHT DASHBOARD CONTENT */}

          <div className='w-full min-w-0 flex flex-col gap-6'>


            {/* STATISTIC CARDS */}

            <div className='grid grid-cols-2
                            sm:grid-cols-2
                            xl:grid-cols-4
                            gap-3 sm:gap-4'>

              {stats.map((stat) => {

                const Icon = stat.icon

                return (

                  <div
                    key={stat.title}
                    className='bg-white rounded-xl
                               p-4 sm:p-5
                               flex flex-col items-center
                               justify-center text-center
                               min-h-[125px] sm:min-h-[145px]'
                  >

                    <div className='w-10 h-10
                                    rounded-full
                                    bg-[#F4F1EA]
                                    flex items-center
                                    justify-center
                                    text-[#557D18]'>

                      <Icon size={19} strokeWidth={1.8} />

                    </div>

                    <h3 className='text-xl sm:text-2xl
                                   font-semibold
                                   text-[#0B1C1C] mt-2'>

                      {stat.count}

                    </h3>

                    <p className='text-xs sm:text-sm
                                  text-[#77776F] mt-1'>

                      {stat.title}

                    </p>

                  </div>

                )

              })}

            </div>


            {/* RECENT ORDERS */}

            <div className='w-full bg-white
                            rounded-xl overflow-hidden'>

              {/* SECTION HEADING */}

              <div className='flex items-center
                              justify-between
                              px-4 sm:px-5
                              py-4 border-b
                              border-[#EEECE6]'>

                <h2 className='font-serif
                               text-lg sm:text-xl
                               text-[#0B1C1C]'>

                  Recent Orders

                </h2>

                <button
                  type='button'
                  onClick={() => navigate('/orders')}
                  className='flex items-center gap-1
                             text-xs sm:text-sm
                             text-[#557D18]
                             hover:text-[#0B1C1C]
                             transition-colors'
                >

                  View All

                  <ArrowRight size={15} />

                </button>

              </div>


              {/* ORDER LIST */}

              {orders.length > 0 ? (

                <div className='w-full'>

                  {orders.slice(0, 3).map((order) => (

                    <div
                      key={order.id}
                      className='flex flex-wrap
                                 items-center justify-between
                                 gap-3 px-4 sm:px-5
                                 py-5 border-b
                                 border-[#EEECE6]'
                    >

                      <div className='flex items-center gap-3'>

                        <div className='w-12 h-12
                                        rounded-lg
                                        bg-[#F4F1EA]
                                        flex items-center
                                        justify-center'>

                          <ShoppingBag
                            size={21}
                            className='text-[#557D18]'
                          />

                        </div>

                        <div>

                          <p className='text-sm font-semibold
                                        text-[#0B1C1C]'>

                            #{order.id}

                          </p>

                          <p className='text-xs
                                        text-[#88877F] mt-1'>

                            {order.date} · {order.items} items

                          </p>

                        </div>

                      </div>


                      <div className='flex items-center gap-3'>

                        <span className='text-xs
                                         px-3 py-1
                                         rounded-full
                                         bg-[#EDF5E9]
                                         text-[#557D18]'>

                          {order.status}

                        </span>

                        <p className='text-sm font-semibold
                                      text-[#0B1C1C]'>

                          ₹{order.total}

                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              ) : (

                /* NO ORDERS MESSAGE */

                <div className='flex flex-col
                                items-center justify-center
                                text-center
                                px-4 py-12 sm:py-16'>

                  <div className='w-14 h-14
                                  rounded-full
                                  bg-[#F4F1EA]
                                  flex items-center
                                  justify-center'>

                    <Package
                      size={25}
                      className='text-[#557D18]'
                    />

                  </div>

                  <h3 className='text-base sm:text-lg
                                 font-semibold
                                 text-[#0B1C1C] mt-4'>

                    No orders yet

                  </h3>

                  <p className='text-sm
                                text-[#88877F]
                                mt-2 max-w-[300px]'>

                    Your recent orders will appear here
                    once you start shopping.

                  </p>

                  <button
                    type='button'
                    onClick={() => navigate('/home')}
                    className='mt-5
                               px-6 py-3
                               rounded-lg
                               bg-[#253531]
                               text-white
                               text-sm font-medium
                               hover:bg-[#0B1C1C]
                               transition-colors'
                  >

                    Start Shopping

                  </button>

                </div>

              )}

            </div>

          </div>

        </div>

      </div>

    </section>

  )

}

export default UserDetails
