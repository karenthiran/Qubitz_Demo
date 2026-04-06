import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Helmet } from "react-helmet-async";
import CoustemerWords from "../common/CoustemerWords";
import UiDesignApporch from "../Components/services/uiux/UiDesignApporch";
import UIUXDesignSolutions from "../Components/services/uiux/UIUXDesignSolutions";
import UiUxHero from "../Components/services/uiux/UiUxHero";
import UIUXTools from "../Components/services/uiux/UIUXTools";
import WhyChooseOurUIUX from "../Components/services/uiux/WhyChooseOurUIUX";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

export const UIUX = () => {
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
            toggleActions: "play none none none", // Plays forward on scroll down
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
          UI/UX Design Services | Product & Website Design
        </title>
        <meta
          name='description'
          content='Qubitz UI\UX design services include user research, wireframes, UI design, and product design systems to improve usablity and conversions.'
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
          <UiUxHero />
        </section>
        <section>
          <UiDesignApporch />
        </section>
        <section>
          <UIUXDesignSolutions />
        </section>
        <section>
          <UIUXTools />
        </section>
        <section>
          <WhyChooseOurUIUX />
        </section>
        <section>
          <CoustemerWords />
        </section>
      </div>
    </>
  );
};

export default UIUX;
