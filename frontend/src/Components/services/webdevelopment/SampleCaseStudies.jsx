export const SampleCaseStudies = () => {
  return (
    <section className='py-12 mx-auto'>
      <div>
        <h2 className='text-3xl md:text-4xl text-center font-semibold mb-8 text-black'>
          Our Related Case Studies
        </h2>
      </div>
      <div className='flex justify-center items-center'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 px-12 '>
          <div className='relative inline-block transition-transform duration-500 hover:scale-105'>
            <img
              src='/assets/caseStudyImage.jpg'
              alt=''
              className='w-85 h-55 rounded-lg shadow-lg'
            />
            <div className='absolute inset-0 bg-black/40 rounded-lg' />
            <div className='absolute bottom-35 left-5 bg-[#FA6F2F] rounded-full px-6 text-white text-sm'>
              Case Studies
            </div>
            <div className='absolute bottom-8 left-5 text-white text-5xl font-bold '>
              Article <br /> Title
            </div>
          </div>
          <div className='relative inline-block transition-transform duration-500 hover:scale-105'>
            <img
              src='/assets/caseStudyImage.jpg'
              alt=''
              className='w-85 h-55 rounded-lg shadow-lg'
            />
            <div className='absolute inset-0 bg-black/40 rounded-lg' />
            <div className='absolute bottom-35 left-5 bg-[#FA6F2F] rounded-full px-6 text-white text-sm'>
              Case Studies
            </div>
            <div className='absolute bottom-8 left-5 text-white text-5xl font-bold '>
              Article <br /> Title
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SampleCaseStudies;
