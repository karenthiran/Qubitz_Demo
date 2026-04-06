import {
  CheckCircle2,
  FileText,
  Globe,
  Link as LinkIcon,
  Loader2,
  Search,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const AddArticles = () => {
  const [loading, setLoading] = useState(false);
  const [isScraping, setIsScraping] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const [formData, setFormData] = useState({
    url: "",
    title: "",
    description: "",
    image: "",
    category: "Case Study",
    published: true,
  });

  const categories = [
    {
      id: "Case Study",
      icon: <CheckCircle2 size={18} />,
      color: "text-emerald-500",
    },
    { id: "Blog Post", icon: <FileText size={18} />, color: "text-blue-500" },
  ];

  const handleUrlChange = async (e) => {
    const url = e.target.value;
    setFormData({ ...formData, url });

    if (url.includes("linkedin.com/")) {
      setIsScraping(true);
      try {
        const res = await fetch(`${API_BASE_URL}/api/articles/scrape`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url }),
        });
        const data = await res.json();

        if (res.ok) {
          setFormData((prev) => ({
            ...prev,
            title: data.title || prev.title,
            description: data.description || prev.description,
            image: data.image || prev.image,
          }));
        }
      } catch (err) {
        console.error("Scraping failed.");
      } finally {
        setIsScraping(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/articles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to add article");

      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 3000);
      setFormData({
        url: "",
        title: "",
        description: "",
        image: "",
        category: "Case Study",
        published: true,
      });
    } catch (err) {
      alert(`❌ Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen'>
      {/* --- SUCCESS POPUP --- */}
      {showPopup && (
        <div className='fixed top-8 right-8 z-[100] animate-in slide-in-from-right-10 duration-500'>
          <div className='bg-slate-900 text-white px-6 py-4 rounded-[2rem] shadow-2xl flex items-center gap-4 border border-slate-700'>
            <div className='bg-emerald-500 p-1 rounded-full'>
              <CheckCircle2 size={20} className='text-white' />
            </div>
            <div>
              <p className='font-bold text-sm'>Article Live!</p>
              <p className='text-xs text-slate-400'>
                Content added to your portfolio.
              </p>
            </div>
            <button
              onClick={() => setShowPopup(false)}
              className='text-slate-500 hover:text-white transition-colors'
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      <div className='max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8'>
        {/* --- LEFT COLUMN: THE FORM --- */}
        <div className='lg:col-span-7 space-y-6'>
          <div className='flex items-center gap-3 mb-2'>
            <div className='bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-200 text-white'>
              <Sparkles size={24} />
            </div>
            <div>
              <h1 className='text-3xl font-black text-slate-900 tracking-tight'>
                Smart Article Linker
              </h1>
              <p className='text-slate-500 text-sm font-medium'>
                Auto-magically fetch details from LinkedIn
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className='bg-white p-6 md:p-10 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-8'
          >
            {/* URL Field */}
            <div className='space-y-3'>
              <label className='text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-2 flex items-center gap-2'>
                <LinkIcon size={14} className='text-indigo-500' /> Source URL
              </label>
              <div className='relative group'>
                <input
                  type='url'
                  placeholder='Paste LinkedIn link here...'
                  required
                  value={formData.url}
                  onChange={handleUrlChange}
                  className='w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all text-slate-700 font-medium placeholder:text-slate-400'
                />
                <Globe
                  className='absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors'
                  size={22}
                />
                {isScraping && (
                  <div className='absolute right-6 top-1/2 -translate-y-1/2'>
                    <Loader2
                      size={24}
                      className='text-indigo-500 animate-spin'
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Metadata Section */}
            <div className='grid grid-cols-1 gap-5'>
              <div className='space-y-2'>
                <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-2'>
                  Title
                </label>
                <input
                  type='text'
                  placeholder='Article Headline'
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className='w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-indigo-400 outline-none transition-all'
                />
              </div>

              <div className='space-y-2'>
                <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-2'>
                  Description
                </label>
                <textarea
                  placeholder='Tell the story in a few sentences...'
                  rows='3'
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className='w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-indigo-400 outline-none transition-all resize-none'
                />
              </div>

              <div className='space-y-2'>
                <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-2'>
                  Thumbnail URL
                </label>
                <input
                  type='url'
                  placeholder='https://image-link.com'
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  className='w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-indigo-400 outline-none transition-all'
                />
              </div>
            </div>

            {/* Category Selector */}
            <div className='space-y-4'>
              <label className='text-xs font-black text-slate-400 uppercase tracking-widest ml-2'>
                Content Type
              </label>
              <div className='grid grid-cols-2 gap-4'>
                {categories.map((cat) => (
                  <label key={cat.id} className='group cursor-pointer'>
                    <input
                      type='radio'
                      name='category'
                      value={cat.id}
                      checked={formData.category === cat.id}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className='hidden peer'
                    />
                    <div className='flex items-center gap-3 px-6 py-4 rounded-2xl border-2 border-slate-100 bg-white text-slate-500 peer-checked:border-indigo-600 peer-checked:bg-indigo-50 peer-checked:text-indigo-700 group-hover:border-slate-200 transition-all font-bold'>
                      <span className={cat.color}>{cat.icon}</span>
                      <span className='text-sm'>{cat.id}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button
              type='submit'
              disabled={loading || isScraping}
              className='w-full bg-slate-900 hover:bg-indigo-600 text-white py-6 rounded-[2rem] font-black transition-all shadow-xl hover:-translate-y-1 active:scale-[0.98] flex items-center justify-center gap-3 disabled:bg-slate-300 disabled:transform-none'
            >
              {loading ? (
                <Loader2 className='animate-spin' size={22} />
              ) : (
                <Send size={22} />
              )}
              <span>{loading ? "Archiving..." : "Post to Portfolio"}</span>
            </button>
          </form>
        </div>

        {/* --- RIGHT COLUMN: LIVE PREVIEW --- */}
        <div className='lg:col-span-5 flex flex-col pt-12 lg:pt-24'>
          <div className='sticky top-12'>
            <label className='text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 block text-center lg:text-left'>
              Live Preview
            </label>
            <div className='bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-2xl transition-all hover:shadow-indigo-100 group'>
              <div className='h-48 bg-slate-100 relative overflow-hidden'>
                {formData.image ? (
                  <img
                    src={formData.image}
                    alt='Blog Article Preview'
                    className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
                  />
                ) : (
                  <div className='w-full h-full flex flex-col items-center justify-center text-slate-300 gap-2'>
                    <Search size={48} strokeWidth={1} />
                    <span className='text-xs font-bold uppercase tracking-tighter'>
                      Awaiting Content
                    </span>
                  </div>
                )}
                <div className='absolute top-4 left-4'>
                  <span className='px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase text-indigo-600 shadow-sm border border-indigo-50'>
                    {formData.category}
                  </span>
                </div>
              </div>
              <div className='p-8 space-y-4'>
                <h3 className='text-xl font-bold text-slate-900 leading-tight'>
                  {formData.title || "The Article Title will appear here"}
                </h3>
                <p className='text-slate-500 text-sm leading-relaxed line-clamp-3'>
                  {formData.description ||
                    "Your description will be automatically fetched once you paste a valid LinkedIn URL..."}
                </p>
                <div className='pt-4 flex items-center justify-between'>
                  <div className='flex -space-x-2'>
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className='w-8 h-8 rounded-full border-2 border-white bg-slate-200'
                      />
                    ))}
                  </div>
                  <span className='text-xs font-bold text-indigo-500'>
                    Read on LinkedIn →
                  </span>
                </div>
              </div>
            </div>

            <div className='mt-8 p-6 bg-indigo-50 rounded-3xl border border-indigo-100'>
              <p className='text-xs text-indigo-700 font-medium leading-relaxed'>
                <strong>Pro Tip:</strong> When you paste a LinkedIn URL, check
                the correct article is fetched in the preview. If not, edit the
                URL to ensure it ends with the unique article ID (a string of
                letters and numbers) and also check the image is appearing in
                the preview, if not add the image URL manually.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddArticles;
