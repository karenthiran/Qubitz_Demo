const PrivacyPolicy = () => {
  const sections = [
    { id: "controller", title: "1. Data Controller" },
    { id: "types", title: "2. Types of Data" },
    { id: "basis", title: "3. Lawful Basis" },
    { id: "purposes", title: "4. Purposes" },
    { id: "retention", title: "5. Data Retention" },
    { id: "sharing", title: "6. Sharing Data" },
    { id: "rights", title: "7. Your Rights" },
    { id: "security", title: "8. Data Security" },
    { id: "cookies", title: "9. Cookies" },
    { id: "breach", title: "10. Data Breaches" },
    { id: "third-party", title: "11. Third-Party Links" },
    { id: "changes", title: "12. Changes" },
    { id: "governing", title: "13. Governing Law" },
  ];

  return (
    <div className='bg-[#F8FAFC] min-h-screen pb-20 mt-8 antialiased rounded-4xl'>
      {/* Hero Header */}
      <header className='bg-primary rounded-4xl py-20 px-6 text-center text-white relative overflow-hidden mb-4'>
        <div className='relative z-10'>
          <h1 className='text-4xl md:text-6xl font-extrabold mb-6 tracking-tight'>
            Privacy Policy
          </h1>
          <div className='flex flex-col md:flex-row items-center justify-center gap-4 text-blue-100/80 text-sm md:text-base'>
            <span className='bg-white/10 px-4 py-1 rounded-full border border-white/20'>
              Effective Date: 1/1/2026
            </span>
            <span className='hidden md:block'>•</span>
            <span className='bg-white/10 px-4 py-1 rounded-full border border-white/20'>
              Last Updated: 1/1/2026
            </span>
          </div>
        </div>
      </header>

      <div className='max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-12 '>
        {/* Sticky Sidebar Navigation */}
        <aside className='hidden lg:block sticky top-8 h-fit bg-white p-6 rounded-3xl shadow-sm border border-slate-200'>
          <nav className='space-y-1'>
            <p className='text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4'>
              Documentation
            </p>
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className='block text-slate-500 hover:text-[#F68414] transition-all duration-200 py-1.5 text-sm font-medium border-l-2 border-transparent hover:border-[#F68414] pl-3'
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Legal Content */}
        <main className='lg:col-span-3 bg-white p-8 md:p-16 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100'>
          <div className='prose prose-slate max-w-none'>
            <p className='text-xl leading-relaxed text-slate-600 mb-12 italic border-l-4 border-[#F68414] pl-6'>
              "At Qubitz, protecting your privacy and personal data is our
              highest priority. We are fully committed to respecting your rights
              and handling your personal data in compliance with GDPR and other
              applicable laws."
            </p>

            <div className='grid md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl mb-12'>
              <div>
                <h4 className='text-[#242947] font-bold mb-2'>
                  "we," "us," "our"
                </h4>
                <p className='text-sm text-slate-500 m-0'>Refer to Qubitz.</p>
              </div>
              <div>
                <h4 className='text-[#242947] font-bold mb-2'>"you," "your"</h4>
                <p className='text-sm text-slate-500 m-0'>
                  Refer to individuals whose data we process.
                </p>
              </div>
            </div>

            {/* Section 1 */}
            <section id='controller' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                1. Data Controller Information
              </h2>
              <div className='p-6 rounded-2xl border-2 border-slate-50 space-y-2 text-slate-700'>
                <p className='font-bold text-lg text-[#242947]'>Qubitz</p>
                <p>
                  <strong>Email:</strong> hello@qubitz.solutions
                </p>
                <p>
                  <strong>Phone:</strong> +94 76 764 6190
                </p>
                <p>
                  <strong>Address:</strong> 44/29, Krishnapuram Maddikaly,
                  Trincomalee, 31000
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section id='types' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                2. Types of Personal Data We Collect
              </h2>
              <p className='text-slate-600 mb-4'>
                We collect personal data only when you voluntarily provide it
                through our website or related channels:
              </p>
              <ul className='grid md:grid-cols-2 gap-4 list-none p-0'>
                {[
                  {
                    label: "Contact Information",
                    detail:
                      "Full names, email addresses, and telephone numbers.",
                  },
                  {
                    label: "Business Information",
                    detail: "Company names, job titles, and website URLs.",
                  },
                  {
                    label: "Recruitment Data",
                    detail:
                      "CVs, LinkedIn profiles, NIC numbers, and qualifications.",
                  },
                  {
                    label: "Event Participation",
                    detail:
                      "Names, university details, and contact for event management.",
                  },
                  {
                    label: "Voluntary Data",
                    detail: "Any other information provided via forms.",
                  },
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className='bg-slate-50 p-4 rounded-xl m-0 border border-slate-100'
                  >
                    <strong className='text-[#F68414] block mb-1'>
                      {item.label}
                    </strong>
                    <span className='text-sm text-slate-600'>
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 3 & 4 Grid */}
            <div className='grid md:grid-cols-2 gap-12 mb-16'>
              <section id='basis' className='scroll-mt-12'>
                <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                  3. Lawful Basis
                </h2>
                <ul className='text-sm space-y-3 text-slate-600'>
                  <li>
                    <strong className='text-slate-800'>
                      Contractual Obligation:
                    </strong>{" "}
                    To deliver services or fulfill event participation.
                  </li>
                  <li>
                    <strong className='text-slate-800'>
                      Legitimate Interests:
                    </strong>{" "}
                    For operations, recruitment, and improvements.
                  </li>
                  <li>
                    <strong className='text-slate-800'>
                      Legal Obligation:
                    </strong>{" "}
                    To comply with regulatory requirements.
                  </li>
                  <li>
                    <strong className='text-slate-800'>Consent:</strong> For
                    optional marketing communications.
                  </li>
                </ul>
              </section>
              <section id='purposes' className='scroll-mt-12'>
                <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                  4. Purposes of Processing
                </h2>
                <ul className='text-sm space-y-2 text-slate-600'>
                  <li>Service Delivery & Management</li>
                  <li>Responding to Inquiries</li>
                  <li>Evaluating Job Applications</li>
                  <li>Organizing Events & Collaborations</li>
                  <li>Newsletters & Promotions (With Consent)</li>
                </ul>
              </section>
            </div>

            {/* Section 5 */}
            <section id='retention' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                5. Data Retention
              </h2>
              <div className='bg-white border border-slate-200 rounded-2xl overflow-hidden'>
                <table className='w-full m-0 border-collapse'>
                  <thead className='bg-slate-50 border-b border-slate-200 text-[#242947]'>
                    <tr>
                      <th className='p-4 text-left font-bold uppercase text-[10px] tracking-wider'>
                        Category
                      </th>
                      <th className='p-4 text-left font-bold uppercase text-[10px] tracking-wider'>
                        Retention Period
                      </th>
                    </tr>
                  </thead>
                  <tbody className='text-slate-600 text-sm'>
                    <tr className='border-b border-slate-100'>
                      <td className='p-4 font-medium text-slate-900'>
                        General Inquiries
                      </td>
                      <td className='p-4'>12 Months</td>
                    </tr>
                    <tr className='border-b border-slate-100'>
                      <td className='p-4 font-medium text-slate-900'>
                        Recruitment Data
                      </td>
                      <td className='p-4'>24 Months</td>
                    </tr>
                    <tr>
                      <td className='p-4 font-medium text-slate-900'>
                        Event Participation
                      </td>
                      <td className='p-4'>12 Months post-event</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 6 */}
            <section id='sharing' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                6. Sharing Your Personal Data
              </h2>
              <p className='text-slate-600'>
                We do not sell your data. We share only with:
              </p>
              <ul className='text-slate-600 text-sm mb-6'>
                <li>
                  <strong>Service Providers:</strong> Agents and subcontractors
                  acting on our behalf.
                </li>
                <li>
                  <strong>Legal Compliance:</strong> Regulatory authorities when
                  required by law.
                </li>
              </ul>
            </section>

            {/* Section 7 - Rights */}
            <section id='rights' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                7. Your Rights Under GDPR
              </h2>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                {[
                  "Right of Access",
                  "Right to Rectification",
                  "Right to Erasure",
                  "Right to Restrict Processing",
                  "Right to Data Portability",
                  "Right to Object",
                  "Right to Withdraw Consent",
                ].map((right) => (
                  <div
                    key={right}
                    className='flex items-center gap-3 p-4 bg-[#242947]/[0.02] border border-slate-100 rounded-xl'
                  >
                    <div className='w-2 h-2 rounded-full bg-[#F68414]' />
                    <span className='text-slate-700 font-medium text-sm'>
                      {right}
                    </span>
                  </div>
                ))}
              </div>
              <p className='mt-6 text-sm text-slate-500'>
                To exercise these rights, please contact us at{" "}
                <a
                  href='mailto:hello@qubitz.solutions'
                  className='text-orange-600 font-bold'
                >
                  hello@qubitz.solutions
                </a>
                .
              </p>
            </section>

            {/* Remaining Sections */}
            <div className='space-y-12'>
              <section id='security' className='scroll-mt-12'>
                <h2 className='text-2xl font-bold text-[#242947]'>
                  8. Data Security
                </h2>
                <p className='text-slate-600'>
                  We implement SSL encryption, access controls, and continuous
                  monitoring. Note that no method of transmission over the
                  internet is 100% secure.
                </p>
              </section>

              <section id='cookies' className='scroll-mt-12'>
                <h2 className='text-2xl font-bold text-[#242947]'>
                  9. Cookies and Tracking
                </h2>
                <p className='text-slate-600'>
                  We use <strong>Necessary Cookies</strong> for functionality
                  and <strong>Analytical Cookies</strong> to track performance.
                  You can manage these via browser settings.
                </p>
              </section>

              <section id='breach' className='scroll-mt-12'>
                <h2 className='text-2xl font-bold text-[#242947]'>
                  10. Notification of Data Breaches
                </h2>
                <p className='text-slate-600'>
                  In a significant breach, we will notify you promptly and alert
                  relevant authorities within <strong>72 hours</strong>.
                </p>
              </section>

              {/* Section 11 */}
              <section id='third-party' className='scroll-mt-12'>
                <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                  11. Third-Party Links
                </h2>
                <p className='text-slate-600'>
                  Our website may contain links to third-party websites.
                  <strong> Qubitz</strong> is not responsible for their privacy
                  practices or content. We recommend reviewing the privacy
                  policies of any third-party site before sharing any personal
                  data with them.
                </p>
              </section>

              {/* Section 12 */}
              <section id='changes' className='scroll-mt-12'>
                <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                  12. Changes to This Policy
                </h2>
                <p className='text-slate-600'>
                  We may update this Policy periodically to reflect changes in
                  our practices or legal obligations. Any changes will be posted
                  on this page with an updated "Last Updated" date. We encourage
                  you to review this Policy regularly to stay informed about how
                  we are protecting your data.
                </p>
              </section>

              <section id='governing' className='scroll-mt-12 border-t pt-10'>
                <h2 className='text-2xl font-bold text-[#242947]'>
                  13. Governing Law
                </h2>
                <p className='text-slate-600'>
                  This Policy is governed by the GDPR and the Personal Data
                  Protection Act No. 9 of 2022 of Sri Lanka.
                </p>
              </section>
            </div>

            {/* Contact Grid */}
            <div className='mt-20 pt-10 border-t-2 border-slate-50'>
              <h2 className='text-3xl font-bold text-[#242947] mb-8 text-center'>
                Contact Our Teams
              </h2>
              <div className='grid md:grid-cols-2 gap-6'>
                <div className='bg-slate-50 p-6 rounded-2xl text-center'>
                  <h4 className='font-bold text-slate-900 mb-2'>
                    Info Security (ISO)
                  </h4>
                  <p className='text-xs text-slate-500 mb-4 italic text-balance'>
                    For technical security inquiries
                  </p>
                  <p className='text-sm font-bold text-[#F68414]'>
                    hello@qubitz.solutions
                  </p>
                </div>
                <div className='bg-[#242947] p-6 rounded-2xl text-center text-white shadow-xl shadow-[#242947]/20 scale-105'>
                  <h4 className='font-bold mb-2'>Data Protection (DPO)</h4>
                  <p className='text-xs text-blue-200 mb-4 italic text-balance'>
                    For GDPR & personal data rights
                  </p>
                  <p className='text-sm font-bold text-[#F68414]'>
                    hello@qubitz.solutions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
