import { useState } from "react";
import MeetingModal from "../../MeetingModal";

export const ERPCRMhero = () => {
  const [openMeeting, setOpenMeeting] = useState(false);
  return (
    <section className='w-full max-w-7xl mx-auto mb-8'>
      {/* Main Hero Card */}
      <div className="relative overflow-hidden bg-[url('/assets/ERPCRMhero.jpg')] bg-cover bg-center bg-no-repeat flex p-8 md:p-16 antialiased my-8 rounded-[2.5rem] mb-8 min-h-[400px] md:min-h-[400px] items-center shadow-2xl transition-all duration-700 hover:shadow-orange-500/10">
        {/* Multi-layer Overlay for Depth: Darker on left for text legibility */}
        <div className='absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-0' />

        {/* Animated Accent Glow (Optional/Subtle) */}
        <div className='absolute -top-24 -left-24 w-96 h-96 bg-orange-500/10 blur-[120px] rounded-full' />

        <div className='relative z-10 flex flex-col justify-start text-start w-full'>
          <h1 className='text-3xl sm:text-3xl md:text-[3rem] lg:text-[4rem] leading-[0.85] font-semibold text-white mb-6 tracking-tighter'>
            ERP & CRM <span className='text-secondary'>Solutions</span>
          </h1>

          <p className='text-blue-50/70 text-base md:text-sm leading-relaxed max-w-md my-6 border-l-2 border-orange-500/50 pl-6 backdrop-blur-[2px]'>
            Efficient business operations and strong customer relationships are
            the backbone of any successful organization. At Qubitz, our ERP and
            CRM Implementation services help businesses streamline processes,
            improve collaboration, and manage customer interactions effectively.
            We provide end-to-end solutions that align technology with your
            business goals.
          </p>

          <div className='mt-8'>
            <button
              onClick={() => setOpenMeeting(true)}
              className='px-10 py-4 bg-white text-[#242947] hover:bg-orange-500 hover:text-white transition-all duration-300 rounded-2xl font-bold shadow-xl flex items-center gap-3 group active:scale-95'
            >
              Have an Idea?
              <span className='group-hover:translate-x-2 transition-transform duration-300'>
                →
              </span>
            </button>
          </div>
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

export default ERPCRMhero;
