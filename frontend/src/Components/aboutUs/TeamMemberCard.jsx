import { MdOutlineArrowCircleRight } from "react-icons/md";

export const TeamMemberCard = () => {
  return (
    <section className='py-12 px-4 sm:px-8 lg:px-20 flex flex-col items-center'>
      {/* Heading */}
      <div className='mb-10 text-center'>
        <h2 className='text-black text-3xl sm:text-4xl font-semibold'>
          Meet our Team
        </h2>
        <p className='text-black text-xl sm:text-2xl'>
          Our team, your partners in progress.
        </p>
      </div>

      {/* Grid */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 w-full max-w-7xl'>
        {[...Array(8)].map((_, index) => (
          <div key={index} className='relative w-full aspect-[3/4]'>
            <img
              src='/assets/teamCard.jpg'
              alt='Team member'
              className='absolute inset-0 w-full h-full object-cover rounded-lg'
            />

            <div className='absolute inset-0 bg-gradient-to-t from-[#363636] to-transparent rounded-lg flex flex-col justify-end p-4 sm:p-5'>
              <h2 className='text-white font-bold text-xl sm:text-2xl md:text-3xl'>
                Name
              </h2>
              <p className='text-white text-sm sm:text-base'>Designation</p>
              <MdOutlineArrowCircleRight className='text-white text-xl sm:text-2xl mb-2' />
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <button className='bg-[#2C2C2C] px-8 py-4 rounded-lg text-white font-semibold mt-10'>
        Join our Team
      </button>
    </section>
  );
};

export default TeamMemberCard;
