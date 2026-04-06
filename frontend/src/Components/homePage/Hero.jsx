import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export const Hero = () => {
  const [showQ, setShowQ] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setShowQ(true);
  }, []);

  return (
    <section className='px-2 max-w-7xl mx-auto'>
      <div
        className='relative grid grid-cols-1 md:grid-cols-2 items-center mt-6 rounded-2xl mb-12 overflow-hidden bg-linear-to-tr from-[#464561] via-[#f7d3b2] to-[#464561] saturate-150
      bg-cover bg-center bg-no-repeat'
      >
        {/* LEFT CONTENT */}

        <div className='relative p-6 sm:p-10'>
          <h1 className='text-secondary font-black'>
            Qubitz Digital Solutions
          </h1>
          <h2 className='font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight'>
            Transforming Ideas into Powerful Digital Experiences.
          </h2>

          <p className='mt-4 text-white/80 text-sm sm:text-base max-w-xl'>
            We build intelligent software solutions and high-performing digital
            strategies that help businesses scale, innovate, and lead in a
            digital-first world.
          </p>

          {/* CTA */}
          <div className='mt-6'>
            <button
              onClick={() => navigate("/aboutUs")}
              className='inline-flex items-center gap-2 bg-[#232A42] px-6 py-3 text-xs rounded-3xl text-white transition-transform duration-300 hover:scale-105'
            >
              Explore more
              <FaArrowRight className='text-lg' />
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className='hidden md:flex justify-center items-center perspective-[1200px]'>
          <img
            src='/assets/LargeQ.png'
            alt='Large Q'
            className={`
      ${showQ ? "rotate-3d-once opacity-100" : "opacity-0"}
      w-[240px] sm:w-[300px] md:w-[360px] lg:w-[420px] xl:w-[460px]
      transition-opacity duration-700
    `}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
