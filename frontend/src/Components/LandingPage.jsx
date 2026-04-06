import { Outlet } from "react-router-dom";
import Footer from "../common/Footer";
import Header from "../common/Header";

export const LandingPage = () => {
  return (
    <div className='px-8 md:px-16 py-8 bg-[#fafafac4] '>
      {/* Header */}
      <Header />
      {/* main Content */}
      <main className='pt-12'>
        <Outlet />
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;
