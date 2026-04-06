import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    text: "Truly grateful to Qubitz for the incredible support from day one. Helping build my brand from scratch and treating my business as if it were their own. More than a digital marketing agency, they truly feel like family.",
    author: "Anicham Boutique",
    role: "Founder",
  },
  {
    id: 2,
    text: "As the President of the Leo Club of Trincomalee Heroes, I sincerely thank Team Qubitz for designing and developing our official club website. Their professionalism, creativity, and attention to detail truly brought our vision to life.",
    author: "Leo Uthayashankar",
    role: "President, Leo Club",
  },
  {
    id: 3,
    text: "Speechless about their Creativity & Service. Qubitz team are Available 24/7 at your door step. Moreover they are like family, working for you. Hats off Qubitz team. Much love ❤️ & God bless u 🙏.",
    author: "Mohamed Izzath",
    role: "Kulfi Time",
  },
];

export const TestimonialsCards = () => {
  return (
    // Removed the outer section and padding to let the parent control layout
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
      {testimonials.map((testimonial, index) => (
        <TestimonialCard
          key={testimonial.id}
          testimonial={testimonial}
          index={index}
        />
      ))}
    </div>
  );
};

const TestimonialCard = ({ testimonial, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      // Reduced card padding from p-8 to p-6
      className='flex flex-col h-full bg-[#ffffff] p-6 rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/40 relative overflow-hidden'
    >
      {/* Smaller Quote Icon */}
      <div className='absolute top-2 right-4 text-slate-100 font-serif text-6xl pointer-events-none'>
        ”
      </div>

      <div className='relative z-10 flex-grow'>
        <p className='text-slate-600 leading-relaxed text-sm md:text-base mb-6 italic'>
          "{testimonial.text}"
        </p>
      </div>

      <div className='flex items-center gap-3 pt-4 border-t border-slate-50'>
        <div className='flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-lg'>
          {testimonial.author.charAt(0)}
        </div>
        <div className='min-w-0'>
          <h4 className='text-slate-900 font-bold text-sm truncate'>
            {testimonial.author}
          </h4>
          <p className='text-orange-600 font-medium text-[10px] uppercase tracking-wider'>
            {testimonial.role}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialsCards;
