import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { CareerBenefits } from "../Components/careers/CareerBenefits";
import { CareerHero } from "../Components/careers/CareerHero";
import JobVacancy from "../Components/careers/JobVacancy";
import JoinOurPool from "../Components/careers/JoinOurPool";
import LifeAtQubitz from "../Components/careers/LifeAtQubitz";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

export const Careers = () => {
  const location = useLocation();
  const main = useRef();

  useEffect(() => {
    // Check if we arrived here with a 'scrollTo' instruction
    if (location.state?.scrollTo) {
      const elementId = location.state.scrollTo;

      // We use a small timeout to ensure the DOM has fully rendered
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);

      // Clear the state so it doesn't scroll again on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location]);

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
          Careers at Qubitz Solutions | Digital Marketing & Software Solutions
          Company
        </title>
        <meta
          name='description'
          content='Join Qubitz Solutions and build your career in web development, UI/UX design, digital marketing, SEO, AI, and custom software solutions for modern businesses. Explore open positions and internship opportunities'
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
          <CareerHero />
        </section>
        <section id='jobvacancy'>
          <JobVacancy />
        </section>
        <section>
          <CareerBenefits />
        </section>
        <section>
          <JoinOurPool />
        </section>
        <section id='lifeAtQubitz'>
          <LifeAtQubitz />
        </section>
      </div>
    </>
  );
};

export default Careers;
