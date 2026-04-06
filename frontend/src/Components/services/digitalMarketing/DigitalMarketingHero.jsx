import { useState } from "react";
import MeetingModal from "../../MeetingModal";

export const DigitalMarketingHero = () => {
  const [openMeeting, setOpenMeeting] = useState(false);
  return (
    <section className='w-full max-w-7xl mx-auto mb-8'>
      {/* Main Hero Card */}
      <div className="relative overflow-hidden bg-[url('/assets/digitalMarketingHero.jpg')] bg-cover bg-center bg-no-repeat flex p-8 md:p-16 antialiased my-8 rounded-[2.5rem] mb-8 min-h-[400px] md:min-h-[400px] items-center shadow-2xl transition-all duration-700 hover:shadow-orange-500/10">
        {/* Multi-layer Overlay for Depth: Darker on left for text legibility */}
        <div className='absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-0' />

        {/* Animated Accent Glow (Optional/Subtle) */}
        <div className='absolute -top-24 -left-24 w-96 h-96 bg-orange-500/10 blur-[120px] rounded-full' />

        <div className='relative z-10 flex flex-col items-start justify-center text-left w-full max-w-4xl'>
          {/* Badge: Added w-fit to ensure the background doesn't stretch and mb-4 for breathing room */}
          <span className='inline-block w-fit px-4 py-1.5 mb-6 text-[10px] md:text-xs font-bold tracking-[0.2em] text-white uppercase bg-[#242947] rounded-full border border-white/10'>
            Innovating Tomorrow
          </span>

          {/* Heading: Refined leading and tracking for better readability at large sizes */}
          <h1 className='text-3xl sm:text-3xl md:text-[3rem] lg:text-[4rem] leading-[0.9] font-bold text-white mb-8 tracking-tighter'>
            Digital{" "}
            <span className='text-secondary text-orange-500'>Marketing</span>
          </h1>

          {/* Description: Fixed the border-l alignment and adjusted opacity for better legibility */}
          <div className='max-w-md mb-10 border-l-2 border-orange-500/60 pl-6'>
            <p className='text-blue-50/80 text-base md:text-lg leading-relaxed backdrop-blur-[2px]'>
              Data-driven strategies designed to grow your brand, engage your
              audience, and maximize your ROI.
            </p>
          </div>

          {/* CTA Button: Removed unnecessary mt-8 since margin is handled by the element above */}
          <button
            onClick={() => setOpenMeeting(true)}
            className='px-8 py-4 bg-white text-[#242947] hover:bg-orange-500 hover:text-white transition-all duration-300 rounded-xl font-bold shadow-2xl flex items-center gap-3 group active:scale-95'
          >
            Have an Idea?
            <span className='group-hover:translate-x-1 transition-transform duration-300'>
              →
            </span>
          </button>
        </div>
      </div>

      {/* Floating Description Card */}
      <div className='relative z-20'>
        <div className='bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-4 md:p-8 border border-white/40'>
          <div className='flex flex-col items-center max-w-4xl mx-auto text-center'>
            {/* Animated Divider */}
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

export default DigitalMarketingHero;
