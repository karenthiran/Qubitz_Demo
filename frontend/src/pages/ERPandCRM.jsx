import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Helmet } from "react-helmet-async";
import CoustemerWords from "../common/CoustemerWords";
import ChooseOurERPCRM from "../Components/services/ERPandCRM/ChooseOurERPCRM";
import CRMservices from "../Components/services/ERPandCRM/CRMservices";
import ERPCRMApproach from "../Components/services/ERPandCRM/ERPCRMApproach";
import ERPCRMhero from "../Components/services/ERPandCRM/ERPCRMhero";
import ERPservices from "../Components/services/ERPandCRM/ERPservices";
import ToolsWeWork from "../Components/services/ERPandCRM/ToolsWeWork";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

export const ERPandCRM = () => {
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
          ERP and CRM Services | Business Automation Software - Qubitz
        </title>
        <meta
          name='description'
          content='Qubitz provides ERP and CRM solutions to streamline operations, improve customer management, and automate workflow with scalable business software.'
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
          <ERPCRMhero />
        </section>
        <section>
          <ERPCRMApproach />
        </section>
        <section>
          <ERPservices />
        </section>
        <section>
          <CRMservices />
        </section>
        <section>
          <ChooseOurERPCRM />
        </section>
        <section>
          <ToolsWeWork />
        </section>
        <section>
          <CoustemerWords />
        </section>
      </div>
    </>
  );
};

export default ERPandCRM;
