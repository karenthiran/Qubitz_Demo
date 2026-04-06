import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Helmet } from "react-helmet-async";
import AboutHero from "../Components/aboutUs/AboutHero";
import AnimatedCounters from "../Components/aboutUs/AnimatedCounters";
import AskForMeeting from "../Components/aboutUs/AskForMeeting";
import BerifAbout from "../Components/aboutUs/BerifAbout";
import CoustemerWords from "../common/CoustemerWords";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

export const AboutUs = () => {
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
            start: "top 98%", // Animation starts when top of section hits 98% of viewport
            end: "top 2%",
            toggleActions: "play none none none",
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
          About Qubitz Solutions | Digital Solutions & Software Experts
          
        </title>
        <meta
          name='description'
          content='Learn about Qubitz Solutions, a digital solutions company specializing in web development, SEO, AI services, and custom software for modern businesses.'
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
          <AboutHero />
        </section>{" "}
        <section>
          <BerifAbout />
        </section>
        <section>
          <AnimatedCounters />
        </section>
        <section>
          <CoustemerWords />
        </section>
        <section>
          <AskForMeeting />
        </section>
      </div>
    </>
  );
};
export default AboutUs;
