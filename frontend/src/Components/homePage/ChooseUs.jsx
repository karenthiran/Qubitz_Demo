const ChooseUs = () => {
  return (
    <section className='relative mx-auto max-w-7xl bg-[#ffffff] py-4 sm:py-8 overflow-hidden rounded-4xl mb-8'>
      {/* Background blur shapes */}
      <div className='absolute inset-0 opacity-20 pointer-events-none'>
        <div className='absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl' />
        <div className='absolute bottom-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-tr from-pink-100 to-blue-100 rounded-full blur-3xl' />
      </div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <h2 className='text-3xl sm:text-5xl font-bold text-gray-900 mb-12 sm:mb-8'>
          Why Choose Us
        </h2>

        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          {/* LEFT COLUMN */}
          <div className='space-y-8 sm:space-y-8'>
            {[
              {
                title: "Strategy-Driven Excellence",
                desc: "Every solution we deliver is backed by deep research, clear strategy, and a results-focused mindset—ensuring impact, not just output.",
              },
              {
                title: "Unified Digital Expertise",
                desc: "From advanced software engineering to high-performing digital marketing, we offer integrated solutions that align technology with business vision.",
              },
              {
                title: "Precision, Trust & Long-Term Partnership",
                desc: "We value quality, transparency, and long-term relationships—delivering with precision while supporting your growth at every stage.",
              },
            ].map((item, i) => (
              <div key={i} className='flex items-start gap-4 sm:gap-6'>
                <div className='flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-[#232A42] rounded-full flex items-center justify-center text-lg sm:text-2xl font-bold text-orange-500'>
                  {i + 1}
                </div>
                <div>
                  <h3 className='text-xl sm:text-2xl font-semibold text-gray-900 mb-2'>
                    {item.title}
                  </h3>
                  <p className='text-gray-600 text-sm sm:text-base leading-relaxed'>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className='relative h-[380px] sm:h-[420px] lg:h-full min-h-[380px] flex justify-center'>
            {/* CENTER IMAGE */}
            <div className='absolute inset-x-0 top-1/2 -translate-y-1/2 w-4/5 sm:w-3/5 max-w-xl mx-auto z-20'>
              <img
                src='/clientLogos/chooseus1.png'
                alt='Technology illustration'
                className='w-full h-auto drop-shadow-2xl'
              />
            </div>

            {/* FLOATING IMAGES */}
            <img
              src='/clientLogos/chooseus2.png'
              className='absolute top-4 left-4 sm:top-0 sm:left-0 w-32 sm:w-48 lg:w-64 rounded-lg shadow-lg
              animate-[float_3s_ease-in-out_infinite]'
            />

            <img
              src='/clientLogos/chooseus3.png'
              className='absolute top-4 right-4 sm:top-0 sm:right-0 w-32 sm:w-48 lg:w-64 rounded-lg shadow-lg
              animate-[float_4s_ease-in-out_infinite]'
            />

            <img
              src='/clientLogos/chooseus4.png'
              className='absolute bottom-4 right-6 sm:bottom-0 sm:right-10 w-32 sm:w-48 lg:w-64 rounded-lg shadow-lg
              animate-[float_5s_ease-in-out_infinite]'
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseUs;
