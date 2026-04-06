import {
  AlertCircle,
  Briefcase,
  ChevronDown,
  Clock,
  Loader2,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";
import ApplyModal from "./ApplyModal";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const JobVacancy = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/jobs/all`);
        const data = await res.json();
        if (data.success) setJobs(data.jobs);
      } catch (err) {
        console.error("Error fetching jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const toggleDescription = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleOpenModal = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  return (
    <section className='max-w-7xl mx-auto bg-white rounded-[2rem] my-8 py-12 px-6 md:px-16 shadow-xl shadow-gray-100/50 border border-gray-50'>
      <div className='mb-12'>
        <h2 className='font-black text-4xl md:text-6xl tracking-tight text-slate-900'>
          Open <span className='text-secondary'>Vacancies</span>
        </h2>
        <p className='text-gray-500 text-lg md:text-xl mt-4 max-w-2xl leading-relaxed'>
          Love what you do? We’re looking for ambitious people to join our
          mission.
        </p>
      </div>

      <div className='space-y-4'>
        {loading ? (
          <div className='flex flex-col items-center justify-center py-20 gap-4'>
            <Loader2 className='animate-spin text-blue-600' size={40} />
            <p className='text-slate-400 font-medium'>
              Fetching opportunities...
            </p>
          </div>
        ) : jobs.length === 0 ? (
          <div className='text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200'>
            <AlertCircle className='mx-auto text-slate-300 mb-3' size={48} />
            <p className='text-slate-500 font-medium'>No current openings.</p>
          </div>
        ) : (
          jobs.map((job) => (
            <div
              key={job._id}
              className={`group border-2 transition-all duration-300 rounded-3xl overflow-hidden ${expandedId === job._id ? "border-primary bg-blue-50/30" : "border-gray-100 hover:border-secondarylow hover:bg-gray-50/50"}`}
            >
              <div
                onClick={() => toggleDescription(job._id)}
                className='p-6 md:p-8 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6'
              >
                <div className='flex-1'>
                  <div className='flex items-center gap-3 mb-3'>
                    <span className='bg-secondarylow text-secondary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest'>
                      Active
                    </span>
                    <span className='text-xs text-primary font-mono'>
                      REF-{job._id.slice(-4).toUpperCase()}
                    </span>
                  </div>
                  <h3 className='text-2xl md:text-3xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors'>
                    {job.title}
                  </h3>
                  <div className='flex flex-wrap gap-5'>
                    <div className='flex items-center gap-2 text-gray-500'>
                      <Clock size={18} className='text-primary' />
                      <span className='text-sm font-medium'>Full-Time</span>
                    </div>
                    <div className='flex items-center gap-2 text-gray-500'>
                      <MapPin size={18} className='text-primary' />
                      <span className='text-sm font-medium'>
                        {job.location} ({job.workingType})
                      </span>
                    </div>
                  </div>
                </div>

                <div className='flex items-center gap-4'>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenModal(job);
                    }}
                    className='hidden md:block py-3 px-10 bg-slate-900 text-white font-bold rounded-2xl hover:bg-secondary transition-all active:scale-95 shadow-lg shadow-slate-200'
                  >
                    Apply Now
                  </button>
                  <div
                    className={`p-2 rounded-full transition-transform duration-300 ${expandedId === job._id ? "rotate-180 bg-blue-100 text-primary" : "bg-gray-100 text-gray-400"}`}
                  >
                    <ChevronDown size={24} />
                  </div>
                </div>
              </div>

              {expandedId === job._id && (
                <div className='px-6 pb-8 md:px-8 md:pb-10 animate-in fade-in slide-in-from-top-2 duration-300'>
                  <hr className='border-gray-200 mb-8' />
                  <div className='grid md:grid-cols-3 gap-10'>
                    <div className='md:col-span-2 space-y-8'>
                      <section>
                        <h4 className='text-lg font-bold text-slate-900 mb-3 flex items-center gap-2'>
                          <Briefcase size={20} className='text-primary' /> About
                          the Job
                        </h4>
                        <p className='text-gray-600 leading-relaxed text-base'>
                          {job.description}
                        </p>
                      </section>
                      {/* ... other sections (Qualifications/Responsibilities) ... */}
                    </div>
                    <div className='bg-white p-6 rounded-2xl border border-blue-100 shadow-sm self-start'>
                      <h4 className='font-bold text-slate-900 mb-4'>
                        Job Summary
                      </h4>
                      <p className='text-gray-600 text-sm'>
                        Location: {job.location}
                      </p>
                      <button
                        onClick={() => handleOpenModal(job)}
                        className='w-full mt-6 py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-blue-100 hover:bg-secondary transition-all'
                      >
                        Apply for this Role
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* MODAL COMPONENT */}
      <ApplyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        jobTitle={selectedJob?.title}
        jobRef={
          selectedJob ? `REF-${selectedJob._id.slice(-4).toUpperCase()}` : ""
        }
      />
    </section>
  );
};

export default JobVacancy;
