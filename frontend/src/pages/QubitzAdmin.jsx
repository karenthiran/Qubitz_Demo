import {
  Briefcase,
  Calendar,
  ChevronRight,
  FileText,
  LogOut,
  Menu, // Added for mobile
  Users,
  Video,
  X, // Added for mobile
} from "lucide-react";
import { useEffect, useState } from "react";
import { FaFolderOpen } from "react-icons/fa";
import { GrArticle } from "react-icons/gr";
import { MdOutlineEmojiEvents } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import AddArticles from "../Components/adminSubContents/AddArticles";
import AddEvent from "../Components/adminSubContents/AddEvent";
import AddOpenings from "../Components/adminSubContents/AddOpenings";
import Applications from "../Components/adminSubContents/Applications";
import ManageArticles from "../Components/adminSubContents/ManageArticles";
import ManageEvents from "../Components/adminSubContents/ManageEvents";
import { ManageMeetings } from "../Components/adminSubContents/ManageMeetings";
import ManageOpenings from "../Components/adminSubContents/ManageOpenings";
import VacancyApplications from "../Components/adminSubContents/VacancyApplications";

const tasks = [
  {
    id: "articles",
    name: "Articles",
    icon: <FileText size={20} />,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    id: "manage-articles",
    name: "Manage Articles",
    icon: <GrArticle size={20} />,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    id: "events",
    name: "Events",
    icon: <Calendar size={20} />,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    id: "manage-events",
    name: "Manage Events",
    icon: <MdOutlineEmojiEvents size={20} />,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    id: "resumes",
    name: "JoinRequests",
    icon: <Users size={20} />,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    id: "vacancies",
    name: "Vacancies",
    icon: <Briefcase size={20} />,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    id: "manage-vacancies",
    name: "Manage Vacancies",
    icon: <FaFolderOpen size={20} />,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    id: "vacancy-applications",
    name: "Applications",
    icon: <FaFolderOpen size={20} />,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    id: "meetings",
    name: "Meetings",
    icon: <Video size={20} />,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
];

export const QubitzAdmin = () => {
  const [activeTab, setActiveTab] = useState("articles");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [activeTab]);

  const handleSignOut = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "articles":
        return <AddArticles />;
      case "manage-articles":
        return <ManageArticles />;
      case "events":
        return <AddEvent />;
      case "manage-events":
        return <ManageEvents />;
      case "vacancies":
        return <AddOpenings />;
      case "manage-vacancies":
        return <ManageOpenings />;
      case "vacancy-applications":
        return <VacancyApplications />;
      case "resumes":
        return <Applications />;
      case "meetings":
        return <ManageMeetings />;
      default:
        return <AddArticles />;
    }
  };

  return (
    /* 1. Use h-screen and overflow-hidden on the wrapper to lock the viewport */
    <div className='flex h-screen bg-slate-50 overflow-hidden '>
      {/* --- MOBILE OVERLAY --- */}
      {isSidebarOpen && (
        <div
          className='fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[40] lg:hidden'
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* --- SIDEBAR --- */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-[50] w-72 bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen /* 2. Sidebar locked to screen height */
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Sidebar Header */}
        <div className='p-8 flex items-center justify-between flex-shrink-0'>
          <div>
            <h1 className='text-xl font-black text-primary uppercase tracking-tighter'>
              Qubitz<span className='text-secondary'>Admin</span>
            </h1>
            <p className='text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1'>
              Control Panel
            </p>
          </div>
          <button
            className='lg:hidden p-2 text-gray-400'
            onClick={() => setIsSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Links - Scrollable only if items exceed height */}
        <nav className='flex-1 px-4 space-y-1 overflow-y-auto no-scrollbar'>
          {tasks.map((task) => (
            <button
              key={task.id}
              onClick={() => setActiveTab(task.id)}
              className={`w-full flex items-center justify-between p-1.5 rounded-2xl transition-all duration-200 group ${
                activeTab === task.id
                  ? "bg-primary text-white shadow-lg shadow-slate-200"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <div className='flex items-center gap-4'>
                <div
                  className={`p-2 rounded-xl transition-colors ${
                    activeTab === task.id
                      ? "bg-white/10 text-white"
                      : `${task.bg} ${task.color}`
                  }`}
                >
                  {task.icon}
                </div>
                <span className='font-bold text-sm'>{task.name}</span>
              </div>
              <ChevronRight
                size={14}
                className={`transition-transform ${activeTab === task.id ? "opacity-100" : "opacity-0"}`}
              />
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className='p-4 border-t border-gray-100 flex-shrink-0'>
          <button
            onClick={handleSignOut}
            className='w-full flex items-center gap-4 p-4 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-colors'
          >
            <LogOut size={20} />
            <span className='text-sm'>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      {/* 3. overflow-y-auto here makes only this section scroll */}
      <main className='flex-1 flex flex-col h-screen overflow-y-auto min-w-0'>
        {/* Top Header Bar */}
        <header className='h-20 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-6 lg:px-12 sticky top-0 z-30 flex-shrink-0'>
          <div className='flex items-center gap-4'>
            <button
              className='lg:hidden p-2 text-gray-600 bg-gray-50 rounded-xl'
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>

            <div className='hidden sm:block'>
              <h2 className='text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none'>
                Active Module
              </h2>
              <p className='text-base lg:text-lg font-bold text-gray-900 capitalize'>
                {activeTab.replace("-", " ")}
              </p>
            </div>
          </div>

          <div className='flex items-center gap-4'>
            <div className='text-right hidden md:block'>
              <p className='text-sm font-bold text-gray-900 leading-none'>
                System Admin
              </p>
              <span className='text-[9px] text-emerald-500 font-black uppercase tracking-tighter'>
                Online
              </span>
            </div>
            <div className='h-10 w-10 overflow-hidden'>
              <img
                src='/assets/qubitzsm.png'
                alt='logo'
                className='w-full h-full object-contain'
              />
            </div>
          </div>
        </header>

        {/* Scrollable Section */}
        <section className='p-4 lg:p-8 w-full max-w-7xl mx-auto'>
          <div className='bg-white rounded-[1.5rem] lg:rounded-[2.5rem] p-4 lg:p-10 border border-gray-100 shadow-sm'>
            {renderContent()}
          </div>
        </section>
      </main>
    </div>
  );
};

export default QubitzAdmin;
