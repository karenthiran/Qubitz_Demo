import { BarChart3, Medal, Trophy, Wrench } from "lucide-react";

export const WhyChooseOurAI = () => {
  return (
    <section className='w-full py-12 md:py-16 lg:py-20 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* HEADER SECTION */}
        <div className='text-center mb-10 md:mb-16'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight'>
            Why Choose Our <span className='text-[#260552]'>AI Solutions?</span>
          </h2>
          <div className='mt-4 w-24 h-1.5 bg-orange-400 mx-auto rounded-full'></div>
        </div>

        {/* GRID CONTAINER */}
        <div className='bg-gray-50 p-6 sm:p-10 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-inner'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8'>
            {/* Card 1: Business Focused */}
            <div className='group flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#242947] rounded-xl text-white group-hover:scale-110 transition-transform duration-300'>
                  <Wrench size={28} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-3'>
                  Business-Focused, Outcome-Driven AI Strategies
                </h3>
                <p className='text-gray-500 text-base leading-relaxed'>
                  We design AI solutions with clear business objectives in mind,
                  ensuring every implementation delivers measurable results and
                  real value.
                </p>
              </div>
            </div>

            {/* Card 2: Scalable Tech */}
            <div className='group flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#242947] rounded-xl text-white group-hover:scale-110 transition-transform duration-300'>
                  <Trophy size={28} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-3'>
                  Scalable and Secure Technology Architectures
                </h3>
                <p className='text-gray-500 text-base leading-relaxed'>
                  Our AI systems are built to grow with your business while
                  maintaining robust security, performance, and reliability at
                  every stage.
                </p>
              </div>
            </div>

            {/* Card 3: Ethical AI */}
            <div className='group flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#260552] rounded-xl text-white group-hover:scale-110 transition-transform duration-300'>
                  <Medal size={28} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-3'>
                  Ethical, Transparent, and Responsible AI Development
                </h3>
                <p className='text-gray-500 text-base leading-relaxed'>
                  We follow responsible AI practices that prioritize fairness,
                  transparency, and compliance, building solutions you can
                  trust.
                </p>
              </div>
            </div>

            {/* Card 4: Continuous Support */}
            <div className='group flex flex-col sm:flex-row p-6 md:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300'>
              <div className='mb-4 sm:mb-0 sm:mr-6 shrink-0'>
                <div className='flex items-center justify-center w-14 h-14 bg-[#260552] rounded-xl text-white group-hover:scale-110 transition-transform duration-300'>
                  <BarChart3 size={28} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-3'>
                  Continuous Support, Optimization, and Innovation
                </h3>
                <p className='text-gray-500 text-base leading-relaxed'>
                  Our partnership doesn’t end at deployment—we continuously
                  monitor, optimize, and enhance AI solutions to keep you ahead.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseOurAI;
