import { Mail, Search, Settings, User } from "lucide-react";

const ServiceCard = ({ icon: Icon, title, colorClass, shadowClass, desc }) => {
  return (
    <div className='relative flex flex-col items-center bg-white rounded-lg shadow-xl p-6 pt-20 mt-10 w-full max-w-sm overflow-visible'>
      {/* Ribbon Header */}
      <div
        className={`absolute -top-6 -left-2 right-4 min-h-[5rem] py-3 ${colorClass} rounded-sm flex items-center px-4 shadow-lg z-10`}
      >
        {/* Ribbon Fold */}
        <div
          className={`absolute -bottom-2 left-0 w-2 h-2 ${shadowClass} brightness-75 clip-path-fold`}
        />

        <div className='flex items-center w-full text-white gap-4'>
          <div className='pr-4 border-r border-white/30 flex-shrink-0'>
            <Icon size={28} strokeWidth={1.5} />
          </div>

          <h3 className='font-bold text-lg lg:text-xl uppercase tracking-wider leading-tight'>
            {title}
          </h3>
        </div>
      </div>

      {/* Description */}
      <div className='text-gray-500 text-sm leading-relaxed text-center mb-8 mt-4'>
        {desc}
      </div>
    </div>
  );
};

export const WhyChooseOurDigitalMarketing = () => {
  const services = [
    {
      icon: Search,
      title: "Result-Oriented Strategies",
      colorClass: "bg-primary",
      shadowClass: "bg-primary",
      desc: "Our campaigns are built with clear goals in mind—whether it’s increasing website traffic, generating leads, or boosting online sales. Every action we take is designed to produce measurable results, ensuring that your marketing investment delivers tangible business value. By setting KPIs and tracking performance, we ensure each campaign directly contributes to your growth objectives.",
    },
    {
      icon: Mail,
      title: "Data-Driven Decision Making",
      colorClass: "bg-secondary",
      shadowClass: "bg-secondary",
      desc: "We leverage analytics, user behavior insights, and market research to guide every marketing decision. By relying on real data rather than guesswork, we identify what works, optimize underperforming areas, and continuously improve campaign performance. This approach ensures efficiency, reduces wasted spend, and maximizes ROI.",
    },
    {
      icon: User,
      title: "Multi-Channel Expertise",
      colorClass: "bg-primary",
      shadowClass: "bg-primary",

      desc: "In today’s connected world, audiences interact with brands across multiple platforms. We create integrated campaigns that seamlessly work across search engines, social media, email, and content platforms. By aligning messaging and strategy across all channels, we amplify your brand reach, improve engagement, and provide a consistent user experience.",
    },
    {
      icon: Settings,
      title: "Continuous Optimization & Support",
      colorClass: "bg-secondary",
      shadowClass: "bg-secondary",
      desc: "Digital marketing is an ongoing process, and we stay with you every step of the way. Our team continuously monitors campaign performance, runs A/B tests, and adapts strategies based on real-time data. This proactive optimization ensures your campaigns remain effective, competitive, and aligned with evolving business goals and market trends.",
    },
  ];
  return (
    <section className='bg-white rounded-4xl mb-8 py-10 px-4 '>
      <div className='max-w-7xl mx-auto text-center mb-12'>
        <h2 className='text-5xl font-extrabold text-slate-700 mb-2'>
          Why Choose Our Digital Marketing Services
        </h2>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto'>
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
};

export default WhyChooseOurDigitalMarketing;
