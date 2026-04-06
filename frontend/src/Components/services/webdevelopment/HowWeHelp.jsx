import { BarChart3, Medal, Trophy, Wrench } from "lucide-react";

export const HowWeHelp = () => {
  return (
    <section className='w-full bg-white rounded-4xl mb-8'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center'>
        {/* HEADER SECTION */}
        <div className='text-center pt-8'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight drop-shadow-sm'>
            Why Choose Our{" "}
            <span className='text-[#260552]'>Web Applications?</span>
          </h2>
          <div className='mt-4 w-20 h-1 bg-orange-400 mx-auto rounded-full'></div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className='w-full p-6 sm:p-10 md:p-14 '>
          {/* Grid: 1 column on mobile/small-tablet, 2 columns on desktop (lg) */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8'>
            {/* Card 1: Custom-Built Solutions */}
            <div className='group flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0 flex justify-center'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#260552] rounded-xl text-white group-hover:scale-110 transition-transform'>
                  <Wrench size={28} />
                </div>
              </div>
              <div className='text-center sm:text-left'>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  Custom-Built Solutions Aligned with Business Goals
                </h3>
                <p className='text-gray-500 text-sm md:text-base leading-relaxed'>
                  We develop tailored applications that directly support your
                  objectives, ensuring functionality and design deliver real
                  business value.
                </p>
              </div>
            </div>

            {/* Card 2: Responsive Design */}
            <div className='group flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0 flex justify-center'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#260552] rounded-xl text-white group-hover:scale-110 transition-transform'>
                  <Trophy size={28} />
                </div>
              </div>
              <div className='text-center sm:text-left'>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  Responsive and Browser-Compatible Designs
                </h3>
                <p className='text-gray-500 text-sm md:text-base leading-relaxed'>
                  Our applications are optimized for all screen sizes and modern
                  browsers, providing a seamless experience across devices and
                  platforms.
                </p>
              </div>
            </div>

            {/* Card 3: Secure Architecture */}
            <div className='group flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0 flex justify-center'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#260552] rounded-xl text-white group-hover:scale-110 transition-transform'>
                  <Medal size={28} />
                </div>
              </div>
              <div className='text-center sm:text-left'>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  Secure and Scalable Architecture
                </h3>
                <p className='text-gray-500 text-sm md:text-base leading-relaxed'>
                  Built with security and growth in mind, our solutions ensure
                  data protection while scaling effortlessly as your business
                  evolves.
                </p>
              </div>
            </div>

            {/* Card 4: Support & Optimization */}
            <div className='group flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0 flex justify-center'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#260552] rounded-xl text-white group-hover:scale-110 transition-transform'>
                  <BarChart3 size={28} />
                </div>
              </div>
              <div className='text-center sm:text-left'>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  Continuous Support and Performance Optimization
                </h3>
                <p className='text-gray-500 text-sm md:text-base leading-relaxed'>
                  We provide ongoing maintenance, monitoring, and enhancements
                  to keep your applications running at peak performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWeHelp;
