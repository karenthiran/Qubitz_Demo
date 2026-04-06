import { User } from "lucide-react";
import { GiArchiveResearch } from "react-icons/gi";
import { GrOptimize } from "react-icons/gr";
import { SiAffinitydesigner } from "react-icons/si";

export const WhyChooseOurUIUX = () => {
  return (
    <div className='flex flex-col justify-center items-center mb-8 px-4 bg-white rounded-4xl'>
      {/* CONTENT */}
      <div className='relative z-10 h-full flex flex-col justify-between'>
        <h2 className='font-bold text-2xl sm:text-3xl md:text-4xl text-black mb-8 md:mb-10 drop-shadow-lg pt-8'>
          Why Choose Our UI/UX Services?
        </h2>
      </div>

      <div className='bg-gray-50 py-8 px-6 mb-2 rounded-2xl'>
        <div className='max-w-7xl mx-auto'>
          {/* Container for the Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* Card 1: Native and Cross-Platform App Development */}
            <div className='flex p-8 bg-white border border-gray-100 rounded-2xl shadow-sm'>
              <div className='mr-5'>
                <div className='flex items-center justify-center w-12 h-12 bg-[#260552] rounded-lg text-white'>
                  <SiAffinitydesigner size={24} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  User-Centered Design Approach
                </h3>
                <p className='text-gray-500 text-sm leading-relaxed'>
                  We put users at the heart of every design decision. By
                  understanding their behaviors, preferences, and pain points,
                  we create experiences that are intuitive, meaningful, and easy
                  to navigate. Our user-centered approach ensures your product
                  not only looks great but also meets real user needs, boosting
                  engagement and satisfaction.
                </p>
              </div>
            </div>

            {/* Card 2: User-Centric UI/UX Design */}
            <div className='flex p-8 bg-white border border-gray-100 rounded-2xl shadow-sm'>
              <div className='mr-5'>
                <div className='flex items-center justify-center w-12 h-12 bg-[#260552] rounded-lg text-white'>
                  <User size={24} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  Visually Consistent and Modern Interfaces
                </h3>
                <p className='text-gray-500 text-sm leading-relaxed'>
                  Our designs combine aesthetic appeal with functional clarity.
                  Every interface is crafted to reflect your brand identity
                  while maintaining consistency across screens and platforms. By
                  blending creativity with usability principles, we deliver
                  modern, visually appealing interfaces that leave a lasting
                  impression.
                </p>
              </div>
            </div>

            {/* Card 3: Optimized Performance and Data Security */}
            <div className='flex p-8 bg-white border border-gray-100 rounded-2xl shadow-sm'>
              <div className='mr-5'>
                <div className='flex items-center justify-center w-12 h-12 bg-[#260552] rounded-lg text-white'>
                  <GiArchiveResearch size={24} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  Research-Driven Design Decisions
                </h3>
                <p className='text-gray-500 text-sm leading-relaxed'>
                  Design choices are never arbitrary—we rely on data, user
                  testing, and analytics to inform every step of the design
                  process. By validating ideas through research, we ensure that
                  every element of your interface enhances usability, improves
                  conversions, and strengthens overall user experience.
                </p>
              </div>
            </div>

            {/* Card 4: Ongoing Maintenance and Feature Enhancements */}
            <div className='flex p-8 bg-white border border-gray-100 rounded-2xl shadow-sm'>
              <div className='mr-5'>
                <div className='flex items-center justify-center w-12 h-12 bg-[#260552] rounded-lg text-white'>
                  <GrOptimize size={24} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  Continuous Design Support and Optimization
                </h3>
                <p className='text-gray-500 text-sm leading-relaxed'>
                  Design is an evolving process, and we stay with you beyond the
                  initial launch. Through ongoing testing, performance
                  monitoring, and iterative improvements, we ensure your digital
                  products continue to deliver a seamless and engaging
                  experience as user expectations and technology evolve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseOurUIUX;
