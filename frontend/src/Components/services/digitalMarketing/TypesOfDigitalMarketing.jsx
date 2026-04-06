export const TypesOfDigitalMarketing = () => {
  const steps = [
    {
      id: 1,
      title: "Search Engine Optimization (SEO)",
      description:
        "Boost your website’s visibility on search engines and attract organic traffic with our on-page, off-page, and technical SEO strategies. We focus on keywords, content optimization, and performance analytics to ensure sustainable growth.",
      image: "/assets/DGTservicetype1.png",
      type: "laptop",
    },
    {
      id: 2,
      title: "Pay-Per-Click Advertising (PPC)",
      description:
        "Drive immediate traffic and conversions with targeted PPC campaigns on platforms like Google Ads and social media. We optimize every ad for maximum ROI while minimizing costs.",
      image: "/assets/DGTservicetype2.png",
      type: "speech",
    },
    {
      id: 3,
      title: "Social Media Marketing (SMM)",
      description:
        "Build your brand presence across social platforms like Facebook, Instagram, LinkedIn, and Twitter. We create engaging content, run paid campaigns, and foster community interaction to increase brand awareness and loyalty.",
      image: "/assets/DGTservicetype3.png",
      type: "laptop",
    },
    {
      id: 4,
      title: "Content Marketing",
      description:
        "Deliver value to your audience with high-quality content that educates, engages, and converts. From blogs to videos and infographics, we create content that resonates with your audience and strengthens your brand authority.",
      image: "/assets/DGTservicetype4.png",
      type: "speech",
    },
    {
      id: 5,
      title: "Email Marketing",
      description:
        "Nurture leads, retain customers, and drive conversions through personalized email campaigns. Our targeted strategies ensure your messages reach the right audience at the right time.",
      image: "/assets/DGTservicetype5.png",
      type: "speech",
    },
    {
      id: 6,
      title: "Influencer & Affiliate Marketing",
      description:
        "Leverage trusted voices to expand your reach and credibility. We connect your brand with the right influencers and affiliates to drive awareness and sales.",
      image: "/assets/DGTservicetype6.png",
      type: "laptop",
    },
    {
      id: 7,
      title: "Analytics & Reporting",
      description:
        "Track, measure, and optimize your campaigns using advanced analytics tools. We provide actionable insights to continuously improve performance and ROI.",
      image: "/assets/DGTservicetype7.png",
      type: "speech",
    },
  ];

  return (
    <section className='bg-white rounded-[2rem] md:rounded-[2.5rem] mb-8 px-4 sm:px-8 md:px-12 lg:px-20 py-8 '>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <header className='mb-2'>
          <h3 className='font-bold text-primary text-3xl sm:text-3xl md:text-4xl lg:text-5xl  text-center leading-tight'>
            Types of <span className='text-[#F68414]'>Digital Marketing</span>{" "}
            We Offer
          </h3>
        </header>

        {/* Steps Grid */}
        <div className='flex flex-col gap-16 md:gap-24 lg:gap-0'>
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={step.id}
                className={`flex flex-col lg:flex-row items-center gap-4 ${
                  !isEven ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Illustration Container */}
                <div className='w-full flex-1 flex justify-center'>
                  <div className='relative w-full max-w-[200px] sm:max-w-[250px] md:max-w-[300px] aspect-square'>
                    {/* Background Decorative Blob */}
                    <div className='absolute inset-0 bg-slate-100 rounded-full blur-2xl opacity-60 scale-105' />

                    <div className='relative h-full w-full flex items-center justify-center p-4 md:p-0'>
                      <img
                        src={step.image}
                        alt={step.title}
                        className='w-50 h-50 object-contain transition-transform duration-500 hover:scale-105'
                      />
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className='flex-1 text-center lg:text-left'>
                  <div
                    className={`max-w-2xl mx-auto ${isEven ? "lg:ml-0" : "lg:mr-0"}`}
                  >
                    <h2 className='text-2xl sm:text-2xl md:text-3xl font-black mb-4 md:mb-4 tracking-tight text-gray-900'>
                      {step.title}
                    </h2>
                    <p className='text-gray-600 leading-relaxed text-base md:text-lg'>
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TypesOfDigitalMarketing;
