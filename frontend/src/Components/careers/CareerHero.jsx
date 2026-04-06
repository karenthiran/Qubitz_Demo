import { useLocation, useNavigate } from "react-router-dom";

export const CareerHero = () => {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <section className='bg-white py-20 px-6 rounded-4xl my-8'>
      <div className='max-w-4xl mx-auto text-center'>
        {/* Main Heading */}
        <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-tight'>
          Ready to build the next big <br className='hidden md:block' /> thing
          in tech?
        </h1>

        {/* Subtext */}
        <p className='mt-8 text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto'>
          At Creative Software, your ideas always matter, and you will be
          empowered to make things happen. Join us to jump-start your career!
        </p>

        {/* Button Container */}
        <div className='mt-10 flex flex-col sm:flex-row items-center justify-center gap-4'>
          <button
            onClick={() => {
              if (location.pathname !== "/careers") {
                navigate("/careers", {
                  state: { scrollTo: "jobvacancy" },
                });
              } else {
                document
                  .getElementById("jobvacancy")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className='w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-white hover:text-orange-500 hover:border-2 hover:border-orange-500 text-white font-bold rounded-xl transition-all duration-200 shadow-lg active:scale-95'
          >
            Open vacancies
          </button>

          <button
            onClick={() => {
              if (location.pathname !== "/careers") {
                navigate("/careers", {
                  state: { scrollTo: "lifeAtQubitz" },
                });
              } else {
                document
                  .getElementById("lifeAtQubitz")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className='w-full sm:w-auto px-8 py-4 bg-[#232A42] hover:bg-white hover:text-[#232A42] hover:border-2 hover:border-[#232A42] text-white font-bold rounded-xl transition-all duration-200 shadow-lg active:scale-95'
          >
            Life at Qubitz
          </button>
        </div>
      </div>
    </section>
  );
};
