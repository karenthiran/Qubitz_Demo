import {
  ShieldCheckIcon,
  Sparkles,
  TabletSmartphone,
  User,
} from "lucide-react";

export const WhyChooseOurMobileApplication = () => {
  return (
    <section className='w-full bg-white rounded-4xl mb-8'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* HEADER SECTION */}
        <div className='text-center pt-8'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight drop-shadow-sm '>
            Why Choose Our{" "}
            <span className='text-[#260552]'>Mobile Applications?</span>
          </h2>
          <div className='mt-4 w-20 h-1 bg-orange-400 mx-auto rounded-full'></div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className=' p-5 sm:p-8 md:p-12'>
          {/* Responsive Grid: 1 column on mobile, 2 columns on medium+ */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10'>
            {/* Card 1: Native and Cross-Platform */}
            <div className='flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#260552] rounded-xl text-white'>
                  <TabletSmartphone size={28} />
                </div>
              </div>
              <div>
                <h3 className='text-lg md:text-xl font-bold text-gray-900 mb-2'>
                  Native and Cross-Platform App Development
                </h3>
                <p className='text-gray-500 text-sm md:text-base leading-relaxed'>
                  We build high-quality native and cross-platform mobile apps
                  that ensure consistent performance and reach across Android
                  and iOS devices.
                </p>
              </div>
            </div>

            {/* Card 2: User-Centric Design */}
            <div className='flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#260552] rounded-xl text-white'>
                  <User size={28} />
                </div>
              </div>
              <div>
                <h3 className='text-lg md:text-xl font-bold text-gray-900 mb-2'>
                  User-Centric UI/UX Design
                </h3>
                <p className='text-gray-500 text-sm md:text-base leading-relaxed'>
                  Our design approach focuses on usability and intuitive
                  interactions, creating engaging experiences that users love.
                </p>
              </div>
            </div>

            {/* Card 3: Security */}
            <div className='flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#260552] rounded-xl text-white'>
                  <ShieldCheckIcon size={28} />
                </div>
              </div>
              <div>
                <h3 className='text-lg md:text-xl font-bold text-gray-900 mb-2'>
                  Optimized Performance and Data Security
                </h3>
                <p className='text-gray-500 text-sm md:text-base leading-relaxed'>
                  We ensure fast, reliable app performance while safeguarding
                  user data through robust security standards.
                </p>
              </div>
            </div>

            {/* Card 4: Maintenance */}
            <div className='flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#260552] rounded-xl text-white'>
                  <Sparkles size={28} />
                </div>
              </div>
              <div>
                <h3 className='text-lg md:text-xl font-bold text-gray-900 mb-2'>
                  Ongoing Maintenance and Feature Enhancements
                </h3>
                <p className='text-gray-500 text-sm md:text-base leading-relaxed'>
                  We provide continuous updates, improvements, and support to
                  keep your mobile applications future-ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseOurMobileApplication;
