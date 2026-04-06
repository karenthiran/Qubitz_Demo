export const ChooseOurExtendedTeam = () => {
  const swotData = [
    {
      id: "1",
      title: "Flexibility & Scalability",
      description:
        "Quickly scale your team based on project needs without the hassle of permanent hiring or recruitment delays.",
      color: "border-[#F68414] text-[#F68414]",
      bgColor: "bg-[#FDF5F3]",
      numColor: "text-[#F68414]",
    },
    {
      id: "2",
      title: "Cost-Effective Solutions",
      description:
        "Access top-tier talent at competitive rates, reducing overhead costs while maintaining high-quality output.",
      color: "border-primary text-primary",
      bgColor: "bg-primary/10",
      numColor: "text-primary",
    },
    {
      id: "3",
      title: "Seamless Collaboration",
      description:
        "Our professionals integrate into your workflow and culture, ensuring smooth communication and project alignment.",
      color: "border-[#F68414] text-[#F68414]",
      bgColor: "bg-[#FCF6F4]",
      numColor: "text-[#F68414]",
    },
    {
      id: "4",
      title: "Dedicated & Experienced Professionals",
      description:
        "Work with vetted, skilled experts committed to your project success, just like your in-house team.",
      color: "border-primary text-primary",
      bgColor: "bg-primary/10",
      numColor: "text-primary",
    },
  ];

  return (
    <div className='bg-white rounded-2xl md:rounded-4xl mb-8  py-10 px-4 sm:px-8 lg:px-12'>
      {/* Header Section */}
      <div className='mb-12 max-w-6xl mx-auto text-center lg:text-left'>
        <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tighter uppercase leading-tight'>
          Why Choose Our <span className='text-secondary'>Extended Team</span>{" "}
          Services
        </h2>
        <div className='flex '>
          <div className='h-1.5 w-20 bg-secondary mt-4 mr-4 rounded-2xl' />{" "}
          {/* Adjusted margin */}
          <div className='h-1.5 w-40 bg-primary mt-4 mx-auto lg:mx-0 rounded-2xl' />
        </div>
      </div>

      {/* List Section */}
      <div className='max-w-6xl mx-auto flex flex-col gap-8'>
        {swotData.map((item) => (
          <div key={item.id} className='w-full'>
            <div
              className={`w-full border-2 ${item.color} ${item.bgColor} 
                /* Rounded logic: 3rem for mobile/tablet, pill for Desktop */
                rounded-[2.5rem] lg:rounded-full 
                py-8 px-6 sm:px-10 lg:py-6 lg:px-12 
                flex flex-col lg:flex-row items-center gap-6 lg:gap-10 
                shadow-sm transition-all duration-300 hover:shadow-md`}
            >
              {/* Number Circle */}
              <div
                className={`flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 
                  ${item.color} bg-white flex items-center justify-center shadow-inner`}
              >
                <span
                  className={`text-4xl sm:text-5xl font-serif font-bold ${item.numColor}`}
                >
                  {item.id}
                </span>
              </div>

              {/* Content Wrapper */}
              <div className='flex flex-col lg:flex-row items-center gap-4 lg:gap-10 w-full'>
                <h3
                  className={`text-xl sm:text-2xl font-bold tracking-tight lg:tracking-widest 
                    lg:min-w-[280px] text-center lg:text-left leading-tight ${item.numColor}`}
                >
                  {item.title}
                </h3>

                {/* Vertical Divider - Only visible on large desktop screens */}
                <div className='hidden lg:block w-px h-12 bg-gray-300 opacity-50'></div>

                <p className='text-gray-700 text-base sm:text-lg leading-relaxed font-medium text-center lg:text-left max-w-3xl'>
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseOurExtendedTeam;
