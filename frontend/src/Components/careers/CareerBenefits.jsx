export const CareerBenefits = () => {
  const benefitsList = [
    "Flexible hybrid work culture",
    "Learning and certifications",
    "International exposure",
    "Kudos channels and recognition",
    "Work-life balance",
    "Recreational activities",
    "Health insurance",
    "Gym and sports activities",
  ];

  return (
    <section className='bg-white py-16 px-6 lg:px-24 rounded-4xl'>
      <div className='max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16'>
        {/* Left: Masked Image */}
        <div className='w-full lg:w-1/2 flex justify-center'>
          -
          <div className='relative w-full max-w-md aspect-square overflow-hidden rounded-l-full rounded-br-full'>
            <img
              src='/clientLogos/chooseus1.png'
              alt='Team members laughing'
              className='w-full h-full object-cover'
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className='w-full lg:w-1/2'>
          <span className='inline-block px-4 py-1 border border-gray-300 rounded-full text-xs font-medium text-gray-400 uppercase tracking-widest mb-6'>
            Benefits
          </span>
          <h2 className='text-4xl md:text-5xl font-bold text-gray-900 mb-6'>
            You can count on us
          </h2>
          <p className='text-gray-600 mb-10 text-lg'>
            You can always count on us to provide a supportive and fulfilling
            work environment.
          </p>

          {/* Icon Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8'>
            {benefitsList.map((item, index) => (
              <div key={index} className='flex items-center gap-3'>
                <div className='flex-shrink-0 w-6 h-6 rounded-full bg-secondarylow flex items-center justify-center'>
                  <svg
                    className='w-4 h-4 text-secondary'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='3'
                      d='M5 13l4 4L19 7'
                    />
                  </svg>
                </div>
                <span className='text-gray-700 font-medium'>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
