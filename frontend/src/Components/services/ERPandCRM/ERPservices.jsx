const steps = [
  {
    id: "01",
    color: "bg-secondary",
    shadow: "shadow-[#a7bae2]",
    title: "Sales Automation",
    desc: "Track leads, opportunities, and pipeline efficiently.",
  },
  {
    id: "02",
    color: "bg-primary",
    shadow: "shadow-secondarylow",
    title: "Marketing Automation",
    desc: "Automate campaigns and track engagement for better conversions.",
  },
  {
    id: "03",
    color: "bg-secondary",
    shadow: "shadow-[#a7bae2]",
    title: "Customer Support Management ",
    desc: " Streamline service requests, feedback, and ticketing.",
  },
  {
    id: "04",
    color: "bg-primary",
    shadow: "shadow-secondarylow",
    title: "Data Analytics & Insights",
    desc: "Understand customer behavior and make data-driven decisions.",
  },
  {
    id: "05",
    color: "bg-secondary",
    shadow: "shadow-[#a7bae2]",
    title: "Mobile CRM Access",
    desc: "Enable teams to access CRM data anytime, anywhere for faster response.",
  },
];

export const ERPservices = () => {
  return (
    <section className='py-20 px-4 bg-white rounded-4xl mb-8 overflow-hidden'>
      <div className='max-w-7xl mx-auto'>
        {/* Header Section */}
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-black text-gray-900 mb-4'>
            ERP Implementation Services
          </h2>
          <p className='text-gray-600 max-w-2xl mx-auto'>
            Our ERP solutions are designed to streamline operations, improve
            productivity, and provide actionable insights across departments
          </p>
        </div>

        {/* Desktop Container: Zig-Zag Layout */}
        <div className='relative flex flex-col md:flex-row justify-between items-start gap-8 md:gap-2'>
          {/* Connecting Line (Desktop Only) */}
          <div className='hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 z-0' />

          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`relative z-10 w-full md:w-1/5 flex flex-col items-center transition-all duration-300 hover:-translate-y-2
                ${index % 2 !== 0 ? "md:mt-32" : "md:mb-32"}
              `}
            >
              {/* Content Card */}
              <div
                className={`
                w-full max-w-[240px] bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100
                ${step.shadow} transition-shadow hover:shadow-2xl
              `}
              >
                <div className={`h-2 ${step.color}`} />
                <div className='p-6'>
                  <div
                    className={`
                    w-10 h-10 rounded-lg ${step.color} text-white 
                    flex items-center justify-center font-bold mb-4 shadow-lg
                  `}
                  >
                    {step.id}
                  </div>
                  <h3 className='text-lg font-bold text-gray-800 mb-2 leading-tight'>
                    {step.title}
                  </h3>
                  <p className='text-sm text-gray-500 leading-relaxed'>
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ERPservices;
