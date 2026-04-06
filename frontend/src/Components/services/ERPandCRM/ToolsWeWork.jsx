import { BarChart3, Medal, Trophy, Wrench } from "lucide-react";

export const ToolsWeWork = () => {
  return (
    <div className='flex flex-col justify-center items-center mb-8 px-4 bg-white rounded-4xl'>
      {/* CONTENT */}
      <div className='relative z-10 h-full flex flex-col justify-between'>
        <h2 className='font-bold text-2xl sm:text-3xl md:text-4xl text-black mb-8 md:mb-10 drop-shadow-lg pt-8'>
          Tools & Technologies We Work With
        </h2>
      </div>

      <div className='bg-gray-50 py-8 px-6 mb-2 rounded-2xl'>
        <div className='max-w-7xl mx-auto'>
          {/* Container for the Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* Card 1: Customized Solutions */}
            <div className='flex p-8 bg-white border border-gray-100 rounded-2xl shadow-sm'>
              <div className='mr-5'>
                <div className='flex items-center justify-center w-12 h-12 bg-[#242947] rounded-lg text-white'>
                  <Wrench size={24} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  ERP Platforms
                </h3>
                <p className='text-gray-500 text-sm leading-relaxed'>
                  SAP, Oracle NetSuite, Odoo, Microsoft Dynamics 365
                </p>
              </div>
            </div>

            {/* Card 2: Responsive and Browser-Compatible Designs */}
            <div className='flex p-8 bg-white border border-gray-100 rounded-2xl shadow-sm'>
              <div className='mr-5'>
                <div className='flex items-center justify-center w-12 h-12 bg-[#242947] rounded-lg text-white'>
                  <Trophy size={24} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  CRM Platforms
                </h3>
                <p className='text-gray-500 text-sm leading-relaxed'>
                  Salesforce, HubSpot, Zoho CRM, Microsoft Dynamics CRM
                </p>
              </div>
            </div>

            {/* Card 3: Commitment to Excellence */}
            <div className='flex p-8 bg-white border border-gray-100 rounded-2xl shadow-sm'>
              <div className='mr-5'>
                <div className='flex items-center justify-center w-12 h-12 bg-[#260552] rounded-lg text-white'>
                  <Medal size={24} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  Integration Tools
                </h3>
                <p className='text-gray-500 text-sm leading-relaxed'>
                  Zapier, Integromat, custom APIs
                </p>
              </div>
            </div>

            {/* Card 4: Data-Driven Insights */}
            <div className='flex p-8 bg-white border border-gray-100 rounded-2xl shadow-sm'>
              <div className='mr-5'>
                <div className='flex items-center justify-center w-12 h-12 bg-[#260552] rounded-lg text-white'>
                  <BarChart3 size={24} />
                </div>
              </div>
              <div>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>
                  Reporting & Analytics
                </h3>
                <p className='text-gray-500 text-sm leading-relaxed'>
                  Power BI, Tableau, Google Data Studio
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolsWeWork;
