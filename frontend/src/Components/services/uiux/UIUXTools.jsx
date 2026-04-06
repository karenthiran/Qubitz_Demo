import { Handshake, Layout, MousePointer2, Palette } from "lucide-react";

const radialData = [
  {
    id: "01",
    title: "Figma",
    desc: "Collaborative Design",
    color: "#60a5fa",
    icon: <Palette className='w-5 h-5' />,
  },
  {
    id: "02",
    title: "Adobe XD",
    desc: "Prototyping",
    color: "#facc15",
    icon: <Layout className='w-5 h-5' />,
  },
  {
    id: "03",
    title: "Sketch",
    desc: "Vector Graphics",
    color: "#c084fc",
    icon: <MousePointer2 className='w-5 h-5' />,
  },
];

const UIUXTools = () => {
  return (
    /* OUTER WRAPPER: This ensures the entire component is dead-center on the screen */
    <div className='mb-8 bg-white rounded-4xl py-4'>
      <div className='relative w-full shadow-sm flex flex-col items-center justify-center overflow-hidden py-8 '>
        {/* Mobile Header */}
        <div className='text-center mb-12 lg:hidden'>
          <h2 className='text-2xl font-bold text-[#242947] tracking-tight'>
            Tools & Technologies
          </h2>
        </div>

        <div className='relative w-full flex flex-col lg:flex-row items-center justify-center '>
          {/* Central Hub */}
          <div className='relative z-20 group'>
            {/* Soft Glow Effect */}
            <div className='absolute -inset-6 bg-purple-200/40 rounded-full blur-3xl group-hover:bg-purple-300/60 transition-all duration-700'></div>

            <div className='relative bg-white rounded-full w-56 h-56 md:w-72 md:h-72 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-[16px] border-white flex flex-col items-center justify-center text-center'>
              <div className='bg-gradient-to-br from-blue-50 to-purple-50 p-5 rounded-full mb-4 shadow-inner'>
                <Handshake className='text-blue-500 w-10 h-10 md:w-14 md:h-14' />
              </div>
              <h2 className='hidden lg:block text-lg md:text-xl font-black text-[#242947] leading-tight uppercase tracking-tighter'>
                Tools & <br /> Technologies
              </h2>
            </div>
          </div>

          {/* Tools List / Orbiting Cards */}
          <div className='w-full lg:w-0 flex flex-col gap-4 lg:contents'>
            {radialData.map((item, idx) => {
              const desktopStyles = {
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `translate(calc(-50% + ${
                  160 + idx * 60
                }px), calc(-50% + ${(idx - 1) * 130}px))`,
              };

              return (
                <div
                  key={item.id}
                  className='lg:z-30 transition-all duration-500 hover:scale-110'
                  style={
                    typeof window !== "undefined" && window.innerWidth > 1024
                      ? desktopStyles
                      : {}
                  }
                >
                  <div
                    className='bg-white rounded-2xl lg:rounded-full shadow-xl border-l-[6px] flex items-center w-full lg:w-80 group cursor-pointer hover:shadow-2xl transition-shadow'
                    style={{ borderLeftColor: item.color }}
                  >
                    <div
                      className='flex items-center justify-center w-12 h-12 rounded-full mr-4 text-white shadow-lg'
                      style={{ backgroundColor: item.color }}
                    >
                      {item.icon}
                    </div>
                    <div className='flex-1'>
                      <div className='flex justify-between items-center'>
                        <h4 className='text-sm font-black text-gray-800 uppercase tracking-wide'>
                          {item.title}
                        </h4>
                        <span className='text-xs font-black text-gray-200 group-hover:text-gray-400 transition-colors'>
                          {item.id}
                        </span>
                      </div>
                      <p className='text-[11px] text-gray-500 font-semibold italic'>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UIUXTools;
