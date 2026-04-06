import { BarChart3, Lightbulb, Search, Users } from "lucide-react";

const steps = [
  {
    id: "01",
    icon: <Search size={32} />,
    title: "Audience Research & Analysis",
    desc: "Understand your target market, their behavior, and preferences to craft precise campaigns.",
  },
  {
    id: "02",
    icon: <Lightbulb size={32} />,
    title: "Strategy Development",
    desc: "Build tailored strategies that maximize reach, engagement, and conversions.",
  },
  {
    id: "03",
    icon: <Users size={32} />,
    title: "Content Creation & Optimization",
    desc: "Develop high-quality, engaging content optimized for SEO and audience engagement.",
  },
  {
    id: "04",
    icon: <BarChart3 size={32} />,
    title: "Campaign Execution & Monitoring",
    desc: "Launch and manage campaigns with continuous performance tracking and optimization.",
  },
];

export const DigitalMarketingApproach = () => {
  return (
    <div className='bg-white rounded-4xl mb-8 py-16 px-4 sm:px-8'>
      <div className=''>
        {/* Header Section */}
        <div className='mb-16 text-center md:text-left'>
          <h2 className='text-4xl md:text-5xl font-black text-gray-900 '>
            Our Digital Marketing Approach
          </h2>
          <div className='h-2 w-24 bg-black mt-4 hidden md:block'></div>
          <p className='mt-2 font-semibold text-black'>
            We follow a strategic, data-driven approach to ensure every
            marketing effort aligns with your business objectives
          </p>
        </div>

        {/* Steps Container */}
        <div className='space-y-6 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-8 px-2'>
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`group relative flex flex-col  ${
                index % 2 !== 0 ? "md:mt-24" : ""
              }`}
            >
              {/* Large Background Number */}
              <div className='absolute -top-10 text-5xl font-black text-black/5 select-none transition-colors group-hover:text-gray-800'>
                {step.id}
              </div>

              {/* Card */}
              <div className='relative bg-gray-100 rounded-3xl p-8 shadow-xl shadow-black/5 border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl z-10'>
                <div className='flex items-center justify-between mb-6'>
                  <div className='p-3 bg-gray-900 text-white rounded-2xl group-hover:bg-blue-600 transition-colors duration-300'>
                    {step.icon}
                  </div>
                  <span className='text-sm font-bold text-gray-400 tracking-widest uppercase'>
                    Step {step.id}
                  </span>
                </div>

                <h3 className='text-2xl font-black text-gray-900 uppercase tracking-tight mb-3'>
                  {step.title}
                </h3>
                <p className='text-gray-600 leading-relaxed'>{step.desc}</p>

                {/* Bottom Accent Bar */}
                <div className='absolute bottom-0 left-8 right-8 h-1 bg-transparent group-hover:bg-black transition-all duration-300'></div>
              </div>

              {/* Connector for Desktop (Optional) */}
              <div className='hidden md:block absolute -right-6 top-1/2 w-6 h-0.5 bg-gray-200'></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DigitalMarketingApproach;
