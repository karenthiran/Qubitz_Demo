export const WebAppilication = () => {
  return (
    <section className='bg-white rounded-[2rem] md:rounded-[3rem] py-4 px-6 md:py-8 md:px-12 shadow-sm border border-gray-50  mx-auto my-8'>
      {/* Header Section */}
      <div className='max-w-3xl mx-auto text-center mb-12'>
        <h2 className='text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary leading-tight'>
          Web Application Development
        </h2>
        <div className='mt-4 h-1.5 w-24 bg-[#260552] mx-auto rounded-full' />
      </div>

      {/* Content Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start'>
        <div className='relative'>
          <p className='text-lg md:text-xl text-gray-700 leading-relaxed font-medium'>
            We develop secure, scalable, and high-performance web applications
            tailored to your business needs. Our solutions are designed to
            deliver seamless user experiences while ensuring reliability, speed,
            and cross-platform compatibility.
          </p>
          {/* Subtle accent border for the first paragraph */}
          <div className='hidden md:block absolute -left-6 top-0 bottom-0 w-1 bg-gray-100 rounded-full' />
        </div>

        <div>
          <p className='text-gray-600 leading-relaxed text-base md:text-lg'>
            From internal business systems to customer-facing platforms, we
            build web applications that streamline operations, improve
            engagement, and support long-term growth using modern frameworks and
            best development practices.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WebAppilication;
