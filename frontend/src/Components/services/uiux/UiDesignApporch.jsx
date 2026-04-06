export const UiDesignApporch = () => {
  return (
    <section className='py-8 bg-white px-6 my-8 rounded-4xl'>
      <div className='max-w-6xl mx-auto text-center mb-16'>
        <h2 className='text-4xl font-bold text-[#242947] mb-4 tracking-tight'>
          Our UI/UX Design Approach
        </h2>
        <p className='text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed'>
          We follow a structured and user-focused design process to deliver
          meaningful and impactful experiences.
        </p>
      </div>

      {/* first card */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto'>
        <div className='group flex flex-col'>
          {/* Header Badge */}
          <div
            className={`w-fit px-8 py-2 rounded-t-2xl text-white font-semibold tracking-widest bg-[#242947]`}
          >
            User Research & Discovery
          </div>
          {/* Card Content */}
          <div
            className={`p-8 bg-slate-50 border-b-4 border-b-[#242947] rounded-b-2xl rounded-tr-2xl shadow-sm group-hover:shadow-md transition-shadow min-h-[160px]`}
          >
            <p className='text-slate-600 leading-relaxed italic'>
              We analyze user behavior, business goals, and market insights to
              understand real user needs and expectations.
            </p>
          </div>
        </div>

        {/* second card */}
        <div className='group flex flex-col'>
          {/* Header Badge */}
          <div
            className={`w-fit px-8 py-2 rounded-t-2xl text-white font-semibold tracking-widest bg-[#F68414]`}
          >
            Information Architecture & Wireframing
          </div>
          {/* Card Content */}
          <div
            className={`p-8 bg-slate-50 border-b-4 border-b-[#F68414] rounded-b-2xl rounded-tr-2xl shadow-sm group-hover:shadow-md transition-shadow min-h-[160px]`}
          >
            <p className='text-slate-600 leading-relaxed italic'>
              We create clear user flows, sitemaps, and wireframes to ensure
              logical navigation and effortless interaction.
            </p>
          </div>
        </div>

        {/* third card */}
        <div className='group flex flex-col'>
          {/* Header Badge */}
          <div
            className={`w-fit px-8 py-2 rounded-t-2xl text-white font-semibold tracking-widest bg-[#F68414]`}
          >
            UI Design & Visual Identity
          </div>
          {/* Card Content */}
          <div
            className={`p-8 bg-slate-50 border-b-4 border-b-[#F68414] rounded-b-2xl rounded-tr-2xl shadow-sm group-hover:shadow-md transition-shadow min-h-[160px]`}
          >
            <p className='text-slate-600 leading-relaxed italic'>
              We design clean, modern interfaces that align with your brand
              identity while maintaining visual consistency and clarity.
            </p>
          </div>
        </div>

        {/* forth card */}
        <div className='group flex flex-col'>
          {/* Header Badge */}
          <div
            className={`w-fit px-8 py-2 rounded-t-2xl text-white font-semibold tracking-widest bg-[#242947]`}
          >
            Prototyping & Usability Testing
          </div>
          {/* Card Content */}
          <div
            className={`p-8 bg-slate-50 border-b-4 border-b-[#242947] rounded-b-2xl rounded-tr-2xl shadow-sm group-hover:shadow-md transition-shadow min-h-[160px]`}
          >
            <p className='text-slate-600 leading-relaxed italic'>
              Interactive prototypes and usability testing help validate design
              decisions and enhance user experience before development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UiDesignApporch;
