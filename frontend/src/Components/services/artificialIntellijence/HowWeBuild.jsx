const buildSteps = [
  {
    title: "Custom AI Development",
    description:
      "We design and develop tailor-made AI solutions that address your unique business challenges. From concept to deployment, our models integrate seamlessly.",
    icon: "🚀",
  },
  {
    title: "Machine Learning & Predictive Analytics",
    description:
      "Leverage your data to uncover patterns and make informed decisions. Transform raw data into actionable insights that improve performance.",
    icon: "📊",
  },
  {
    title: "AI Automation",
    description:
      "Automate repetitive tasks and complex workflows. Increase efficiency and minimize human error by implementing smart automation solutions.",
    icon: "⚙️",
  },
  {
    title: "AI Strategy Implementation",
    description:
      "We help you define, plan, and execute a clear AI strategy. From identifying high-impact use cases to long-term optimization.",
    icon: "🎯",
  },
];

export const HowWeBuild = () => {
  return (
    <section className='w-full py-12 px-6 md:py-20 bg-white rounded-[2.5rem] my-8'>
      <div className='max-w-7xl mx-auto'>
        {/* Header Section */}
        <div className='mb-12 md:mb-16'>
          <h2 className='text-4xl md:text-5xl font-bold text-black mb-4'>
            How we build{" "}
            <span className='text-[#1A1C4A]'>great AI solutions</span>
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

export default HowWeBuild;
