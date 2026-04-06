import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const DigitalExperiences = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Using full URL for local development, or relative for production
    const apiUrl = `${API_BASE_URL}/api/articles`;

    fetch(apiUrl)
      .then((res) => {
        if (!res.ok) throw new Error("API Error");
        return res.json();
      })
      .then((data) => {
        const allArticles = Array.isArray(data) ? data : [];

        // STRICT FILTER: Ensure we only get Case Studies
        // .toLowerCase() makes it safer in case of "case study" vs "Case Study"
        const filtered = allArticles.filter(
          (item) => item.category?.toLowerCase() === "case study",
        );

        // Pick 2 random case studies for the homepage
        const randomTwo = filtered.sort(() => 0.5 - Math.random()).slice(0, 2);

        setItems(randomTwo);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setItems([]);
        setLoading(false);
      });
  }, []);

  return (
    <div className='flex flex-col space-y-8 p-8 bg-[#ffffff] rounded-4xl mb-12 mx-auto max-w-7xl'>
      {/* Heading */}
      <div className='font-semibold font-Montserrat text-blue text-2xl md:text-4xl lg:text-5xl mb-12'>
        <span className='text-orange-500 text-xl font-bold uppercase tracking-wider'>
          Our Work
        </span>
        <br />
        <span className='text-gray-900 italic'>Client success stories</span>
      </div>

      {/* Cards Section */}
      {loading ? (
        <div className='flex justify-center py-20'>
          <div className='animate-spin rounded-full h-10 w-10 border-t-4 border-blue-600 border-gray-200'></div>
        </div>
      ) : items.length === 0 ? (
        <div className='text-center py-16 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200'>
          <p className='text-gray-500 font-medium'>
            No case studies found. Add some in the Manage Articles section!
          </p>
        </div>
      ) : (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10'>
          {items.map((item) => (
            <a
              key={item._id}
              href={item.url}
              target='_blank'
              rel='noopener noreferrer'
              className='group bg-white rounded-[2rem] p-4 transition-all duration-500 hover:shadow-2xl border border-gray-100 flex flex-col'
            >
              {/* Image Section - High quality aspect ratio */}
              <div className='aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-gray-100 relative mb-6'>
                <img
                  src={
                    item.image ||
                    "https://via.placeholder.com/800x450?text=Case+Study"
                  }
                  alt={item.title}
                  referrerPolicy='no-referrer'
                  className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
                />
                <div className='absolute top-4 left-4'>
                  <span className='bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase text-primary shadow-sm'>
                    Case Study
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className='px-4 pb-4'>
                <h3 className='text-2xl font-black text-gray-900 line-clamp-2 leading-tight group-hover:text-secondary transition-colors'>
                  {item.title}
                </h3>

                <p className='mt-3 text-gray-500 text-sm leading-relaxed line-clamp-3'>
                  {item.description}
                </p>

                <div className='mt-6 flex items-center text-primary font-bold text-xs uppercase tracking-widest gap-2'>
                  Read Full Story{" "}
                  <span className='group-hover:translate-x-2 transition-transform duration-300'>
                    →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}

      {/* CTA Button */}
      <div className='flex justify-center items-center mt-8'>
        <button
          onClick={() => navigate("/portfolio")}
          className='group flex items-center gap-3 text-sm font-black bg-[#232A42] text-white px-8 py-4 rounded-2xl transition-all hover:bg-orange-500 active:scale-95 shadow-lg shadow-blue-900/20'
        >
          Explore All Case Studies
          <span className='group-hover:translate-x-1 transition-transform'>
            →
          </span>
        </button>
      </div>
    </div>
  );
};

export default DigitalExperiences;
