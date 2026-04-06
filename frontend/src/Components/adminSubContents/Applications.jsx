import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  FileText,
  Loader2,
  Search,
  Tag,
  Trash2, // Added Search icon
  X, // Added X icon for clearing
} from "lucide-react";
import { useEffect, useMemo, useState } from "react"; // Added useMemo for performance

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);

  // 1. New Search State
  const [searchQuery, setSearchQuery] = useState("");

  const fetchApplications = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/candidates/all`);
      const data = await response.json();
      if (data.success) setApplications(data.candidates);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // 2. Filter Logic (Searches by Role or Category)
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const searchLower = searchQuery.toLowerCase();
      return (
        app.role.toLowerCase().includes(searchLower) ||
        app.category.toLowerCase().includes(searchLower)
      );
    });
  }, [applications, searchQuery]);

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/candidates/${deleteId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setApplications((prev) => prev.filter((app) => app._id !== deleteId));
        setShowConfirm(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      }
    } catch (error) {
      alert("Server error during deletion.");
    } finally {
      setDeleteId(null);
    }
  };

  const viewPdf = (path) => {
  const inlineUrl = path.replace('/upload/', '/upload/fl_attachment:false/');
  setPdfUrl(inlineUrl);
};

  return (
    <div className='  rounded-4xl mb-8 relative'>
      <div className='max-w-6xl mx-auto'>
        <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8'>
          <div>
            <h1 className='text-2xl font-bold text-slate-900'>
              Incoming Applications
            </h1>
            <p className='text-slate-500 text-sm'>
              Cloud-hosted Talent Pool Management
            </p>
          </div>

          {/* 3. Search Bar UI */}
          <div className='relative w-full md:w-72'>
            <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
              <Search size={18} className='text-slate-400' />
            </div>
            <input
              type='text'
              placeholder='Search by role or category...'
              className='block w-full pl-10 pr-10 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className='absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600'
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        <div className='bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden'>
          {loading ? (
            <div className='flex flex-col justify-center items-center py-24 gap-4'>
              <Loader2 className='animate-spin text-secondary' size={40} />
            </div>
          ) : (
            <div className='overflow-x-auto'>
              <table className='w-full text-left border-collapse'>
                <thead>
                  <tr className='bg-slate-900 text-white uppercase text-sm'>
                    <th className='px-6 py-5 font-semibold'>Applied Role</th>
                    <th className='px-6 py-5 font-semibold hidden md:table-cell'>
                      Category
                    </th>
                    <th className='px-6 py-5 font-semibold hidden lg:table-cell'>
                      Date
                    </th>
                    <th className='px-6 py-5 font-semibold text-right'>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-slate-100'>
                  {/* 4. Use filteredApplications instead of applications */}
                  {filteredApplications.length > 0 ? (
                    filteredApplications.map((app) => (
                      <tr
                        key={app._id}
                        className='hover:bg-blue-50/30 transition-colors'
                      >
                        <td className='px-6 py-5'>
                          <div className='flex items-center gap-2 text-slate-600 font-semibold capitalize'>
                            <Briefcase size={16} className='text-secondary' />
                            {app.role.replace(/-/g, " ")}
                          </div>
                        </td>
                        <td className='px-6 py-5 hidden md:table-cell text-slate-500 capitalize'>
                          <Tag size={14} className='inline mr-2' />
                          {app.category}
                        </td>
                        <td className='px-6 py-5 hidden lg:table-cell text-slate-400 text-sm'>
                          {new Date(app.appliedAt).toLocaleDateString()}
                        </td>
                        <td className='px-6 py-5 text-right flex justify-end gap-3'>
                          <button
                            onClick={() => viewPdf(app.resumePath)}
                            className='flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-primary hover:text-white transition-all'
                          >
                            <FileText size={14} /> View CV
                          </button>
                          <button
                            onClick={() => {
                              setDeleteId(app._id);
                              setShowConfirm(true);
                            }}
                            className='p-2 text-slate-300 hover:text-red-600 rounded-lg'
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan='4'
                        className='px-6 py-12 text-center text-slate-400 italic'
                      >
                        No applications found matching "{searchQuery}"
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      
      {/* --- CONFIRMATION POPUP --- */}
      {showConfirm && (
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4'>
          <div className='bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center'>
            <div className='w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4'>
              <AlertCircle size={32} />
            </div>

            <h2 className='text-xl font-bold text-gray-900 mb-2'>
              Are you sure?
            </h2>

            <p className='text-gray-500 mb-6 text-sm'>
              This action cannot be undone. The resume file will be permanently
              deleted from the server.
            </p>

            <div className='flex gap-3'>
              <button
                onClick={() => setShowConfirm(false)}
                className='flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-all'
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className='flex-1 px-4 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 shadow-lg shadow-red-200 transition-all'
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- SUCCESS POPUP --- */}

      {showSuccess && (
        <div className='fixed bottom-10 left-1/2 -translate-x-1/2 z-[110] animate-bounce'>
          <div className='bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700'>
            <CheckCircle2 className='text-green-400' size={20} />

            <span className='font-bold text-sm tracking-wide'>
              Application Deleted Successfully
            </span>
          </div>
        </div>
      )}
      {/* --- PDF VIEWER MODAL --- */}
{pdfUrl && (
  <div className='fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100] p-4'>
    <div className='bg-white rounded-3xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden'>
      
      {/* Header */}
      <div className='flex items-center justify-between px-6 py-4 border-b border-slate-100'>
        <div className='flex items-center gap-2 text-slate-700 font-bold'>
          <FileText size={18} className='text-secondary' />
          Resume Preview
        </div>
        <div className='flex items-center gap-3'>
          
          <a  href={pdfUrl}
            download
            className='flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-200 transition-all'
          >
            Download
          </a>
          <button
            onClick={() => setPdfUrl(null)}
            className='p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all'
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* PDF Embed */}
      <iframe
        src={`${pdfUrl}#toolbar=0`}
        className='flex-1 w-full'
        title='Resume Preview'
      />
    </div>
  </div>
)}
    </div>
  );
};

export default Applications;
