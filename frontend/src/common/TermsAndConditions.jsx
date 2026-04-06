const TermsAndConditions = () => {
  const sections = [
    { id: "introduction", title: "Introduction" },
    { id: "cookies", title: "Cookies" },
    { id: "license", title: "License" },
    { id: "comments", title: "User Comments" },
    { id: "hyperlinking", title: "Hyperlinking" },
    { id: "iframes", title: "iFrames" },
    { id: "content-liability", title: "Content Liability" },
    { id: "privacy", title: "Your Privacy" },
    { id: "reservation", title: "Reservation of Rights" },
    { id: "disclaimer", title: "Disclaimer" },
  ];

  return (
    <div className='bg-[#F8FAFC] min-h-screen pb-20 mt-8 antialiased rounded-4xl'>
      {/* Hero Header */}
      <header className='bg-[#242947] rounded-4xl py-20 px-6 text-center text-white relative overflow-hidden mb-4'>
        <div className='relative z-10'>
          <h1 className='text-4xl md:text-6xl font-extrabold mb-6 tracking-tight'>
            Terms and Conditions
          </h1>
          <p className='text-blue-100/80 text-sm md:text-base max-w-2xl mx-auto'>
            Welcome to Qubitz. These rules and regulations outline the usage of
            our website and services.
          </p>
        </div>
      </header>

      <div className='max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-12'>
        {/* Sticky Sidebar Navigation */}
        <aside className='hidden lg:block sticky top-8 h-fit bg-white p-6 rounded-3xl shadow-sm border border-slate-200'>
          <nav className='space-y-1'>
            <p className='text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4'>
              Legal Navigation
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
            {/* Introduction */}
            <section id='introduction' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                Welcome to Qubitz!
              </h2>
              <p className='text-slate-600 leading-relaxed'>
                These terms and conditions outline the rules and regulations for
                the use of
                <strong> Qubitz's</strong> Website, located at{" "}
                <strong>qubitz.solutions</strong>.
              </p>
              <div className='bg-blue-50 border-l-4 border-primary p-4 my-6 text-sm text-slate-700'>
                By accessing this website we assume you accept these terms and
                conditions. Do not continue to use Qubitz if you do not agree to
                take all of the terms and conditions stated on this page.
              </div>
            </section>

            {/* Cookies */}
            <section id='cookies' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                Cookies
              </h2>
              <p className='text-slate-600'>
                We employ the use of cookies. By accessing Qubitz, you agreed to
                use cookies in agreement with Qubitz's Privacy Policy.
              </p>
              <p className='text-slate-600 mt-4'>
                Most interactive websites use cookies to let us retrieve the
                user’s details for each visit. Cookies are used by our website
                to enable the functionality of certain areas to make it easier
                for people visiting our website.
              </p>
            </section>

            {/* License */}
            <section id='license' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                License
              </h2>
              <p className='text-slate-600 mb-4'>
                Unless otherwise stated, Qubitz and/or its licensors own the
                intellectual property rights for all material on Qubitz. All
                intellectual property rights are reserved.
              </p>
              <div className='bg-slate-50 p-6 rounded-2xl border border-slate-100'>
                <p className='font-bold text-slate-800 mb-2'>You must not:</p>
                <ul className='space-y-2 text-slate-600 list-disc pl-5'>
                  <li>Republish material from Qubitz</li>
                  <li>Sell, rent, or sub-license material from Qubitz</li>
                  <li>Reproduce, duplicate or copy material from Qubitz</li>
                  <li>Redistribute content from Qubitz</li>
                </ul>
              </div>
            </section>

            {/* User Comments */}
            <section id='comments' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                User Comments
              </h2>
              <p className='text-slate-600 mb-4 text-sm'>
                Parts of this website offer an opportunity for users to post and
                exchange opinions and information.
                <strong> Qubitz</strong> does not filter, edit, publish or
                review Comments prior to their presence on the website.
              </p>
              <div className='space-y-4 text-slate-600 text-sm'>
                <p>
                  To the extent permitted by applicable laws, Qubitz shall not
                  be liable for the Comments or for any liability, damages, or
                  expenses caused as a result of any use of the Comments on this
                  website.
                </p>
                <div className='bg-orange-50 p-6 rounded-2xl border border-orange-100'>
                  <p className='font-bold text-slate-800 mb-2'>
                    By posting comments, you warrant that:
                  </p>
                  <ul className='list-disc pl-5 space-y-2'>
                    <li>
                      You are entitled to post the Comments and have all
                      necessary licenses;
                    </li>
                    <li>
                      The Comments do not invade any intellectual property
                      right;
                    </li>
                    <li>
                      The Comments do not contain defamatory, libelous, or
                      offensive material;
                    </li>
                    <li>
                      The Comments will not be used to promote business or
                      unlawful activity.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Hyperlinking */}
            <section id='hyperlinking' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                Hyperlinking to our Content
              </h2>
              <p className='text-slate-600 mb-4 font-semibold'>
                The following organizations may link to our Website without
                prior written approval:
              </p>
              <ul className='grid md:grid-cols-2 gap-3 list-none p-0'>
                {[
                  "Government agencies",
                  "Search engines",
                  "News organizations",
                  "Online directory distributors",
                  "System-wide Accredited Businesses",
                ].map((item) => (
                  <li
                    key={item}
                    className='flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-sm text-slate-700'
                  >
                    <span className='text-[#F68414]'>•</span> {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* iFrames  */}
            <section id='iframes' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                iFrames
              </h2>
              <p className='text-slate-600'>
                Without prior approval and written permission, you may not
                create frames around our Webpages that alter in any way the
                visual presentation or appearance of our Website.
              </p>
            </section>

            {/* Content Liability */}
            <section id='content-liability' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                Content Liability
              </h2>
              <p className='text-slate-600'>
                We shall not be held responsible for any content that appears on
                your Website. You agree to protect and defend us against all
                claims on your Website. No link(s) should appear on any Website
                that may be interpreted as libelous, obscene, or criminal, or
                which infringes, otherwise violates, or advocates the
                infringement or other violation of, any third party rights.
              </p>
            </section>

            {/* Your Privacy */}
            <section id='privacy' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                Your Privacy
              </h2>
              <p className='text-slate-600'>
                Please read our{" "}
                <a
                  href='/privacypolicy'
                  className='text-orange-600 font-bold hover:underline'
                >
                  Privacy Policy
                </a>
                .
              </p>
            </section>

            {/* Reservation of Rights  */}
            <section id='reservation' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                Reservation of Rights
              </h2>
              <p className='text-slate-600'>
                We reserve the right to request that you remove all links or any
                particular link to our Website. You approve to remove all links
                to our Website upon request immediately. We also reserve the
                right to amend these terms and conditions and its linking policy
                at any time. By continuously linking to our Website, you agree
                to be bound to and follow these linking terms and conditions.
              </p>
            </section>

            {/* Disclaimer */}
            <section id='disclaimer' className='scroll-mt-12 mb-16'>
              <h2 className='text-2xl font-bold text-[#242947] mb-4'>
                Disclaimer
              </h2>
              <p className='text-slate-600 mb-6'>
                To the maximum extent permitted by applicable law, we exclude
                all representations, warranties, and conditions relating to our
                website and the use of this website.
              </p>
              <div className='grid gap-4'>
                {[
                  "Limit or exclude our or your liability for death or personal injury",
                  "Limit or exclude our or your liability for fraud or fraudulent misrepresentation",
                  "Modify any of our or your liabilities in any way not permitted under law",
                  "Exclude any of our or your liabilities that may not be excluded under law",
                ].map((text, i) => (
                  <div
                    key={i}
                    className='p-4 border-2 border-slate-50 rounded-xl flex items-start gap-4'
                  >
                    <span className='bg-[#242947] text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-1'>
                      {i + 1}
                    </span>
                    <p className='text-sm text-slate-600 m-0'>{text}</p>
                  </div>
                ))}
              </div>
              <p className='mt-8 text-slate-500 italic text-sm text-center'>
                As long as the website and the information and services on the
                website are provided free of charge, we will not be liable for
                any loss or damage of any nature.
              </p>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TermsAndConditions;
