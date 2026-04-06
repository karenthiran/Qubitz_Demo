import ClientLogoSection from "./ClientLogoSection";

export const TrustedClientsSection = () => {
  return (
    <section className='w-full mb-8 mx-auto max-w-7xl'>
      <div className='mx-auto bg-[#ffffff] rounded-4xl p-6 sm:p-10 shadow-sm'>
        {/* Grid Layout */}
        <div
          className='
          grid 
          grid-cols-1 
          lg:grid-cols-[2fr_3fr] 
          xl:grid-cols-[1.7fr_3.3fr]
          items-center
          gap-10
        '
        >
          {/* Left Content */}
          <div className='text-center lg:text-left'>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-gray-800'>
              <span className='text-orange-500'>Trusted</span> by our <br />
              Beloved Clients
            </h2>

            <p className='mt-6 text-gray-600 text-sm sm:text-base max-w-md mx-auto lg:mx-0'>
              At Qubitz, we collaborate with startups and enterprises across
              industries, delivering intelligent digital solutions that drive
              measurable business impact. Our clients trust us as a long-term
              technology partner for innovation and transformation.
            </p>
          </div>

          {/* Right Logo Animation Area in big screens*/}
          <div className='hidden md:block relative w-full h-72 sm:h-96 lg:h-[32rem] xl:h-[36rem]'>
            <ClientLogoSection
              imageUrl='/clientLogos/2.png'
              width={200}
              top='10%'
              left='0%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/4.png'
              width={200}
              height={150}
              top='30%'
              left='0%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/7.png'
              width={200}
              height={150}
              top='5%'
              left='25%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/6.png'
              width={200}
              height={150}
              top='35%'
              left='25%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/8.png'
              width={200}
              top='10%'
              left='60%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/9.png'
              width={200}
              top='25%'
              left='75%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/10.png'
              width={200}
              height={100}
              top='70%'
              left='0%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/11.png'
              top='60%'
              left='18%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/12.png'
              width={400}
              height={200}
              top='50%'
              left='20%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/13.png'
              width={400}
              height={200}
              top='25%'
              left='40%'
            />

            <ClientLogoSection
              imageUrl='/clientLogos/15.png'
              width={400}
              height={200}
              top='50%'
              left='65%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/16.png'
              width={400}
              height={200}
              top='70%'
              left='65%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/17.png'
              width={450}
              height={250}
              top='65%'
              left='30%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/18.png'
              width={400}
              height={200}
              top='70%'
              left='10%'
            />
          </div>

          {/* Right Logo Animation Area in small screens*/}
          <div className='md:hidden relative w-full h-72 sm:h-96 lg:h-[32rem] xl:h-[36rem]'>
            <ClientLogoSection
              imageUrl='/clientLogos/2.png'
              top='10%'
              left='0%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/4.png'
              top='30%'
              left='2%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/7.png'
              top='5%'
              left='35%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/6.png'
              top='50%'
              left='30%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/8.png'
              top='10%'
              left='70%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/9.png'
              top='25%'
              left='75%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/10.png'
              top='70%'
              left='0%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/11.png'
              top='75%'
              left='40%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/12.png'
              top='45%'
              left='5%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/13.png'
              top='30%'
              left='35%'
            />

            <ClientLogoSection
              imageUrl='/clientLogos/15.png'
              top='50%'
              left='65%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/16.png'
              width={100}
              height={100}
              top='70%'
              left='65%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/17.png'
              width={100}
              height={100}
              top='50%'
              left='45%'
            />
            <ClientLogoSection
              imageUrl='/clientLogos/18.png'
              top='75%'
              left='20%'
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedClientsSection;
