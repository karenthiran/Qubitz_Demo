import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Helmet } from "react-helmet-async";
import HowWeHelp from "../Components/services/webdevelopment/HowWeHelp";
import MobileApplication from "../Components/services/webdevelopment/MobileApplication";
import ServiceHero from "../Components/services/webdevelopment/ServiceHero";
import WebAppilication from "../Components/services/webdevelopment/WebAppilication";
import WhyChooseOurMobileApplication from "../Components/services/webdevelopment/WhyChooseOurMobileApplication";
import CoustemerWords from "../common/CoustemerWords";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

export const WebDevelopment = () => {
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
          Web Development Services | fast, responsive, SEO-friendly websites with modern tech. Get custom web development for business websites
          Company
        </title>
        <meta
          name='description'
          content='Qubitz builds fast, responsive, SEO-friendly websites with modern tech. Get custom web ddevelopment for business websites, landing pages, and platform.'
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
        {/* Visible H1 should be inside ServiceHero */}
        <section>
          <ServiceHero />
        </section>
        <section>
          <WebAppilication />
        </section>
        <section>
          {" "}
          <HowWeHelp />
        </section>
        <section>
          <MobileApplication />
        </section>
        <section>
          <WhyChooseOurMobileApplication />
        </section>
        <section>
          <CoustemerWords />
        </section>
      </div>
    </>
  );
};

export default WebDevelopment;
