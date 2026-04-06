import {
  AlignLeft,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  Globe,
  Loader2,
  MapPin,
  PlusCircle,
  UserCheck,
} from "lucide-react";
import { useState } from "react";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const AddOpenings = () => {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    description: "",
    qualifications: "",
    responsibilities: "",
    workingType: "Remote",
  });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/jobs/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setShowSuccess(true);
        setFormData({
          title: "",
          location: "",
          description: "",
          qualifications: "",
          responsibilities: "",
          workingType: "Remote",
        });
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className='mb-8 rounded-4xl relative'>
        <div className='max-w-4xl mx-auto bg-white rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden'>
          {/* Header Section */}
          <div className='bg-slate-900 p-8 md:p-10 text-white'>
            <div className='flex items-center gap-3 mb-2'>
              <div className='p-2 bg-blue-500 rounded-lg'>
                <Briefcase size={24} />
              </div>
              <h2 className='text-2xl md:text-3xl font-bold'>
                Create Job Opening
              </h2>
            </div>
            <p className='text-slate-400 text-sm'>
              Post a new position to attract top talent.
            </p>
          </div>

          <form className='p-8 md:p-12 space-y-8' onSubmit={handleSubmit}>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div className='space-y-2'>
                <label className='text-sm font-bold text-slate-700'>
                  Job Title
                </label>
                <input
                  type='text'
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder='e.g. Senior Full Stack Developer'
                  className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 outline-none'
                />
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-bold text-slate-700 flex items-center gap-2'>
                  <MapPin size={16} className='text-rose-500' /> Location
                </label>
                <input
                  type='text'
                  required
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  placeholder='e.g. Remote / Trincomalee, LK'
                  className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 outline-none'
                />
              </div>
            </div>

            <div className='space-y-2'>
              <label className='text-sm font-bold text-slate-700 flex items-center gap-2'>
                <AlignLeft size={16} className='text-blue-500' /> Job
                Description
              </label>
              <textarea
                rows='4'
                required
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder='Describe the role...'
                className='w-full bg-slate-50 border border-slate-200 rounded-3xl py-4 px-5 outline-none resize-none'
              />
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
              <div className='space-y-2'>
                <label className='text-sm font-bold text-slate-700 flex items-center gap-2'>
                  <UserCheck size={16} className='text-emerald-500' />{" "}
                  Qualifications
                </label>
                <textarea
                  rows='5'
                  required
                  value={formData.qualifications}
                  onChange={(e) =>
                    setFormData({ ...formData, qualifications: e.target.value })
                  }
                  className='w-full bg-slate-50 border border-slate-200 rounded-3xl py-4 px-5 outline-none resize-none'
                />
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-bold text-slate-700 flex items-center gap-2'>
                  <ClipboardList size={16} className='text-purple-500' />{" "}
                  Responsibilities
                </label>
                <textarea
                  rows='5'
                  required
                  value={formData.responsibilities}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      responsibilities: e.target.value,
                    })
                  }
                  className='w-full bg-slate-50 border border-slate-200 rounded-3xl py-4 px-5 outline-none resize-none'
                />
              </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-end'>
              <div className='space-y-3'>
                <label className='text-sm font-bold text-slate-700'>
                  Working Mode
                </label>
                <div className='flex gap-4'>
                  {["Remote", "On-Site"].map((type) => (
                    <label key={type} className='flex-1 cursor-pointer'>
                      <input
                        type='radio'
                        name='workingType'
                        value={type}
                        checked={formData.workingType === type}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            workingType: e.target.value,
                          })
                        }
                        className='sr-only peer'
                      />
                      <div className='flex items-center justify-center gap-2 p-4 rounded-2xl border-2 border-slate-100 bg-slate-50 peer-checked:border-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 transition-all font-bold text-sm'>
                        {type === "Remote" ? (
                          <Globe size={18} />
                        ) : (
                          <Building2 size={18} />
                        )}{" "}
                        {type}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <button
              disabled={loading}
              className='w-full bg-blue-600 text-white py-5 rounded-3xl font-black text-lg shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:bg-slate-400'
            >
              {loading ? (
                <Loader2 className='animate-spin' />
              ) : (
                <PlusCircle size={22} />
              )}
              Post Job Opening
            </button>
          </form>
        </div>

        {/* --- SUCCESS POPUP --- */}
        {showSuccess && (
          <div className='fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4'>
            <div className='bg-white rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl text-center animate-in zoom-in-95 duration-300'>
              <div className='w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6'>
                <CheckCircle2 size={40} />
              </div>
              <h2 className='text-2xl font-bold text-slate-900 mb-2'>
                Job Posted!
              </h2>
              <p className='text-slate-500 mb-8 text-sm'>
                The new opening has been successfully saved to the database.
              </p>
              <button
                onClick={() => setShowSuccess(false)}
                className='w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all'
              >
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddOpenings;
