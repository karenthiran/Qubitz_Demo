import { useEffect, useState } from "react";
import { HiBars3BottomRight } from "react-icons/hi2";
import { IoMdClose } from "react-icons/io";
// Change Link to NavLink
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import MeetingModal from "../Components/MeetingModal";

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [openMeeting, setOpenMeeting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const toggleNavDrawerOpen = () => setNavDrawerOpen(!navDrawerOpen);

  const handleNavClick = (e, targetId, path) => {
    e.preventDefault();
    setNavDrawerOpen(false);

    if (targetId === "services") {
      if (location.pathname === "/") {
        document
          .getElementById("services")
          ?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/", { state: { scrollTo: "services" } });
      }
    } else {
      navigate(path);
    }
  };

  // Helper to check if Services is the active "route"
  const isServicesActive =
    location.pathname === "/" && location.state?.scrollTo === "services";

  return (
    <>
      <h1 className='sr-only'>
        Qubitz Solutions - Software Development & Digital Agency
      </h1>

      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl bg-primary backdrop-blur-md rounded-full py-4 px-8 transition-all duration-300 z-40 mb-12 shadow-xl ${showHeader ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0"}`}
      >
        <div className='flex justify-between items-center'>
          <NavLink to='/' className='relative z-50'>
            <img
              src='/Qubitz_Logo.png'
              alt=' Qubitz Logo'
              className='h-20 w-auto object-contain absolute top-1/2 -translate-y-1/2 left-0 max-w-none scale-125 md:scale-150 transform-gpu'
            />
          </NavLink>

          {/* Desktop Navigation */}
          <div className='hidden md:flex items-center gap-8'>
            <NavLink
              to='/'
              className={({ isActive }) =>
                isActive && !location.state?.scrollTo
                  ? "nav-link-style active-link"
                  : "nav-link-style"
              }
            >
              Home
            </NavLink>
            <NavLink
              to='/aboutUs'
              className={({ isActive }) =>
                isActive ? "nav-link-style active-link" : "nav-link-style"
              }
            >
              About
            </NavLink>
            <button
              onClick={(e) => handleNavClick(e, "services")}
              className={`nav-link-style cursor-pointer ${isServicesActive ? "active-link" : ""}`}
            >
              Services
            </button>
            <NavLink
              to='/portfolio'
              className={({ isActive }) =>
                isActive ? "nav-link-style active-link" : "nav-link-style"
              }
            >
              Portfolio
            </NavLink>
            <NavLink
              to='/careers'
              className={({ isActive }) =>
                isActive ? "nav-link-style active-link" : "nav-link-style"
              }
            >
              Careers
            </NavLink>

            <button
              onClick={() => setOpenMeeting(true)}
              className='bg-orange-400 hover:bg-orange-500 text-white px-6 py-2 rounded-full font-medium transition-all shadow-md active:scale-95'
            >
              Contact Us
            </button>
          </div>

          <button
            onClick={toggleNavDrawerOpen}
            className='md:hidden text-white p-2'
          >
            <HiBars3BottomRight className='h-8 w-8' />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 ${navDrawerOpen ? "visible" : "invisible"}`}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${navDrawerOpen ? "opacity-100" : "opacity-0"}`}
          onClick={toggleNavDrawerOpen}
        />
        <div
          className={`absolute top-0 right-0 w-[80%] max-w-sm h-full bg-[#1A1C4A] shadow-2xl transform transition-transform duration-500 ease-in-out flex flex-col ${navDrawerOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className='flex items-center justify-between p-6 border-b border-white/10'>
            <span className='text-white font-bold text-xl tracking-tight'>
              MENU
            </span>
            <button
              onClick={toggleNavDrawerOpen}
              className='p-2 rounded-full bg-white/5 text-white'
            >
              <IoMdClose className='h-6 w-6' />
            </button>
          </div>

          <nav className='flex-1 px-8 py-10 flex flex-col gap-6'>
            <NavLink
              to='/'
              onClick={toggleNavDrawerOpen}
              className={({ isActive }) =>
                isActive && !location.state?.scrollTo
                  ? "mobile-nav-item active-mobile"
                  : "mobile-nav-item"
              }
            >
              Home
            </NavLink>
            <NavLink
              to='/aboutUs'
              onClick={toggleNavDrawerOpen}
              className={({ isActive }) =>
                isActive ? "mobile-nav-item active-mobile" : "mobile-nav-item"
              }
            >
              About Us
            </NavLink>
            <button
              onClick={(e) => handleNavClick(e, "services")}
              className={`mobile-nav-item text-left ${isServicesActive ? "active-mobile" : ""}`}
            >
              Services
            </button>
            <NavLink
              to='/portfolio'
              onClick={toggleNavDrawerOpen}
              className={({ isActive }) =>
                isActive ? "mobile-nav-item active-mobile" : "mobile-nav-item"
              }
            >
              Portfolio
            </NavLink>
            <NavLink
              to='/careers'
              onClick={toggleNavDrawerOpen}
              className={({ isActive }) =>
                isActive ? "mobile-nav-item active-mobile" : "mobile-nav-item"
              }
            >
              Careers
            </NavLink>
          </nav>

          <div className='p-8 border-t border-white/10'>
            <button
              onClick={() => {
                toggleNavDrawerOpen();
                setOpenMeeting(true);
              }}
              className='w-full py-4 bg-orange-400 text-white rounded-2xl font-bold shadow-lg active:scale-95 transition-transform'
            >
              LET'S TALK
            </button>
          </div>
        </div>
      </div>

      <MeetingModal open={openMeeting} onClose={() => setOpenMeeting(false)} />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .nav-link-style {
          color: white;
          font-size: 0.875rem;
          font-weight: 500;
          position: relative;
          transition: color 0.3s;
        }
        .nav-link-style::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: #fb923c;
          transition: width 0.3s;
        }
        .nav-link-style:hover::after { width: 100%; }

        /* ACTIVE STYLES */
        .active-link { color: #fb923c !important; }
        .active-link::after { width: 100% !important; }
        
        .active-mobile { color: #fb923c !important; font-weight: 600 !important; }

        .mobile-nav-item {
          color: rgba(255,255,255,0.9);
          font-size: 1.5rem;
          font-weight: 300;
          letter-spacing: 0.025em;
          transition: color 0.2s;
        }
        .mobile-nav-item:hover { color: #fb923c; }
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); border: 0; }
      `,
        }}
      />
    </>
  );
};

export default Header;
