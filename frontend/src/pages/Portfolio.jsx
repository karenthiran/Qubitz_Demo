import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const TABS = [
  { label: "All", value: "all" },
  { label: "Blogs", value: "Blog Post" },
  { label: "Case Studies", value: "Case Study" },
];

const Portfolio = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/articles`)
      .then((res) => res.json())
      .then((data) => {
        setPosts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredPosts = useMemo(() => {
    return activeFilter === "all"
      ? posts
      : posts.filter((p) => p.category === activeFilter);
  }, [posts, activeFilter]);

  return (
    <div className='max-w-7xl mx-auto px-4 py-12'>
      <Helmet>
        <title>Portfolio | Web, UI\UX & Software Projects - Qubitz Solutions </title>

        <meta
          name='description'
          content='Explore Qubitz Solutions porotfolio: web development, UI\UX design, apps, and custom software projects built for startups and growing businesses.'
        />
        <link rel='canonical' href='https://qubitz.solutions/' />

        {/* Open Graph */}
        <meta property='og:title' content='Qubitz Solutions' />
        <meta
          property='og:description'
          content='Web, UI/UX & Digital Solutions Company'
        />
        <meta property='og:url' content='https://qubitz.solutions/' />
        <meta property='og:type' content='website' />
      </Helmet>

      {/* TABS */}
      <div className='flex justify-center mb-16'>
        <div className='flex gap-2 bg-white p-2 rounded-2xl border shadow-sm'>
          {TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value)}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                activeFilter === tab.value
                  ? "bg-black text-white shadow-lg"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* GRID */}
      {loading ? (
        <div className='flex justify-center py-20'>
          <div className='h-12 w-12 animate-spin rounded-full border-4 border-t-blue-600' />
        </div>
      ) : (
        <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {filteredPosts.map((post) => (
            <article
              key={post._id}
              className='group bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col'
            >
              <a
                href={post.url}
                target='_blank'
                rel='noopener noreferrer'
                className='flex flex-col h-full' // Forces the link to fill the whole card height
              >
                {/* IMAGE SECTION */}
                <div className='aspect-[16/10] bg-gray-100 overflow-hidden relative shrink-0'>
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy='no-referrer'
                    className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700'
                  />
                  <span className='absolute top-4 left-4 bg-secondarylow text-primary backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-black uppercase shadow-sm'>
                    {post.category}
                  </span>
                </div>

                {/* TEXT CONTENT SECTION */}
                <div className='p-8 flex flex-col flex-grow'>
                  <h3 className='text-primary font-bold text-xl mb-3 line-clamp-2 min-h-[3.5rem]'>
                    {post.title}
                  </h3>
                  <p className='text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow'>
                    {post.description}
                  </p>

                  {/* FOOTER SECTION - Forced to bottom */}
                  <div className='mt-auto pt-6 border-t border-gray-100 flex items-center justify-between'>
                    <span className='text-secondary font-extrabold text-[12px] uppercase tracking-wider block opacity-100 visible group-hover:text-primary'>
                      View on LinkedIn
                    </span>
                    <div className='h-9 w-9 rounded-full bg-secondarylow flex items-center justify-center text-secondary group-hover:bg-primary group-hover:text-white transition-all duration-300'>
                      →
                    </div>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Portfolio;
