import TestimonialsCards from "./TestimonialsCards";

export const CoustemerWords = () => {
  return (
    // Reduced padding-top and added a tighter max-width container
    <section className='py-12 px-4 sm:px-6 lg:px-8 bg-[#ffffff] mb-8 rounded-4xl max-w-7xl mx-auto'>
      <div className='max-w-6xl mx-auto'>
        <h2 className='mx-auto max-w-3xl text-center font-bold tracking-tight text-slate-900 text-2xl sm:text-3xl md:text-4xl leading-tight'>
          What our <span className='text-[#F68414]'>customers</span> say about
          our work
        </h2>
        <div className='mx-auto mt-3 h-1 w-16 rounded-full bg-[#F68414]'></div>

        {/* The child component now handles only the grid */}
        <div className='mt-10'>
          <TestimonialsCards />
        </div>
      </div>
    </section>
  );
};

export default CoustemerWords;
