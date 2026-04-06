import { AiFillInstagram } from "react-icons/ai";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoCallOutline } from "react-icons/io5";
import { LuMapPin } from "react-icons/lu";
import { TfiEmail } from "react-icons/tfi";
import { Link } from "react-router-dom";

const services = [
  { id: "Mobile & Web Applications", goto: "/webDevelopment" },
  { id: "Artificial Intelligence", goto: "/artificial-intelligence" },
  { id: "Digital Marketing", goto: "/digitalMarketing" },
  { id: "UI/UX Design", goto: "/uiux" },
  { id: "Extended Teams", goto: "/extendedTeams" },
  { id: "ERP & CRM Solutions", goto: "/erpandcrm" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <FaFacebookF />,
      href: "https://www.facebook.com/Qubitz.io",
      color: "hover:bg-blue-600",
    },
    {
      icon: <FaXTwitter />,
      href: "https://x.com/Qubitz_io?t=ojAY2L6g2cR35BcTnh7GPw&s=09",
      color: "hover:bg-black",
    },
    {
      icon: <AiFillInstagram />,
      href: "https://www.instagram.com/qubitz.io?",
      color: "hover:bg-pink-500",
    },
    {
      icon: <FaLinkedinIn />,
      href: "https://www.linkedin.com/company/qubitz-io/",
      color: "hover:bg-blue-700",
    },
  ];

  return (
    <footer className='bg-white border-t border-gray-100 pt-8 pb-8 px-6 rounded-4xl mx-auto max-w-7xl'>
      <div className='container mx-auto'>
        {/* Main Grid: 1 col on mobile, 2 on tablet, 4 on desktop */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-4'>
          {/* Brand Section */}
          <div className='flex flex-col items-center lg:items-start text-center lg:text-left'>
            <img
              src='/assets/LargeQ.png'
              alt='Qubitz logo'
              className='h-15 w-auto mb-2 hover:grayscale-0 transition-all duration-300'
            />
            <p className='text-primary font-bold text-sm leading-relaxed mb-2 max-w-xs'>
              Qubitz Digital Solutions (Pvt) Ltd
            </p>
            <p className='text-gray-500 text-sm leading-relaxed mb-6 max-w-xs'>
              Qubitz is a forward-thinking digital partner offering end-to-end
              IT solutions and impactful digital marketing strategies.
            </p>
            <div className='flex gap-3'>
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className={`w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-600 transition-all duration-300 hover:text-white ${social.color} shadow-sm`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services Section */}
          <div className='text-center lg:text-left'>
            <h3 className='text-sm font-bold uppercase tracking-wider text-gray-900 mb-6'>
              Services
            </h3>
            <ul className='space-y-3'>
              {services.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.goto}
                    className='text-gray-500 hover:text-blue-600 text-sm transition-colors duration-200'
                  >
                    {item.id}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Section */}
          <div className='text-center lg:text-left'>
            <h3 className='text-sm font-bold uppercase tracking-wider text-gray-900 mb-6'>
              Company
            </h3>
            <ul className='space-y-3'>
              <li>
                <Link
                  to='/'
                  className='text-gray-500 hover:text-blue-600 text-sm transition-colors duration-200'
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to='/aboutUs'
                  className='text-gray-500 hover:text-blue-600 text-sm transition-colors duration-200'
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to='/portfolio'
                  className='text-gray-500 hover:text-blue-600 text-sm transition-colors duration-200'
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to='/careers'
                  className='text-gray-500 hover:text-blue-600 text-sm transition-colors duration-200'
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className='text-center lg:text-left'>
            <h3 className='text-sm font-bold uppercase tracking-wider text-gray-900 mb-6'>
              Contact Us
            </h3>
            <div className='space-y-4'>
              <a
                href='mailto:hello@qubitz.solutions'
                className='flex items-center justify-center lg:justify-start gap-3 group'
              >
                <div className='p-2 rounded-lg bg-white border border-gray-100 group-hover:bg-blue-50 transition-colors'>
                  <TfiEmail className='text-primary' />
                </div>
                <span className='text-sm text-gray-500 group-hover:text-blue-600 transition-colors'>
                  hello@qubitz.solutions
                </span>
              </a>
              <div className='flex items-center justify-center lg:justify-start gap-3 group'>
                <div className='p-2 rounded-lg bg-white border border-gray-100'>
                  <IoCallOutline className='text-primary' />
                </div>
                <span className='text-sm text-gray-500'>
                  +94 76 357 2139
                  <br />
                  +94 76 764 6190
                </span>
              </div>
              <div className='flex items-center justify-center lg:justify-start gap-3 group'>
                <div className='p-2 rounded-lg bg-white border border-gray-100'>
                  <LuMapPin className='text-primary' />
                </div>
                <span className='text-sm text-gray-500 leading-tight'>
                  44/29, Krishnapuram Maddikaly,
                  <br />
                  Trincomalee, 31000
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4'>
          <p className='text-gray-400 text-xs'>
            © {currentYear} Qubitz. All Rights Reserved.
          </p>
          <div className='flex gap-6'>
            <Link
              to='/privacypolicy'
              className='text-xs text-gray-400 hover:text-gray-600'
            >
              Privacy Policy
            </Link>
            <Link
              to='/termsandconditions'
              className='text-xs text-gray-400 hover:text-gray-600'
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
