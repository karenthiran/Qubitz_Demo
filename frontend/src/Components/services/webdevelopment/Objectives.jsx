export const Objectives = () => {
  return (
    <section className='w-full py-16 bg-white'>
      <div className='max-w-5xl mx-auto px-6'>
        {/* Title */}
        <h2 className='text-3xl md:text-4xl font-bold text-center mb-12'>
          Objectives
        </h2>

        {/* Content */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10 text-black font-semibold'>
          {/* Left Column */}
          <ul className='space-y-4 list-disc list-outside'>
            <li>Develop custom software and mobile apps for business needs</li>
            <li>Deliver high-performance, secure digital solutions</li>
          </ul>

          {/* Right Column */}
          <ul className='space-y-4 list-disc list-outside'>
            <li>Create easy-to-use apps for better user experience</li>
            <li>
              Support automation and digital transformation to boost growth
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Objectives;
