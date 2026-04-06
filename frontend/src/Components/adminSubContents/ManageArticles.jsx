import { CheckCircle2, ExternalLink, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const ManageArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [articleToDelete, setArticleToDelete] = useState(null);

  const fetchArticles = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/articles`);
      const data = await res.json();
      setArticles(data);
    } catch (err) {
      console.error("Error fetching articles:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const openDeleteModal = (article) => {
    setArticleToDelete(article);
    setShowConfirm(true);
  };

  const confirmDelete = async (e) => {
    // Prevent any background clicks
    if (e) e.preventDefault();
    if (!articleToDelete) return;

    try {
      const res = await fetch(
        `${API_BASE_URL}/api/articles/${articleToDelete._id}`,
        { method: "DELETE" },
      );

      if (res.ok) {
        // Remove from UI
        setArticles(articles.filter((a) => a._id !== articleToDelete._id));

        // Close Modal
        setShowConfirm(false);
        setArticleToDelete(null);

        // Show Success Toast
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        const errorData = await res.json();
        alert(`Error: ${errorData.message}`);
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Could not connect to server to delete article.");
    }
  };

  return (
    <div className='mx-auto px-4  relative bg-gray-50/50 rounded-4xl'>
      {/* --- SUCCESS POPUP --- */}
      {showSuccess && (
        <div className='fixed top-5 right-5 z-[1000] animate-in fade-in slide-in-from-top-4 duration-300'>
          <div className='bg-zinc-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-zinc-700'>
            <CheckCircle2 size={20} className='text-green-400' />
            <p className='font-bold text-sm'>Article deleted successfully</p>
          </div>
        </div>
      )}

      {/* --- CONFIRMATION MODAL --- */}
      {showConfirm && (
        <div className='fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm'>
          {/* Modal Card */}
          <div
            className='bg-white rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200'
            onClick={(e) => e.stopPropagation()} // Prevents clicking inside modal from closing it
          >
            <div className='text-center'>
              <div className='bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6'>
                <Trash2 className='text-red-500' size={36} />
              </div>
              <h3 className='text-2xl font-black text-gray-900 mb-2'>
                Are you sure?
              </h3>
              <p className='text-gray-500 text-sm mb-8 leading-relaxed'>
                You are about to delete{" "}
                <span className='font-bold text-gray-800'>
                  "{articleToDelete?.title}"
                </span>
                . This cannot be undone.
              </p>

              <div className='flex gap-3'>
                <button
                  onClick={() => setShowConfirm(false)}
                  className='flex-1 px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-2xl font-bold transition-all'
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className='flex-1 px-6 py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-red-200'
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- HEADER --- */}
      <div className='mb-10'>
        <h1 className='text-4xl font-black text-gray-900 tracking-tight'>
          Manage Content
        </h1>
        <p className='text-gray-500 font-medium'>
          Review or remove articles from your portfolio
        </p>
      </div>

      {/* --- TABLE CONTENT --- */}
      {loading ? (
        <div className='flex justify-center py-20'>
          <div className='h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600' />
        </div>
      ) : articles.length === 0 ? (
        <div className='text-center py-24 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200'>
          <p className='text-gray-400 font-bold text-xl'>No articles found.</p>
        </div>
      ) : (
        <div className='bg-white rounded-[2.5rem] shadow-xl shadow-gray-100/50 border border-gray-100 overflow-hidden'>
          <div className='overflow-x-auto'>
            <table className='w-full text-left border-collapse '>
              <thead className='bg-black text-white text-[11px] uppercase tracking-[0.2em] font-black '>
                <tr>
                  <th className='px-10 py-6'>Content Details</th>
                  <th className='px-10 py-6'>Category</th>
                  <th className='px-10 py-6 text-right'>Action</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-50'>
                {articles.map((article) => (
                  <tr
                    key={article._id}
                    className='group hover:bg-gray-50/50 transition-colors'
                  >
                    <td className='px-10 py-8'>
                      <div className='flex items-center gap-6'>
                        <div className='relative shrink-0'>
                          <img
                            src={article.image}
                            alt='artical.title'
                            className='w-16 h-16 rounded-2xl object-cover bg-gray-100 border border-gray-200 shadow-sm'
                          />
                        </div>
                        <div>
                          <p className='font-bold text-gray-900 text-base mb-1 line-clamp-1'>
                            {article.title}
                          </p>
                          <a
                            href={article.url}
                            target='_blank'
                            rel='noreferrer'
                            className='text-xs text-blue-600 font-bold hover:underline inline-flex items-center gap-1.5'
                          >
                            Open Original <ExternalLink size={14} />
                          </a>
                        </div>
                      </div>
                    </td>
                    <td className='px-10 py-8'>
                      <span
                        className={`text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest border ${
                          article.category === "Case Study"
                            ? "bg-purple-50 text-secondary border-purple-100"
                            : "bg-blue-50 text-primary border-blue-100"
                        }`}
                      >
                        {article.category}
                      </span>
                    </td>
                    <td className='px-10 py-8 text-right'>
                      <button
                        onClick={() => openDeleteModal(article)}
                        className='p-3 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all'
                      >
                        <Trash2 size={22} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageArticles;
