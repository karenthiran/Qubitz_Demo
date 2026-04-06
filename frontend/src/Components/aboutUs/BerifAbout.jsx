import { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";

// --- Sub-component for individual Accordion Items ---
const AccordionItem = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='border-b border-gray-100 last:border-none'>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='w-full flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors p-5 rounded-xl group'
      >
        <h4 className='font-bold text-black text-lg md:text-xl text-left'>
          {title}
        </h4>
        <div className='text-[#1A1C4A] group-hover:scale-110 transition-transform duration-200'>
          {isOpen ? <FaMinus /> : <FaPlus />}
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className='p-5 text-gray-700 leading-relaxed text-base md:text-lg'>
          {children}
        </div>
      </div>
    </div>
  );
};

export const BerifAbout = () => {
  return (
    <section className='my-12'>
      {/* Row: Our Vision */}
      <div className='bg-white rounded-3xl p-6 md:p-10 mb-12 shadow-sm border border-gray-50'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8 justify-center items-center'>
          <h2 className='text-4xl md:text-5xl font-black text-black'>
            Our Vision
          </h2>
          <div className='md:col-span-3 lg:pr-10'>
            <p className='text-lg md:text-xl leading-relaxed text-gray-800'>
              To empower businesses globally through intelligent digital
              solutions and innovative technology. We aim to be the most trusted
              partner in digital transformation, using strategic creativity to
              help our clients lead in a digital-first world.
            </p>
          </div>
        </div>
      </div>

      {/* Row: Our Core Values */}
      <div className='bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-50'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-12'>
          {/* LEFT COLUMN */}
          <div className='md:col-span-1 flex justify-center items-center text-center'>
            <h2 className='text-4xl md:text-5xl font-black text-black leading-tight'>
              Our Core <br />
              <span className='text-[#1A1C4A]'>Values</span>
            </h2>
          </div>

          {/* RIGHT COLUMN (Accordions) */}
          <div className='md:col-span-3 space-y-4'>
            <AccordionItem title='Innovation with Purpose'>
              Every digital solution we create delivers a real ROI by blending
              emerging technologies with creative strategy.
            </AccordionItem>

            <AccordionItem title='Excellence in Execution'>
              Qubitz upholds the highest standards in design and development. We
              deliver secure, scalable, and high-performance digital solutions
              with total precision.
            </AccordionItem>

            <AccordionItem title='Integrity & Transparency'>
              Qubitz offers ethical and transparent digital solutions. We build
              trust through honest communication and reliable software
              development.
            </AccordionItem>

            <AccordionItem title='Client-Centric Mindset'>
              At Qubitz, your success is our priority. We offer client-centric
              digital solutions and strategic collaboration to align with your
              business vision.
            </AccordionItem>

            <AccordionItem title='Continuous Growth'>
              We stay ahead of rapidly changing tech trends to ensure your
              business benefits from the latest innovative tools and
              improvements. By constantly adapting, we deliver future-proof
              solutions that keep you ahead of the competition.
            </AccordionItem>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BerifAbout;
