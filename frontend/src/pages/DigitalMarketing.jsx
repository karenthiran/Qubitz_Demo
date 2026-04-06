import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Helmet } from "react-helmet-async";
import DigitalMarketingApproch from "../Components/services/digitalMarketing/DigitalMarketingApproch";
import DigitalMarketingHero from "../Components/services/digitalMarketing/DigitalMarketingHero";
import TypesOfDigitalMarketing from "../Components/services/digitalMarketing/TypesOfDigitalMarketing";
import WhyChooseOurDigitalMarketing from "../Components/services/digitalMarketing/WhyChooseOurDigitalMarketing";
import CoustemerWords from "../common/CoustemerWords";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

export const DigitalMarketing = () => {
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
          Digital Marketing Services | SEO, Ads & Social Media - Qubitz
          
        </title>
        <meta
          name='description'
          content='Grow faster with Qubitz digital marketing services: SEO, Google Ads, social media marketing, content strategy, and conversion optimization for modern brands.'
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
          <DigitalMarketingHero />
        </section>
        <section>
          <DigitalMarketingApproch />
        </section>
        <section>
          <TypesOfDigitalMarketing />
        </section>
        <section>
          <WhyChooseOurDigitalMarketing />
        </section>
        <section>
          <CoustemerWords />
        </section>
      </div>
    </>
  );
};

export default DigitalMarketing;
