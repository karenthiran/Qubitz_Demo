import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import MeetingModal from "../MeetingModal";

export const AskForMeeting = () => {
  const [openMeeting, setOpenMeeting] = useState(false);

  return (
    <div className='relative w-full rounded-[2rem] bg-white mb-8 shadow-sm overflow-hidden md:overflow-visible'>
      {/* Main Container: 
          - Mobile: flex-col, centered items
          - Desktop: flex-row, space-between
      */}
      <div className='relative z-10 flex flex-col md:flex-row items-center justify-between px-6 py-12 md:py-0 md:px-16 min-h-[450px] lg:min-h-[420px]'>
        {/* Left: Text Content */}
        <div className='text-gray-800 max-w-lg text-center md:text-left z-20'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight'>
            Have a project in mind?
          </h2>
          <p className='text-xl sm:text-2xl md:text-3xl font-medium mt-4 text-gray-600'>
            Let's talk to us
          </p>
        </div>

        {/* Center/Bottom: Character Image */}
        <div className='relative my-8 md:my-0 w-full md:w-auto flex justify-center'>
          <img
            src='/assets/aboutAskMeetingBoy.png'
            alt='Boy with laptop'
            className='
              /* Mobile/Tablet: Relative flow */
              relative w-[180px] sm:w-[220px] 
              /* Desktop: Absolute positioning to "break" out of the box */
               md:left-1/2 md:-translate-x-1/2 md:-bottom-10 lg:-bottom-5
              md:w-[240px] lg:w-[320px] 
              pointer-events-none animate-[float_3s_ease-in-out_infinite]
              z-50
            '
          />
        </div>

        {/* Right: CTA Button */}
        <div className='mt-4 md:mt-0 flex flex-col items-center md:items-end z-20'>
          <button
            onClick={(e) => {
              e.preventDefault();
              setOpenMeeting(true);
            }}
            className='group bg-gray-900 hover:bg-orange-500 text-white font-semibold text-base sm:text-lg px-6 py-3 sm:px-8 sm:py-4 rounded-full shadow-xl flex items-center gap-3 transition-all duration-300 active:scale-95'
          >
            Schedule a meeting
            <FaArrowRight className='group-hover:translate-x-1 transition-transform' />
          </button>
        </div>
      </div>

      <MeetingModal open={openMeeting} onClose={() => setOpenMeeting(false)} />
    </div>
  );
};

export default AskForMeeting;
