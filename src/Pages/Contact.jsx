import React, { useState } from 'react'





function Contact() {
  const [selectedTopic, setSelectedTopic] = useState('Advisory')

  const topics = ['Advisory', 'Speaking', 'Investment', 'Press', 'Other']

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Your message has been submitted!')
  }




  return (
    <section className='w-full bg-[#F4F1EA] px-4 sm:px-6 md:px-8 lg:px-10
                        py-12 sm:py-16 lg:py-20'>

      {/* Centered Main Container */}
      <div className='w-full max-w-[1200px] mx-auto pt-[35px]'>

        {/* Contact Layout */}
        <div className='w-full grid grid-cols-1 xl:grid-cols-2 gap-10 sm:gap-12 xl:gap-20
                        items-start'>

          {/* LEFT CONTENT */}
          <div className='w-full min-w-0'>

            <p className='text-[10px] sm:text-xs tracking-[0.2em] uppercase
                          text-[#77766F] mb-5'> CONTACT </p>

            <h1 className='font-serif text-[#171717] text-4xl sm:text-5xl
                           md:text-6xl leading-[1.08] tracking-tight'>
              Talk to our <br /> support <span className='text-[#405C4B]'>team.</span>
            </h1>

            <p className='w-full max-w-[430px] text-[#696963] text-xs sm:text-sm
                          leading-7 mt-6'>
              Advisory, a talk, an investment or a story you're writing.
              Send a few lines and I'll reply myself, usually within two
              working days.
            </p>





            {/* CONTACT DETAILS */}
            <div className='w-full mt-12 sm:mt-16 xl:mt-24 border-t border-[#DAD8D0]'>

              {[
                ['EMAIL', 'hello@yourbrand.com'],
                ['BASED IN', 'Your City, Your Country'],
                ['REPLY TIME', 'Within two working days'],
                ['OPEN TO', 'Collaborations · Partnerships']
              ].map(([label, value]) => (

                <div key={label}
                     className='w-full flex items-center justify-between gap-4 sm:gap-6 
                                py-4 sm:py-5 md:py-6 border-b border-[#DAD8D0]'>

                  {/* Left Label */}
                  <p className='shrink-0 text-[9px] sm:text-[10px] md:text-xs
                      tracking-widest text-[#77766F]'>{label} </p>

                  {/* Right Value */}
                  <p className='min-w-0 flex-1 text-right text-[10px] sm:text-xs md:text-sm
                      text-[#252520] break-words'> {value} </p>

                </div>
              ))}

            </div>

          </div>






          {/* RIGHT CONTENT - FORM */}
          <div className='w-full min-w-0 bg-[#FCFBF8] border border-[#E8E5DE]
                          rounded-xl p-5 sm:p-7 md:p-8 lg:p-10 shadow-sm'>

            <p className='text-[9px] sm:text-[10px] tracking-[0.18em]
                          text-[#85837B] uppercase mb-2'> SEND A NOTE </p>

            <h2 className='font-serif text-2xl sm:text-3xl text-[#171717] mb-7'>
              A few lines is plenty.
            </h2>


            <form onSubmit={handleSubmit}>





              {/* NAME AND EMAIL */}
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>

                <div className='w-full min-w-0'>

                  <label className='block text-[9px] tracking-widest text-[#77766F] mb-2'>
                    NAME
                  </label>

                  <input type='text' placeholder='Your name' required
                    className='w-full box-border bg-[#F4F1EA] border border-[#E7E3DB] rounded-md 
                                    px-3 py-3 text-xs outline-none focus:border-[#405C4B]'/>

                </div>


                <div className='w-full min-w-0'>
                  <label className='block text-[9px] tracking-widest text-[#77766F] mb-2'>
                    EMAIL
                  </label>

                  <input type='email' placeholder='you@example.com' required
                    className='w-full box-border bg-[#F4F1EA] border border-[#E7E3DB] rounded-md 
                                   px-3 py-3 text-xs outline-none focus:border-[#405C4B]'/>
                </div>

              </div>






              {/* TOPIC BUTTONS */}
              <div className='mt-6'>

                <label className='block text-[9px] tracking-widest text-[#77766F] mb-3'>
                  WHAT IS IT ABOUT?
                </label>

                <div className='flex flex-wrap gap-2'>

                  {topics.map((topic) => (

                    <button key={topic} type='button'
                      onClick={() => setSelectedTopic(topic)}
                      className={`rounded-full px-3 py-2 text-[10px] transition-colors duration-200
                        ${selectedTopic === topic ?
                          'bg-[#405C4B] text-white' : 'bg-[#F4F1EA] text-[#45453F] hover:bg-[#E9E6DE]'}`}
                    > {topic} </button>

                  ))}

                </div>

              </div>






              {/* MESSAGE */}
              <div className='mt-6'>

                <label className='block text-[9px] tracking-widest text-[#77766F] mb-2'>
                  MESSAGE
                </label>

                <textarea rows='5' placeholder='What are you working on, and where could I help?'
                  required
                  className='w-full box-border bg-[#F4F1EA] border border-[#E7E3DB]
                             rounded-md px-3 py-3 text-xs resize-y outline-none
                             focus:border-[#405C4B]'/>

              </div>





              {/* SUBMIT BUTTON */}
              <button
                type='submit'
                className='w-full mt-5 bg-[#304C3D] hover:bg-[#243C30]
                           text-white rounded-md py-3.5 text-xs font-medium
                           transition-colors duration-200'
              > Send message </button>

            </form>



            <p className='text-[9px] text-[#929087] leading-relaxed mt-5'>
              Your details stay with us. No newsletters, no follow-up sequences. </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact
