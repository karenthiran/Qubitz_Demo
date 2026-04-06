import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

const CounterItem = ({ targetValue, label, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, targetValue, {
        duration: 2,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      });
      return () => controls.stop();
    }
  }, [isInView, count, targetValue, index]);

  return (
    <div
      ref={ref}
      className='flex flex-col items-center justify-center py-6 md:py-10 px-4'
    >
      <dt className='text-[9px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-1'>
        {label}
      </dt>
      <dd className='flex items-baseline text-4xl md:text-6xl font-light tracking-tighter text-slate-900'>
        <motion.span style={{ fontVariantNumeric: "tabular-nums" }}>
          {rounded}
        </motion.span>
        <span className='text-orange-500 font-normal ml-1 text-xl md:text-2xl'>
          +
        </span>
      </dd>
    </div>
  );
};

export const AnimatedCounters = () => {
  const stats = [
    { label: "Happy Clients", value: 16 },
    { label: "Global Presence", value: 4 },
    { label: "Projects Delivered", value: 7 },
  ];

  return (
    <section className='relative w-full mb-8 overflow-hidden rounded-[2rem] md:rounded-4xl border border-slate-100 bg-white shadow-sm'>
      {/* BACKGROUND LAYER: Isolated so it doesn't wash out the text */}
      <div
        className="absolute inset-0 z-0 bg-[url('/assets/animatedcounters_bg.jpg')] bg-cover bg-center grayscale opacity-10 scale-y-[-1]"
        aria-hidden='true'
      />

      {/* GRADIENT OVERLAY: Adds depth and ensures text readability */}
      <div className='absolute inset-0 z-10 bg-gradient-to-b from-white/80 via-transparent to-white/80 md:bg-gradient-to-r' />

      {/* CONTENT GRID */}
      <div className='relative z-20 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100/80'>
        {stats.map((stat, index) => (
          <CounterItem
            key={stat.label}
            index={index}
            label={stat.label}
            targetValue={stat.value}
          />
        ))}
      </div>
    </section>
  );
};

export default AnimatedCounters;
