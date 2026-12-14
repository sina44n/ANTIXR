
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, ChevronDown } from 'lucide-react'

function About() {

  const navigate = useNavigate()

  // FAQ questions and answers
  const faqs = [
    {
      question: 'What is ANTIXR?',
      answer:
        'ANTIXR is an eyewear brand built around personal style and everyday expression. We bring together sunglasses for men and women, making it easier to find a look that feels like you.'
    },
    {
      question: 'What types of sunglasses does ANTIXR offer?',
      answer:
        'ANTIXR offers a collection of sunglasses for men and women in different styles, shapes and designs. Explore our Men and Women collections to discover the available options.'
    },
    {
      question: 'How do I choose the right sunglasses?',
      answer:
        'Start with a frame shape that complements your face and a style that suits your everyday look. You can explore the product images and descriptions on each product page before making your choice.'
    },
    {
      question: 'Where can I find product and lens details?',
      answer:
        'You can find the available product information, frame details, lens details and other specifications on the individual product page. We recommend checking these details before placing your order.'
    },
    {
      question: 'How can I place an order?',
      answer:
        'Browse our collection, select the sunglasses you like, add them to your cart and continue to checkout. Follow the instructions displayed during checkout to complete your order.'
    },
    {
      question: 'How can I track my order?',
      answer:
        'Once your order is placed, check your account or the order confirmation details for available order updates and tracking information.'
    },
    {
      question: 'Can I return or exchange a product?',
      answer:
        'Return and exchange eligibility depends on the applicable store policy and the condition of the product. Please review the return policy on our website or contact our support team before requesting a return or exchange.'
    },
    {
      question: 'Which payment methods are available?',
      answer:
        'The payment methods currently supported will be displayed during checkout. You can review the available options before completing your purchase.'
    }
  ]

  // Only one FAQ can be open at a time
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (

    <main className='w-full bg-[#F4F1EA] text-[#0B1C1C]'>

      {/* ============================= */}
      {/* ABOUT HERO SECTION */}
      {/* ============================= */}

      <section className='w-full px-4 sm:px-6 lg:px-10
                          pt-16 sm:pt-20 lg:pt-24
                          pb-16 sm:pb-20'>


        <div className='max-w-[1100px] mx-auto
                text-center
                translate-y-18
                min-[772px]:max-[1022px]:translate-y-10
                lg:translate-y-10'>

          <p className='text-xs sm:text-sm
                        tracking-[0.25em] uppercase
                        text-[#557D18] font-medium'>

            THE ANTIXR STORY

          </p>

          <h1 className='font-serif
                         text-4xl sm:text-5xl
                         md:text-6xl lg:text-7xl
                         leading-tight
                         mt-5'>

            See the world.
            <br />

            <span className='italic text-[#557D18]'>
              Your way.
            </span>

          </h1>

          <p className='max-w-[650px] mx-auto
                        text-sm sm:text-base
                        md:text-lg
                        text-[#77776F]
                        leading-relaxed
                        mt-6'>

            More than just an accessory, sunglasses
            are a reflection of who you are.
            ANTIXR brings together everyday eyewear
            and individual style, helping you express
            yourself with confidence.

          </p>

          <button
            type='button'
            onClick={() => navigate('/allProducts')}
            className='inline-flex items-center
                       justify-center gap-3
                       mt-8
                       px-7 sm:px-9 py-3.5
                       bg-[#253531]
                       text-white text-sm
                       rounded-full
                       hover:bg-[#0B1C1C]
                       transition-colors duration-300'
          >

            Explore Collection

            <ArrowUpRight size={17} />

          </button>

        </div>

      </section>


      {/* ============================= */}
      {/* BRAND STORY SECTION */}
      {/* ============================= */}

      <section className='w-full bg-[#EAE8DE]
                          px-4 sm:px-6 lg:px-10
                          py-16 sm:py-20 lg:py-24'>

        <div className='max-w-[1100px] mx-auto
                        grid grid-cols-1
                        lg:grid-cols-2
                        gap-8 sm:gap-12
                        lg:gap-20
                        items-center'>

          {/* LEFT SIDE */}

          <div>

            <p className='text-xs sm:text-sm
                          tracking-[0.22em] uppercase
                          text-[#557D18] font-medium'>

              WHO WE ARE

            </p>

            <h2 className='font-serif
                           text-3xl sm:text-4xl
                           md:text-5xl
                           leading-tight mt-5'>

              Style is personal.
              <br />

              <span className='italic text-[#557D18]'>
                Make it yours.
              </span>

            </h2>

          </div>


          {/* RIGHT SIDE */}

          <div className='flex flex-col gap-5'>

            <p className='text-sm sm:text-base
                          leading-[1.9]
                          text-[#66665F]'>

              We believe the right pair of sunglasses
              can bring an entire look together.
              It is about finding a frame that feels
              natural, reflects your personality and
              fits into your everyday life.

            </p>

            <p className='text-sm sm:text-base
                          leading-[1.9]
                          text-[#66665F]'>

              That is the idea behind ANTIXR.
              A space to explore different eyewear
              styles, discover your favourites and
              choose the pair that feels right for you.

            </p>

          </div>

        </div>

      </section>


      {/* ============================= */}
      {/* OUR APPROACH SECTION */}
      {/* ============================= */}

      <section className='w-full px-4 sm:px-6 lg:px-10
                          py-16 sm:py-20 lg:py-24'>

        <div className='max-w-[1100px] mx-auto'>

          {/* HEADING */}

          <div className='text-center mb-10 sm:mb-14'>

            <p className='text-xs sm:text-sm
                          tracking-[0.22em] uppercase
                          text-[#557D18] font-medium'>

              THE ANTIXR APPROACH

            </p>

            <h2 className='font-serif
                           text-3xl sm:text-4xl
                           md:text-5xl mt-4'>

              Designed around your style.

            </h2>

            <p className='text-sm sm:text-base
                          text-[#77776F]
                          max-w-[550px] mx-auto
                          mt-4 leading-relaxed'>

              Discover eyewear that fits your
              personality, your preferences and
              the way you see the world.

            </p>

          </div>


          {/* THREE CONTENT CARDS */}

          <div className='grid grid-cols-1
                          sm:grid-cols-3
                          gap-4 sm:gap-5'>

            {/* CARD 1 */}

            <div className='bg-white rounded-xl
                            p-6 sm:p-7 lg:p-8'>

              <span className='text-sm
                               text-[#557D18]
                               tracking-widest'>

                01

              </span>

              <h3 className='font-serif
                             text-xl sm:text-2xl
                             mt-5'>

                Find Your Style

              </h3>

              <p className='text-sm
                            leading-relaxed
                            text-[#77776F]
                            mt-3'>

                Explore different frame shapes
                and designs to find the look
                that feels most like you.

              </p>

            </div>


            {/* CARD 2 */}

            <div className='bg-white rounded-xl
                            p-6 sm:p-7 lg:p-8'>

              <span className='text-sm
                               text-[#557D18]
                               tracking-widest'>

                02

              </span>

              <h3 className='font-serif
                             text-xl sm:text-2xl
                             mt-5'>

                Everyday Expression

              </h3>

              <p className='text-sm
                            leading-relaxed
                            text-[#77776F]
                            mt-3'>

                From simple everyday looks
                to standout styles, choose
                eyewear that expresses you.

              </p>

            </div>


            {/* CARD 3 */}

            <div className='bg-white rounded-xl
                            p-6 sm:p-7 lg:p-8'>

              <span className='text-sm
                               text-[#557D18]
                               tracking-widest'>

                03

              </span>

              <h3 className='font-serif
                             text-xl sm:text-2xl
                             mt-5'>

                Made for Everyone

              </h3>

              <p className='text-sm
                            leading-relaxed
                            text-[#77776F]
                            mt-3'>

                Discover our men's and
                women's collections and
                explore styles for every taste.

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ============================= */}
      {/* COLLECTION SECTION */}
      {/* ============================= */}

      <section className='w-full bg-[#253531]
                          text-white
                          px-4 sm:px-6 lg:px-10
                          py-16 sm:py-20 lg:py-24'>

        <div className='max-w-[1100px] mx-auto
                        flex flex-col
                        md:flex-row
                        items-start md:items-center
                        justify-between gap-8'>

          <div className='max-w-[600px]'>

            <p className='text-xs sm:text-sm
                          tracking-[0.22em] uppercase
                          text-[#B8D943]'>

              EXPLORE ANTIXR

            </p>

            <h2 className='font-serif
                           text-3xl sm:text-4xl
                           md:text-5xl
                           leading-tight mt-4'>

              Find the pair
              <br />

              <span className='italic text-[#B8D943]'>
                that feels like you.
              </span>

            </h2>

            <p className='text-sm sm:text-base
                          text-white/65
                          leading-relaxed
                          mt-5 max-w-[480px]'>

              Explore our eyewear collections
              and discover your next favourite look.

            </p>

          </div>


          {/* COLLECTION BUTTONS */}

          <div className='flex flex-wrap gap-3'>

            <button
              type='button'
              onClick={() => navigate('/men')}
              className='flex items-center gap-3
                         rounded-full
                         px-6 py-3.5
                         bg-white text-[#253531]
                         text-sm font-medium
                         hover:bg-[#B8D943]
                         transition-colors duration-300'
            >

              Shop Men

              <ArrowUpRight size={17} />

            </button>


            <button
              type='button'
              onClick={() => navigate('/women')}
              className='flex items-center gap-3
                         rounded-full
                         px-6 py-3.5
                         border border-white/40
                         text-white text-sm
                         hover:bg-white
                         hover:text-[#253531]
                         transition-colors duration-300'
            >

              Shop Women

              <ArrowUpRight size={17} />

            </button>

          </div>

        </div>

      </section>


      {/* ============================= */}
      {/* FAQ SECTION */}
      {/* ============================= */}

      <section className='w-full
                          bg-gradient-to-b
                          from-[#E8F5F4]
                          to-[#F4F1EA]
                          px-4 sm:px-6 lg:px-10
                          py-16 sm:py-20 lg:py-24'>

        <div className='max-w-[1100px] mx-auto'>

          {/* FAQ HEADING */}

          <div className='text-center mb-8 sm:mb-10'>

            <h2 className='font-serif
                           text-3xl sm:text-4xl
                           md:text-5xl'>

              Need to <span className='italic'>Know?</span>

            </h2>

            <p className='text-sm sm:text-base
                          md:text-lg
                          text-[#555F5D]
                          mt-3'>

              Get clarity on products, orders, and more.

            </p>

          </div>


          {/* FAQ ACCORDION */}

          <div className='flex flex-col gap-3 sm:gap-4'>

            {faqs.map((faq, index) => {

              const isOpen = openFAQ === index

              return (

                <div
                  key={index}
                  className='bg-white rounded-xl
                             shadow-[0_3px_10px_rgba(0,0,0,0.07)]
                             overflow-hidden'
                >

                  {/* QUESTION BUTTON */}

                  <button
                    type='button'
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className='w-full flex items-center
                               justify-between gap-4
                               px-5 sm:px-7
                               py-5 sm:py-6
                               text-left'
                  >

                    <span className='text-sm sm:text-base
                                     md:text-lg
                                     font-medium
                                     text-[#253531]'>

                      {faq.question}

                    </span>


                    {/* DROPDOWN ICON */}

                    <span className={`shrink-0
                                      w-8 h-8
                                      rounded-full
                                      bg-[#F1F4F3]
                                      flex items-center
                                      justify-center
                                      text-[#253531]
                                      transition-transform
                                      duration-300
                                      ${isOpen ? 'rotate-180' : ''}`}>

                      <ChevronDown size={18} />

                    </span>

                  </button>


                  {/* ANSWER */}

                  {isOpen && (

                    <div className='px-5 sm:px-7
                                    pb-5 sm:pb-6
                                    border-t border-[#F0F0EC]'>

                      <p className='text-sm sm:text-base
                                    text-[#77776F]
                                    leading-[1.8]
                                    pt-4 max-w-[900px]'>

                        {faq.answer}

                      </p>

                    </div>

                  )}

                </div>

              )

            })}

          </div>


          {/* FAQ BOTTOM TEXT */}

          <div className='text-center mt-10 sm:mt-12'>

            <p className='text-sm text-[#77776F]'>

              Still have questions?

            </p>

            <button
              type='button'
              onClick={() => navigate('/contact')}
              className='inline-flex items-center
                         gap-2 mt-3
                         text-sm font-semibold
                         text-[#557D18]
                         hover:text-[#0B1C1C]
                         transition-colors'
            >

              Get in touch

              <ArrowUpRight size={16} />

            </button>

          </div>

        </div>

      </section>

    </main>

  )

}

export default About
