const designSolutions = [
  {
    num: "01",
    title: "Web UI/UX Design",
    description:
      "User-friendly and responsive designs tailored for web platforms, ensuring seamless experiences across all devices and browsers.",
    align: "right",
  },
  {
    num: "02",
    title: "Mobile App UI/UX Design",
    description:
      "Intuitive and engaging mobile interfaces designed for Android and iOS applications with a focus on usability and performance.",
    align: "left",
  },
  {
    num: "03",
    title: "Product & SaaS UI/UX Design",
    description:
      "Scalable UI/UX solutions for digital products and SaaS platforms that enhance user adoption and long-term engagement.",
    align: "right",
  },
  {
    num: "04",
    title: "Design Systems & Style Guides",
    description:
      "Consistent design systems and guidelines to maintain brand identity and design scalability across products.",
    align: "left",
  },
];

const UIUXDesignSolutions = () => {
  return (
    <section className='py-16 px-4 md:px-8 bg-white rounded-4xl mb-8'>
      <div className='max-w-6xl mx-auto'>
        {/* Header Section */}
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-5xl font-extrabold text-[#242947] mb-4'>
            UI/UX Design <span className='text-[#F68414]'>Solutions</span>
          </h2>
          <p className='text-slate-600 max-w-2xl mx-auto'>
            We bridge the gap between complex functionality and elegant
            simplicity.
          </p>
        </div>

        {/* Content Grid */}
        <div className='grid gap-6'>
          {designSolutions.map((step, idx) => (
            <div
              key={idx}
              className={`group relative flex flex-col md:flex-row items-stretch bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden
                ${
                  step.align === "left" ? "md:flex-row" : "md:flex-row-reverse"
                }`}
            >
              {/* Number Block */}
              <div className='w-full md:w-1/4 flex justify-center items-center bg-slate-50 py-8 md:py-0 border-b md:border-b-0 md:border-x border-slate-100 group-hover:bg-red-50 transition-colors duration-500'>
                <span className='text-6xl md:text-7xl font-black text-[#242947]'>
                  {step.num}
                </span>
              </div>

              {/* Text Block */}
              <div
                className={`w-full md:w-3/4 p-8 md:p-12 flex flex-col justify-center ${
                  step.align === "right" ? "md:text-right" : "text-left"
                }`}
              >
                <h4 className='font-bold text-slate-800 text-2xl mb-4 group-hover:text-[#F68414] transition-colors'>
                  {step.title}
                </h4>
                <p className='text-sm md:text-base text-slate-500 leading-relaxed'>
                  {step.description}
                </p>
              </div>

              {/* Decorative Hover Line */}
              <div className='absolute bottom-0 left-0 w-0 h-1 bg-[#F68414] group-hover:w-full transition-all duration-500' />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UIUXDesignSolutions;
