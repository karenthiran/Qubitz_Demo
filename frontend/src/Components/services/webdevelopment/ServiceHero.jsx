import { useState } from "react";
import MeetingModal from "../../MeetingModal";

export const ServiceHero = () => {
  const [openMeeting, setOpenMeeting] = useState(false);

  return (
    <section className='w-full max-w-7xl mx-auto'>
      {/* Main Hero Card */}
      <div className='relative overflow-hidden bg-primary flex p-8 md:p-16 antialiased my-8 rounded-[2.5rem] mb-8 min-h-[400px] md:min-h-[500px] items-center shadow-2xl transition-all duration-700 hover:shadow-orange-500/10'>
        {/* Background Image Layer */}
        <div
          className="absolute inset-0 z-0 transition-all duration-700 
          bg-[url('/assets/servicesHero.png')] 
          bg-no-repeat 
          /* Mobile: Center and cover */
          bg-center bg-cover 
          /* Large Screens: Align to right and contain to ensure full visibility */
          lg:bg-right lg:bg-contain lg:translate-x-[-5%]"
        />

        {/* Multi-layer Overlay: Adjusted for Desktop to fade into the image */}
        <div className='absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent lg:via-black/20 lg:to-transparent z-1' />

        {/* Animated Accent Glow */}
        <div className='absolute -top-24 -left-24 w-96 h-96 bg-orange-500/10 blur-[120px] rounded-full' />

        {/* Content Grid */}
        <div className='relative z-10 grid grid-cols-1 lg:grid-cols-2 w-full items-center'>
          <div className='flex flex-col justify-start text-start w-full'>
            <h1 className='text-xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl leading-tight'>
              <span className='block whitespace-nowrap'>Web and Mobile</span>
              <span className='text-[#F68414] block'>App Development</span>
            </h1>

            <p className='text-gray-200 text-base md:text-sm leading-relaxed max-w-md my-6 border-l-2 border-orange-500/50 pl-6 backdrop-blur-[2px]'>
              We build high-performance applications that are secure, scalable,
              and user-centric. Our solutions deliver seamless digital
              experiences using modern technologies.
            </p>

            <div className='mt-8'>
              <button
                onClick={() => setOpenMeeting(true)}
                className='px-10 py-4 bg-white text-[#242947] hover:bg-orange-500 hover:text-white transition-all duration-300 rounded-2xl font-bold shadow-xl flex items-center gap-3 group active:scale-95 w-fit'
              >
                Have an Idea?
                <span className='group-hover:translate-x-2 transition-transform duration-300'>
                  →
                </span>
              </button>
            </div>
          </div>

          {/* Spacer for the right side on large screens to let image show */}
          <div className='hidden lg:block h-full w-full' />
        </div>
      </div>

      {/* Floating Description Card */}
      <div className='relative z-20'>
        <div className='bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-4 md:p-8 border border-white/40'>
          <div className='flex flex-col items-center max-w-4xl mx-auto text-center'>
            <div className='w-20 h-1.5 bg-gradient-to-r from-[#242947] to-orange-500 rounded-full mb-4' />
            <p className='text-xl md:text-3xl text-gray-800'>
              "We create intuitive, visually engaging, and user-centered digital
              experiences. Our services focus on{" "}
              <span className='text-black font-semibold relative inline-block'>
                usability, aesthetics, and functionality
              </span>
              "
            </p>
          </div>
        </div>
      </div>

      <MeetingModal open={openMeeting} onClose={() => setOpenMeeting(false)} />
    </section>
  );
};

export default ServiceHero;
