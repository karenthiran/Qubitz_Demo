import {
  Briefcase,
  CheckCircle2,
  Layers,
  Upload,
  UserPlus,
} from "lucide-react";
import { useState } from "react";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const JoinOurPool = () => {
  const [role, setRole] = useState("software-engineer");
  const [category, setCategory] = useState("intern");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please upload a CV");

    setLoading(true);
    const formData = new FormData();
    formData.append("role", role);
    formData.append("category", category);
    formData.append("resume", file); // Key must match backend upload.single('resume')

    try {
      const res = await fetch(`${API_BASE_URL}/api/candidates/join-pool`, {
        method: "POST",
        body: formData,
        // Note: Do NOT set Content-Type header; fetch sets it automatically for FormData
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setShowSuccess(true);
        setFile(null);
        setRole("software-engineer");
        setCategory("intern");
      } else {
        alert(`Submission Failed: ${data.message || "Unknown error"}`);
      }
    } catch (err) {
      console.error("Submission Error:", err);
      alert(
        "Could not connect to the server. Please check your internet or backend status.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className='relative bg-white rounded-3xl md:rounded-[2rem] shadow-2xl my-12 overflow-hidden border border-gray-100'>
      <div className='flex flex-col md:flex-row'>
        {/* Branding Sidebar */}
        <div className='bg-[#1A1C4A] p-8 md:p-12 text-white md:w-1/3 flex flex-col justify-center'>
          <div className='bg-indigo-400/30 w-12 h-12 rounded-lg flex items-center justify-center mb-6'>
            <UserPlus size={24} />
          </div>
          <h3 className='text-3xl font-bold mb-4'>Join Our Talented Pool</h3>
          <p className='text-indigo-100 leading-relaxed'>
            Didn't find the perfect opening? Drop your CV here and be the first
            to know about new roles.
          </p>
        </div>

        {/* Application Form */}
        <form
          onSubmit={handleSubmit}
          className='p-8 md:p-12 md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6'
        >
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-semibold text-gray-700 flex items-center gap-2'>
              <Briefcase size={16} /> Job Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className='w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500'
            >
              <option value='software-engineer'>Software Engineer</option>
              <option value='ai-engineer'>AI Engineer</option>
              <option value='digital-marketing'>Digital Marketing</option>
            </select>
          </div>

          <div className='flex flex-col gap-2'>
            <label className='text-sm font-semibold text-gray-700 flex items-center gap-2'>
              <Layers size={16} /> Job Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className='w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500'
            >
              <option value='intern'>Intern</option>
              <option value='junior'>Junior</option>
              <option value='senior'>Senior</option>
            </select>
          </div>

          <div className='md:col-span-2 flex flex-col gap-2'>
            <label className='text-sm font-semibold text-gray-700'>
              Upload CV (PDF Only)
            </label>
            <div className='relative border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center gap-3 hover:bg-indigo-50 hover:border-indigo-300 transition-all cursor-pointer'>
              <input
                type='file'
                accept='.pdf'
                onChange={(e) => setFile(e.target.files[0])}
                className='absolute inset-0 opacity-0 cursor-pointer z-10'
              />
              <Upload size={20} className='text-gray-400' />
              <p className='text-sm font-medium text-gray-600'>
                {file ? file.name : "Click to upload or drag and drop"}
              </p>
            </div>
          </div>

          <div className='md:col-span-2 pt-4 flex justify-center'>
            <button
              type='submit'
              disabled={loading}
              className='px-12 py-4 bg-[#1A1C4A] text-white font-bold rounded-xl active:scale-95 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed'
            >
              {loading ? "Uploading to Cloud..." : "Submit Application"}
            </button>
          </div>
        </form>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className='fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4'>
          <div className='bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center animate-in zoom-in-95 duration-300'>
            <div className='w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6'>
              <CheckCircle2 size={40} />
            </div>
            <h2 className='text-2xl font-bold text-gray-900 mb-2'>Success!</h2>
            <p className='text-gray-600 mb-8'>
              Your resume is now in our cloud-based talent pool.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className='w-full py-4 bg-[#1A1C4A] text-white rounded-xl font-bold hover:bg-[#252861] transition-colors'
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default JoinOurPool;
