import { FiActivity } from "react-icons/fi";
import { IoAnalyticsOutline } from "react-icons/io5";
import { LuLink } from "react-icons/lu";
import { MdDescription } from "react-icons/md";

export const HowTeamWorks = () => {
  const steps = [
    {
      id: "01",
      title: "Skill Gap Analysis",
      icon: <IoAnalyticsOutline size={32} />,
      color: "bg-[#242947]",
      borderColor: "border-[#242947]",
      description:
        "Identify the expertise required for your project and match you with the right talent.",
    },
    {
      id: "02",
      title: "Seamless Integration",
      icon: <LuLink size={32} />,
      color: "bg-[#F68414]",
      borderColor: "border-[#F68414]",
      description:
        "Our professionals integrate into your team, following your processes, tools, and communication workflows.",
    },
    {
      id: "03",
      title: "Flexible Engagement Models",
      icon: <FiActivity size={32} />,
      color: "bg-[#F68414]",
      borderColor: "border-[#F68414]",
      description:
        "Scale your team up or down based on project demands without long-term commitments.",
    },
    {
      id: "04",
      title: "Continuous Collaboration & Reporting",
      icon: <MdDescription size={32} />,
      color: "bg-[#242947]",
      borderColor: "border-[#242947]",
      description:
        "Maintain visibility and control with transparent communication and regular progress updates.",
    },
  ];

  return (
    <section className=' mx-auto py-12 px-6 sm:px-12 bg-white rounded-[2rem] md:rounded-4xl mb-8'>
      {/* Header Section */}
      <div className='mb-16 flex flex-col items-center lg:items-start'>
        <h3 className='font-semibold text-gray-900 text-3xl sm:text-5xl lg:text-6xl mb-4 tracking-tight text-center lg:text-left'>
          How Our <span className='text-[#F68414]'>Extended Team</span> Works
          <div className='flex gap-2 justify-center lg:justify-start'>
            <div className='h-1.5 sm:h-2 w-20 sm:w-32 bg-[#F68414] rounded-full mt-3' />
            <div className='h-1.5 sm:h-2 w-8 sm:w-12 bg-[#242947] rounded-full mt-3' />
          </div>
        </h3>
        <p className='text-base sm:text-lg font-bold text-gray-600 text-center lg:text-left max-w-2xl'>
          We provide dedicated resources tailored to your project needs
        </p>
      </div>

      {/* Grid: 1 col on mobile, 2 cols on tablet/desktop, 4 cols on large screens (Optional) */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:gap-x-16 gap-y-16 md:gap-y-12'>
        {steps.map((step) => (
          <div
            key={step.id}
            className='relative flex flex-col items-center text-center p-8 pt-12 md:pt-8 group'
          >
            {/* The Border Frame: Hidden on smallest screens or adjusted for mobile */}
            <div
              className={`absolute inset-0 border-2 ${step.borderColor} rounded-xl md:rounded-sm 
              [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)] 
              md:[mask-image:linear-gradient(to_right,black_70%,transparent_100%)]
              pointer-events-none border-b-0 md:border-b-2 md:border-r-0`}
            ></div>

            {/* Diamond Number Badge: Responsive Positioning */}
            <div
              className={`absolute 
              left-1/2 -translate-x-1/2 -top-7 /* Mobile: Top Center */
              md:left-0 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 /* Tablet+: Left Middle */
              w-12 h-12 sm:w-14 sm:h-14 
              ${step.color} rotate-45 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 z-20`}
            >
              <span className='text-white font-bold text-lg sm:text-xl -rotate-45'>
                {step.id}
              </span>
            </div>

            {/* Content */}
            <div className='relative z-10'>
              <div className='text-[#242947] mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300'>
                {step.icon}
              </div>
              <h3 className='text-[#242947] font-extrabold text-lg sm:text-xl tracking-tight mb-3'>
                {step.title}
              </h3>
              <p className='text-gray-500 text-sm sm:text-base leading-relaxed max-w-xs mx-auto'>
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowTeamWorks;
