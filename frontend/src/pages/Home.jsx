import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import ChooseUs from "../Components/homePage/ChooseUs";
import DigitalExperiences from "../Components/homePage/DigitalExperiences";
import Hero from "../Components/homePage/Hero";
import Introduction from "../Components/homePage/Introduction";
import { TrustedClientsSection } from "../Components/homePage/TrustedClientsSection";
import CoustemerWords from "../common/CoustemerWords";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

export const Home = () => {
  const main = useRef();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo === "services") {
      setTimeout(() => {
        document
          .getElementById("services")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  //scoll to animations
  useGSAP(
    () => {
      // Select all direct children of the main container
      const sections = gsap.utils.toArray("section");

      sections.forEach((section) => {
        gsap.from(section.children, {
          // Animates children instead of the section itself
          opacity: 0,
          filter: "blur(5px)",
          y: 20,
          scale: 0.95,
          duration: 1,
          stagger: 0.2, // This makes items appear one after another
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 99%",
            toggleActions: "play none none reverse",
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
          Qubitz Solutions | Web Development, SEO & Digital Marketing 
        </title>
        <meta
          name='description'
          content='Qubitz Solutions offers web development, UI/UX design, digital marketing, and custom software solutions for modern businesses.'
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

        {/* ✅ ORGANIZATION SCHEMA */}
        <script type='application/ld+json'>
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Qubitz Solutions",
            url: "https://qubitz.solutions/",
            logo: "https://qubitz.solutions/logo.png",
            sameAs: ["https://www.linkedin.com/", "https://www.instagram.com/"],
          })}
        </script>
      </Helmet>

      <div ref={main}>
        <section>
          <Hero />
        </section>
        <section id='services'>
          <Introduction />
        </section>
        <section>
          <ChooseUs />
        </section>
        <section>
          <DigitalExperiences />
        </section>
        <section>
          <CoustemerWords />
        </section>
        <section>
          <TrustedClientsSection />
        </section>
      </div>
    </>
  );
};

export default Home;
