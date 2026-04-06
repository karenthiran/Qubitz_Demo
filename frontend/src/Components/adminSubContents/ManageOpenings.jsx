import {
  AlertCircle,
  AlignLeft,
  Award,
  Briefcase,
  CheckCircle2,
  Edit3,
  Globe,
  Loader2,
  MapPin,
  Save,
  Search,
  Target,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const ManageOpenings = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // POPUP & MODAL STATES
  const [deleteId, setDeleteId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [toast, setToast] = useState({ show: false, message: "" });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/jobs/all`);
      const data = await res.json();
      if (data.success) setJobs(data.jobs);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const triggerToast = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  /* -------------------------------------------------------------------------- */
  /* 1. DELETE LOGIC                                                            */
  /* -------------------------------------------------------------------------- */
  const handleDelete = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/jobs/${deleteId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setJobs(jobs.filter((job) => job._id !== deleteId));
        setShowConfirm(false);
        triggerToast("Job Opening Deleted Successfully!");
      }
    } catch (err) {
      alert("Error deleting job");
    } finally {
      setDeleteId(null);
    }
  };

  /* -------------------------------------------------------------------------- */
  /* 2. UPDATE LOGIC                                                            */
  /* -------------------------------------------------------------------------- */
  const handleUpdate = async (e) => {
    if (e) e.preventDefault(); // Check if e exists to prevent errors
    try {
      // FIX: Added /api to the URL to match your backend routes
      const res = await fetch(`${API_BASE_URL}/api/jobs/${editingJob._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingJob),
      });

      const data = await res.json();

      if (data.success) {
        setJobs(jobs.map((j) => (j._id === editingJob._id ? data.job : j)));
        setEditingJob(null);
        triggerToast("Job Opening Updated Successfully!");
      } else {
        // It's helpful to alert the specific error from the server
        alert(data.message || "Update failed");
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Connection error: Update failed");
    }
  };

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className='p-4 md:p-8 bg-slate-50 rounded-4xl relative font-inter'>
      <div className='max-w-6xl mx-auto'>
        {/* Header */}
        <div className='flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4'>
          <div>
            <h1 className='text-2xl font-bold text-slate-900'>
              Manage Job Openings
            </h1>
            <p className='text-slate-500 text-sm'>
              View, edit, or remove current job listings.
            </p>
          </div>
          <div className='relative'>
            <Search
              className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
              size={18}
            />
            <input
              type='text'
              placeholder='Search jobs...'
              className='pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all w-full md:w-64'
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className='bg-white rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden'>
          {loading ? (
            <div className='flex justify-center py-20'>
              <Loader2 className='animate-spin text-blue-600' size={32} />
            </div>
          ) : (
            <div className='overflow-x-auto'>
              <table className='w-full text-left border-collapse'>
                <thead>
                  <tr className='bg-slate-900 text-white'>
                    <th className='px-6 py-5 font-semibold text-sm'>
                      Position
                    </th>
                    <th className='px-6 py-5 font-semibold text-sm'>Mode</th>
                    <th className='px-6 py-5 font-semibold text-sm text-right'>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-slate-100'>
                  {filteredJobs.map((job) => (
                    <tr
                      key={job._id}
                      className='group hover:bg-blue-50/30 transition-colors'
                    >
                      <td className='px-6 py-5'>
                        <div className='font-bold text-slate-800 text-sm'>
                          {job.title}
                        </div>
                        <div className='flex items-center gap-1 text-xs text-slate-400 mt-1'>
                          <MapPin size={12} /> {job.location}
                        </div>
                      </td>
                      <td className='px-6 py-5'>
                        <div className='flex flex-col gap-1'>
                          <span
                            className={`w-fit px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${job.workingType === "Remote" ? "bg-[#fad9cc] text-secondary" : "bg-blue-100 text-primary"}`}
                          >
                            {job.workingType}
                          </span>
                        </div>
                      </td>
                      <td className='px-6 py-5'>
                        <div className='flex justify-end gap-2'>
                          <button
                            onClick={() => setEditingJob(job)}
                            className='p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all'
                          >
                            <Edit3 size={18} />
                          </button>
                          <button
                            onClick={() => {
                              setDeleteId(job._id);
                              setShowConfirm(true);
                            }}
                            className='p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all'
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* --- 1. EDIT MODAL --- */}
      {editingJob && (
        <div className='fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center z-[110] p-4 animate-in fade-in duration-300'>
          <div className='bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95 duration-200'>
            {/* Modal Header */}
            <div className='px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50'>
              <div>
                <h2 className='text-2xl font-black text-slate-900 flex items-center gap-2'>
                  <Briefcase className='text-blue-600' size={24} />
                  Edit Vacancy
                </h2>
                <p className='text-slate-500 text-sm font-medium'>
                  Update the job details and requirements
                </p>
              </div>
              <button
                onClick={() => setEditingJob(null)}
                className='p-3 hover:bg-rose-50 hover:text-rose-500 text-slate-400 rounded-2xl transition-all'
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Body - Scrollable */}
            <div className='overflow-y-auto p-8'>
              <form
                onSubmit={handleUpdate}
                className='grid grid-cols-1 md:grid-cols-2 gap-6'
              >
                {/* Job Title */}
                <div className='md:col-span-1 space-y-2'>
                  <label className='text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-2 ml-1'>
                    <Briefcase size={14} className='text-blue-500' /> Job Title
                  </label>
                  <input
                    type='text'
                    required
                    placeholder='e.g. Senior Frontend Developer'
                    className='w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all'
                    value={editingJob.title}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, title: e.target.value })
                    }
                  />
                </div>

                {/* Location */}
                <div className='md:col-span-1 space-y-2'>
                  <label className='text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-2 ml-1'>
                    <MapPin size={14} className='text-rose-500' /> Location
                  </label>
                  <input
                    type='text'
                    required
                    placeholder='City, Country'
                    className='w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all'
                    value={editingJob.location}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, location: e.target.value })
                    }
                  />
                </div>

                {/* Working Type */}
                <div className='md:col-span-2 space-y-2'>
                  <label className='text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-2 ml-1'>
                    <Globe size={14} className='text-emerald-500' /> Working
                    Arrangement
                  </label>
                  <select
                    className='w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all appearance-none cursor-pointer'
                    value={editingJob.workingType}
                    onChange={(e) =>
                      setEditingJob({
                        ...editingJob,
                        workingType: e.target.value,
                      })
                    }
                  >
                    <option value='Remote'>Remote</option>
                    <option value='On-Site'>On-Site</option>
                    <option value='Hybrid'>Hybrid</option>
                  </select>
                </div>

                {/* Description */}
                <div className='md:col-span-2 space-y-2'>
                  <label className='text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-2 ml-1'>
                    <AlignLeft size={14} className='text-indigo-500' /> Job
                    Description
                  </label>
                  <textarea
                    rows='3'
                    required
                    className='w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none'
                    value={editingJob.description}
                    onChange={(e) =>
                      setEditingJob({
                        ...editingJob,
                        description: e.target.value,
                      })
                    }
                  />
                </div>

                {/* Qualifications */}
                <div className='md:col-span-2 space-y-2'>
                  <label className='text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-2 ml-1'>
                    <Award size={14} className='text-purple-500' /> Core
                    Qualifications
                  </label>
                  <textarea
                    rows='3'
                    required
                    className='w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none'
                    value={editingJob.qualifications}
                    onChange={(e) =>
                      setEditingJob({
                        ...editingJob,
                        qualifications: e.target.value,
                      })
                    }
                  />
                </div>

                {/* Responsibilities */}
                <div className='md:col-span-2 space-y-2'>
                  <label className='text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-2 ml-1'>
                    <Target size={14} className='text-orange-500' /> Key
                    Responsibilities
                  </label>
                  <textarea
                    rows='3'
                    required
                    className='w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none'
                    value={editingJob.responsibilities}
                    onChange={(e) =>
                      setEditingJob({
                        ...editingJob,
                        responsibilities: e.target.value,
                      })
                    }
                  />
                </div>
              </form>
            </div>

            {/* Modal Footer */}
            <div className='p-8 border-t border-slate-100 bg-slate-50/50 flex gap-4'>
              <button
                type='button'
                onClick={() => setEditingJob(null)}
                className='flex-1 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-100 transition-all'
              >
                Discard Changes
              </button>
              <button
                onClick={handleUpdate} // Use onClick if not using form submit, or keep type="submit" inside form
                type='submit'
                className='flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl hover:bg-blue-600 transition-all flex items-center justify-center gap-2'
              >
                <Save size={20} />
                Save Vacancy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- 2. DELETE CONFIRMATION MODAL --- */}
      {showConfirm && (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[120] p-4'>
          <div className='bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl text-center'>
            <div className='w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4'>
              <AlertCircle size={32} />
            </div>
            <h2 className='text-xl font-bold text-slate-900 mb-2'>
              Are you sure?
            </h2>
            <p className='text-slate-500 mb-6 text-sm'>
              This will permanently remove the vacancy from your careers page.
            </p>
            <div className='flex gap-3'>
              <button
                onClick={() => setShowConfirm(false)}
                className='flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all'
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className='flex-1 px-4 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 shadow-lg shadow-red-200 transition-all'
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- 3. FLOATING SUCCESS TOAST --- */}
      {toast.show && (
        <div className='fixed bottom-10 left-1/2 -translate-x-1/2 z-[150] animate-in slide-in-from-bottom-10'>
          <div className='bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700'>
            <CheckCircle2 className='text-green-400' size={20} />
            <span className='font-bold text-sm tracking-wide'>
              {toast.message}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageOpenings;
