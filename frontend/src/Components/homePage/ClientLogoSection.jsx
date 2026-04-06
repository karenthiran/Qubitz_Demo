import { motion } from "framer-motion";

const ClientLogoSection = ({
  imageUrl,
  width = 80, // ✅ default width
  height = 80, // ✅ default height
  particles = 6,
  top,
  left,
}) => {
  const rocketVariants = {
    initial: { y: 50, opacity: 1 },
    animate: {
      y: -15,
      opacity: [1, 1, 0],
      transition: { duration: 1.3, ease: "easeOut" },
    },
  };

  const blastVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: {
      scale: [0, 0, 0],
      opacity: [0, 1],
      transition: { delay: 1.3, duration: 1 },
    },
  };

  return (
    <motion.div
      className='absolute'
      style={{ top, left }}
      initial='initial'
      whileInView='animate'
      viewport={{ once: true }}
    >
      {/* Rocket trail */}
      <motion.div
        variants={rocketVariants}
        className='absolute bottom-0 left-1/2 -translate-x-1/2 w-[3px] h-6 bg-gradient-to-t from-orange-500 to-yellow-300 rounded-full'
      />

      {/* Blast + particles */}
      <motion.div
        variants={blastVariants}
        className='absolute inset-0 flex items-center justify-center pointer-events-none'
      >
        <div className='absolute w-24 h-24 bg-orange-400/20 rounded-full blur-2xl' />

        {[...Array(particles)].map((_, i) => {
          const angle = (i / particles) * Math.PI * 2;
          return (
            <motion.div
              key={i}
              className='absolute w-1.5 h-1.5 bg-yellow-400 rounded-full'
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{
                x: Math.cos(angle) * 40,
                y: Math.sin(angle) * 40,
                opacity: 0,
              }}
              transition={{ delay: 1.3, duration: 0.5 }}
            />
          );
        })}
      </motion.div>

      {/* ✅ LOGO (default width & height) */}
      <motion.img
        src={imageUrl}
        alt='Client Logo'
        style={{ width, height }}
        className='relative z-10 object-contain drop-shadow-sm hover:scale-105 transition'
      />
    </motion.div>
  );
};

export default ClientLogoSection;
