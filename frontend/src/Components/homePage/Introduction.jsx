import { FaBrain } from "react-icons/fa";
import { FaMoneyBillTrendUp, FaTeamspeak } from "react-icons/fa6";
import { GrCloudlinux } from "react-icons/gr";
import { MdAreaChart } from "react-icons/md";
import { RiGlobalLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

export const Introduction = () => {
  const navigate = useNavigate();

  return (
    <section className='mx-auto max-w-7xl'>
      <div className='flex flex-col space-y-10 bg-[#ffffff] rounded-3xl py-6 sm:py-10 mb-12'>
        {/* Heading */}
        <div className='px-2 sm:px-6 font-Montserrat text-[#232A42]'>
          <h1 className='block text-orange-500 text-sm sm:text-base font-bold'>
            Our Services
          </h1>

          <h2 className='mt-2 text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight'>
            Everything you need <br className='hidden sm:block' /> in one place.
          </h2>
        </div>

        {/* Services Grid */}
        <div className='max-w-7xl mx-auto px-2 sm:px-4'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 justify-items-center'>
            {/* CARD TEMPLATE */}
            {[
              {
                id: "01",
                title: (
                  <>
                    Mobile & Web{" "}
                    <span className='text-orange-500'>Applications</span>
                  </>
                ),
                icon: (
                  <RiGlobalLine className='w-10 h-10 sm:w-14 sm:h-14 text-black group-hover:text-gray-400 transition-colors' />
                ),
                goto: "/webDevelopment",
                desc: "We design and develop secure, scalable mobile and web applications built to support your business growth. Our solutions focus on performance, reliability, and seamless cross-platform functionality.",
              },
              {
                id: "02",
                title: (
                  <>
                    Artificial{" "}
                    <span className='text-orange-500'>Intelligence</span>
                  </>
                ),
                icon: (
                  <FaBrain className='w-10 h-10 sm:w-14 sm:h-14 text-black group-hover:text-gray-400 transition-colors' />
                ),
                goto: "/artificial-intelligence",
                desc: "Our AI-powered solutions enable businesses to automate complex workflows, reduce manual effort, and improve operational efficiency.",
              },
              {
                id: "03",
                title: (
                  <>
                    Digital <span className='text-orange-500'>Marketing</span>
                  </>
                ),
                icon: (
                  <MdAreaChart className='w-10 h-10 sm:w-14 sm:h-14 text-black group-hover:text-gray-400 transition-colors' />
                ),
                goto: "/digitalMarketing",
                desc: "We deliver data-driven digital marketing solutions that improve search engine rankings, expand social media reach, generate qualified leads, and maximize conversions through SEO.",
              },
              {
                id: "04",
                title: (
                  <>
                    UI/UX Design{" "}
                    <span className='text-orange-500'>Services </span>
                  </>
                ),
                icon: (
                  <GrCloudlinux className='w-10 h-10 sm:w-14 sm:h-14 text-black group-hover:text-gray-400 transition-colors' />
                ),
                goto: "/uiux",
                desc: "We create digital designs that put your customers first. Great UI/UX design is more than just colors and fonts; it is about making your website or app easy to use.",
              },
              {
                id: "05",
                title: (
                  <>
                    ERP & CRM <span className='text-orange-500'>Solutions</span>
                  </>
                ),
                icon: (
                  <FaMoneyBillTrendUp className='w-10 h-10 sm:w-14 sm:h-14 text-black group-hover:text-gray-400 transition-colors' />
                ),
                goto: "/erpandcrm",
                desc: "Scale your business with custom ERP and CRM solutions from Qubitz. We integrate and automate core processes to enhance transparency.",
              },
              {
                id: "06",
                title: (
                  <>
                    Extended <span className='text-orange-500'>Teams</span>
                  </>
                ),
                icon: (
                  <FaTeamspeak className='w-10 h-10 sm:w-14 sm:h-14 text-black group-hover:text-gray-400 transition-colors' />
                ),
                goto: "/extendedTeams",
                desc: "We offer dedicated professionals who seamlessly integrate with your in-house team to support your projects. Our extended teams provide the flexibility to scale quickly.",
              },
            ].map((card) => (
              <div
                key={card.id}
                onClick={() => navigate(card.goto)}
                className='
                  relative w-full max-w-[360px]
                  min-h-[240px] sm:min-h-[280px]
                  bg-gray-200 rounded-xl p-5 sm:p-6
                  shadow-sm overflow-hidden cursor-pointer
                  transition-all duration-300
                  hover:-translate-y-2 hover:shadow-xl hover:bg-[#232A42]
                  group
                '
              >
                {/* Background Number */}
                <span
                  className='
                    absolute top-2 right-3
                    text-[40px] sm:text-[50px] lg:text-[70px]
                    font-bold text-gray-300 select-none
                    transition-all duration-300
                    group-hover:text-gray-500 group-hover:scale-110
                  '
                >
                  {card.id}
                </span>

                {/* Icon */}
                <div className='relative z-10 mb-4'>{card.icon}</div>

                {/* Title */}
                <h3 className='relative z-10 text-lg sm:text-2xl font-bold text-gray-900 group-hover:text-white'>
                  {card.title}
                </h3>

                {/* Description */}
                <p className='relative z-10 mt-2 text-sm sm:text-base text-gray-600 group-hover:text-gray-300'>
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
