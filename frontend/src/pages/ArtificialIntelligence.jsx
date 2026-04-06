import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Helmet } from "react-helmet-async";
import AIHero from "../Components/services/artificialIntellijence/AIHero";
import HowWeBuild from "../Components/services/artificialIntellijence/HowWeBuild";
import WhyChooseOurAI from "../Components/services/artificialIntellijence/WhyChooseOurAI";
import CoustemerWords from "../common/CoustemerWords";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

export const ArtificialIntelligence = () => {
  const main = useRef();

  //scoll to animations
  useGSAP(
    () => {
      // Select all direct children of the main container
      const sections = gsap.utils.toArray("section");

      sections.forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 90%", // Animation starts when top of section hits 80% of viewport
            end: "top 10%",
            toggleActions: "play none none none", // Plays forward on scroll down, reverses on scroll up
          },
        });
      });
    },
    { scope: main },
  );
  return (
    <>
      <Helmet>
        <title>
          Artificial Intelligence Services | Digital Marketing & Software
          Solutions Company
        </title>
        <meta
          name='description'
          content='Qubitz provides artificial intelligence development service, AI automation, and intelligent business solution to improve efficiency and scalability.'
        />
        <link rel='canonical' href='https://qubitz.solutions/' />

        {/* Open Graph */}
        <meta property='og:title' content='Qubitz Solutions' />
        <meta
          property='og:description'
          content='Web, UI/UX & Digital Solutions Company'
        />
        <meta property='og:url' content='https://qubitz.solutions/' />
        <meta property='og:type' content='website' />
      </Helmet>
      <div ref={main} className='mx-auto max-w-7xl'>
        <section>
          <AIHero />
        </section>
        <section>
          <HowWeBuild />
        </section>
        <section>
          <WhyChooseOurAI />
        </section>
        <section>
          <CoustemerWords />
        </section>
      </div>
    </>
  );
};

export default ArtificialIntelligence;
