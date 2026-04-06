import { motion } from "framer-motion";

export const AboutHero = () => {
  const text = "At Qubitz, we don’t follow trends we build what’s next.";

  // Variants for the container to stagger children (letters)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05, // Speed of typing
      },
    },
  };

  // Variants for individual letters
  const letterVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <div className='relative bg-white my-8 py-8 px-6 md:px-12 rounded-3xl overflow-hidden'>
      <div
        className="absolute inset-0 bg-[url('/assets/aboutback.jpg')]
    bg-cover bg-center opacity-30"
      />
      <div className='max-w-7xl mx-auto relative'>
        <div className='flex justify-center items-center'>
          <motion.h1
            variants={containerVariants}
            initial='hidden'
            animate='visible'
            className='text-2xl md:text-5xl text-center font-bold font-[poppins] text-black leading-tight max-w-4xl'
          >
            {text.split("").map((char, index) => (
              <motion.span key={index} variants={letterVariants}>
                {char}
              </motion.span>
            ))}
          </motion.h1>
        </div>
      </div>
    </div>
  );
};

export default AboutHero;
