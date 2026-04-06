const designSolutions = [
  {
    num: "01",
    title: "Requirement Analysis & Planning",
    description:
      "Understand your business processes, pain points, and goals to design the right ERP/CRM solution.",
    align: "right",
  },
  {
    num: "02",
    title: "System Design & Customization",
    description:
      "Configure the software to meet your specific business requirements, workflows, and industry standards.",
    align: "left",
  },
  {
    num: "03",
    title: "Seamless Integration",
    description:
      "Connect ERP/CRM systems with existing tools, databases, and platforms to ensure smooth data flow.",
    align: "right",
  },
  {
    num: "04",
    title: "Training & Change Management",
    description:
      "Empower your team with training, guidance, and support to maximize adoption and efficiency.",
    align: "left",
  },
  {
    num: "05",
    title: "Ongoing Support & Optimization",
    description:
      "Monitor system performance, troubleshoot issues, and continuously optimize for evolving business needs.",
    align: "right",
  },
];

export const ERPCRMApproach = () => {
  return (
    <section className='py-16 px-4 md:px-8 bg-white rounded-4xl mb-8'>
      <div className='max-w-6xl mx-auto'>
        {/* Header Section */}
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-5xl font-extrabold text-[#242947] mb-4'>
            Our <span className='text-[#F68414]'>ERP & CRM</span> Implementation
            Approach
          </h2>
          <p className='text-slate-600 max-w-2xl mx-auto'>
            We follow a structured, business-focused approach to ensure
            successful deployment and adoption.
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

export default ERPCRMApproach;
