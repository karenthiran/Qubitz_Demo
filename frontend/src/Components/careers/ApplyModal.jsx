import { CheckCircle2, Upload, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom"; // Essential for full-page overlay

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const ApplyModal = ({ isOpen, onClose, jobTitle, jobRef }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    cv: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // --- SCROLL LOCK & ESC KEY LOGIC ---
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden"; // Prevent background scroll
      window.addEventListener("keydown", handleEsc);
    }

    return () => {
      document.body.style.overflow = "unset"; // Restore scroll
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const data = new FormData();
      data.append("fullName", formData.fullName);
      data.append("email", formData.email);
      data.append("cv", formData.cv); // The file object
      data.append("jobTitle", jobTitle);
      data.append("jobRef", jobRef);

      const res = await fetch(`${API_BASE_URL}/api/applications/apply`, {
        method: "POST",
        body: data, // Note: Do NOT set Content-Type header when sending FormData
      });

      const result = await res.json();

      if (result.success) {
        setIsSuccess(true);
        setTimeout(() => {
          setIsSuccess(false);
          onClose();
        }, 3000);
      } else {
        alert(result.message || "Submission failed");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Error connecting to server");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- RENDER PORTAL ---
  return createPortal(
    <div className='fixed inset-0 z-[10000] flex items-center justify-center p-4'>
      {/* Background Overlay: fixed inset-0 covers the whole screen */}
      <div
        className='absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300'
        onClick={onClose}
      />

      {/* Modal Content: fixed position center */}
      <div className='relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-8 md:p-10 overflow-hidden animate-in zoom-in duration-300'>
        {isSuccess ? (
          <div className='py-12 text-center animate-in fade-in slide-in-from-bottom-4'>
            <CheckCircle2 size={80} className='mx-auto text-green-500 mb-6' />
            <h3 className='text-3xl font-black text-slate-900'>Success!</h3>
            <p className='text-gray-500 mt-2'>
              Your application has been sent.
            </p>
          </div>
        ) : (
          <>
            <button
              onClick={onClose}
              className='absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors z-10'
            >
              <X size={20} className='text-gray-400' />
            </button>

            <div className='mb-8 text-left'>
              <h3 className='text-3xl font-black text-slate-900 leading-tight'>
                Apply <span className='text-primary'>Now</span>
              </h3>
              <p className='text-slate-500 font-bold mt-1 text-lg'>
                {jobTitle}
              </p>
              <p className='text-[10px] font-mono text-gray-400 mt-2 uppercase tracking-widest bg-slate-50 inline-block px-2 py-1 rounded-md'>
                {jobRef}
              </p>
            </div>

            <form onSubmit={handleSubmit} className='space-y-5'>
              <div className='text-left'>
                <label className='block text-xs font-black uppercase tracking-wider text-slate-400 mb-2'>
                  Full Name
                </label>
                <input
                  required
                  type='text'
                  className='w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all'
                  placeholder='Enter your name'
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                />
              </div>

              <div className='text-left'>
                <label className='block text-xs font-black uppercase tracking-wider text-slate-400 mb-2'>
                  Email Address
                </label>
                <input
                  required
                  type='email'
                  className='w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all'
                  placeholder='email@example.com'
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div className='text-left'>
                <label className='block text-xs font-black uppercase tracking-wider text-slate-400 mb-2'>
                  Upload CV (PDF)
                </label>
                <div className='relative border-2 border-dashed border-gray-200 rounded-2xl p-6 hover:bg-slate-50 hover:border-blue-300 transition-all text-center cursor-pointer'>
                  <input
                    required
                    type='file'
                    accept='.pdf'
                    className='absolute inset-0 opacity-0 cursor-pointer'
                    onChange={(e) =>
                      setFormData({ ...formData, cv: e.target.files[0] })
                    }
                  />
                  <Upload size={24} className='mx-auto text-primary mb-2' />
                  <p className='text-sm text-gray-500 font-medium'>
                    {formData.cv ? (
                      <span className='text-primary'>{formData.cv.name}</span>
                    ) : (
                      "Click to upload PDF"
                    )}
                  </p>
                </div>
              </div>

              <button
                disabled={isSubmitting}
                type='submit'
                className='w-full py-5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-primary transition-all active:scale-95 shadow-xl disabled:opacity-50'
              >
                {isSubmitting ? "Processing..." : "Submit Application"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body, // This pushes the modal to the very end of the HTML body
  );
};

export default ApplyModal;
