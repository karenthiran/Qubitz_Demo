const buildSteps = [
  {
    title: "Business-Aligned Solutions",
    description:
      "We ensure that every ERP/CRM system is tailored to your business processes, goals, and industry needs.",
    icon: "🚀",
  },
  {
    title: "Seamless Integration",
    description:
      "Connect ERP/CRM with your existing tools and databases for a unified workflow.",
    icon: "📊",
  },
  {
    title: "User-Friendly & Scalable Systems",
    description:
      "Our implementations are easy to use and scalable to support future growth.",
    icon: "⚙️",
  },
  {
    title: "Continuous Support & Optimization",
    description:
      "From post-implementation support to ongoing enhancements, we ensure your system always delivers maximum value.",
    icon: "🎯",
  },
];

export const ChooseOurERPCRM = () => {
  return (
    <section className='w-full py-12 px-6 md:py-20 bg-white rounded-[2.5rem] my-8'>
      <div className='max-w-7xl mx-auto'>
        {/* Header Section */}
        <div className='mb-12 md:mb-8'>
          <h2 className='text-3xl md:text-4xl font-bold text-black mb-4'>
            Why Choose Our ERP & CRM{" "}
            <span className='text-[#1A1C4A]'>Implementation Services</span>
          </h2>
          <div className='h-2 w-24 bg-[#1A1C4A] rounded-full' />
        </div>

        {/* Responsive Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {buildSteps.map((step, index) => (
            <div
              key={index}
              className='group p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full'
            >
              <div className='text-4xl mb-6 group-hover:scale-110 transition-transform duration-300'>
                {step.icon}
              </div>

              <h3 className='text-xl font-bold text-black mb-4 leading-snug'>
                {step.title}
              </h3>

              <p className='text-slate-600 leading-relaxed text-sm md:text-base'>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseOurERPCRM;
