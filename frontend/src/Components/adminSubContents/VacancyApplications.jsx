import {
    AlertCircle,
    Briefcase,
    Calendar,
    FileText,
    Loader2,
    Mail,
    Search,
    Trash2,
    X,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const VacancyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // State for the custom popup modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appToDelete, setAppToDelete] = useState(null);

  // 1. Fetch Applications
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/applications/all`);
        const data = await res.json();
        if (data.success) {
          setApplications(data.applications);
        }
      } catch (err) {
        toast.error("Failed to load applications");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  // 2. Delete Logic
  const handleDelete = async () => {
    if (!appToDelete) return;

    const loadingToast = toast.loading("Deleting application...");
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/applications/${appToDelete.id}`,
        {
          method: "DELETE",
        },
      );
      const data = await res.json();

      if (data.success) {
        toast.success("Successfully deleted", { id: loadingToast });
        setApplications((prev) =>
          prev.filter((app) => app._id !== appToDelete.id),
        );
        closeModal();
      } else {
        toast.error("Delete failed", { id: loadingToast });
      }
    } catch (err) {
      toast.error("Network error", { id: loadingToast });
    }
  };

  // Modal Controls
  const openModal = (id, name) => {
    setAppToDelete({ id, name });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setAppToDelete(null);
  };

  const filteredApps = applications.filter(
    (app) =>
      app.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className=' max-w-7xl mx-auto relative'>
      {/* HEADER SECTION */}
      <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8'>
        <div>
          <h2 className='text-3xl font-black text-slate-900'>
            Job <span className='text-primary'>Applications</span>
          </h2>
          <p className='text-slate-500'>Total: {filteredApps.length}</p>
        </div>

        <div className='relative'>
          <Search
            className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
            size={20}
          />
          <input
            type='text'
            placeholder='Search candidates...'
            className='pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl w-full md:w-80 outline-none focus:ring-2 focus:ring-blue-500'
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* LIST SECTION */}
      {loading ? (
        <div className='flex flex-col items-center justify-center py-20'>
          <Loader2 className='animate-spin text-secondary mb-2' size={40} />
          <p className='text-slate-500'>Loading applications...</p>
        </div>
      ) : filteredApps.length === 0 ? (
        <div className='text-center py-20 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200'>
          <AlertCircle className='mx-auto text-slate-300 mb-3' size={48} />
          <p className='text-slate-500'>No applications found.</p>
        </div>
      ) : (
        <div className='grid gap-4'>
          {filteredApps.map((app) => (
            <div
              key={app._id}
              className='bg-white border border-slate-100 p-6 rounded-[2rem] shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 hover:shadow-md transition-all'
            >
              <div className='flex-1 space-y-3'>
                <div className='flex items-center gap-3'>
                  <h3 className='text-xl font-bold text-slate-900'>
                    {app.fullName}
                  </h3>
                  <span className='bg-blue-50 text-primary text-[10px] font-black px-2 py-1 rounded-md uppercase'>
                    {app.jobRef || "REF-01"}
                  </span>
                </div>
                <div className='flex flex-wrap gap-4 text-sm text-slate-500'>
                  <div className='flex items-center gap-1.5 font-bold text-slate-700'>
                    <Briefcase size={16} className='text-blue-500' />{" "}
                    {app.jobTitle}
                  </div>
                  <div className='flex items-center gap-1.5'>
                    <Mail size={16} /> {app.email}
                  </div>
                  <div className='flex items-center gap-1.5 font-mono text-xs'>
                    <Calendar size={16} />{" "}
                    {new Date(app.appliedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className='flex items-center gap-3 w-full lg:w-auto'>
                <a
                  href={app.cvUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex-1 lg:flex-none flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3.5 rounded-2xl font-bold hover:bg-primary transition-all'
                >
                  <FileText size={18} /> View CV
                </a>
                <button
                  onClick={() => openModal(app._id, app.fullName)}
                  className='p-3.5 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm'
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CUSTOM POPUP MODAL */}
      {isModalOpen && (
        <div className='fixed inset-0 z-[999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200'>
          <div className='bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl scale-in-center animate-in zoom-in-95 duration-200'>
            <div className='flex justify-between items-start mb-6'>
              <div className='bg-red-100 p-3 rounded-2xl text-red-600'>
                <Trash2 size={24} />
              </div>
              <button
                onClick={closeModal}
                className='p-2 hover:bg-slate-100 rounded-full transition-colors'
              >
                <X size={20} className='text-slate-400' />
              </button>
            </div>

            <h3 className='text-2xl font-black text-slate-900 mb-2'>
              Are you sure?
            </h3>
            <p className='text-slate-500 mb-8'>
              You are about to delete the application from{" "}
              <span className='text-slate-900 font-bold'>
                {appToDelete?.name}
              </span>
              . This action cannot be undone.
            </p>

            <div className='flex gap-3'>
              <button
                onClick={closeModal}
                className='flex-1 py-4 px-6 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all'
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className='flex-1 py-4 px-6 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200'
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VacancyApplications;
