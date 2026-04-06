import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Helmet } from "react-helmet-async";
import ChooseOurExtendedTeam from "../Components/services/extendedTeams/ChooseOurExtendedTeam";
import ExtendedHero from "../Components/services/extendedTeams/ExtendedHero";
import HowTeamWorks from "../Components/services/extendedTeams/HowTeamWorks";
import CoustemerWords from "../common/CoustemerWords";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

export const ExtendedTeams = () => {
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
          Extended Team Services | Dedicated Developers & Marketing Teams - Qubitz
          
        </title>
        <meta
          name='description'
          content='Build your extended team with Qubitz: dedicated developers, designers, and digital marketers to scale faster with flexible hiring and delivery support.'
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
          <ExtendedHero />
        </section>
        <section>
          <HowTeamWorks />
        </section>
        <section>
          <ChooseOurExtendedTeam />
        </section>
        <section>
          <CoustemerWords />
        </section>
      </div>
    </>
  );
};

export default ExtendedTeams;
