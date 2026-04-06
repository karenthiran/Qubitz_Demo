import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const LifeAtQubitz = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const categoryStyles = [
    { name: "Insights", bg: "bg-[#1A73BC]", text: "text-white" },
    { name: "FunSpot", bg: "bg-[#0797AD]", text: "text-white" },
  ];

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/events/all`);
        const data = await response.json();
        if (data.success) {
          setEvents(data.events.slice(0, 3));
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className='flex justify-center py-20'>
        <Loader2 className='animate-spin text-blue-500' size={40} />
      </div>
    );
  }

  return (
    <section className='py-12 px-4 sm:px-8 lg:px-12 mx-auto max-w-7xl'>
      <div>
        <h2 className='text-4xl sm:text-5xl md:text-6xl text-center mb-8 md:mb-12 font-rochester text-black'>
          Life at Qubitz
        </h2>
      </div>

      <div className='flex justify-center'>
        {/* Responsive Grid Logic: 1 col (mobile) -> 2 col (tablet) -> 3 col (desktop) */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 w-full'>
          {events.map((event, index) => {
            const style = categoryStyles[index % categoryStyles.length];

            return (
              <div
                key={event._id}
                onClick={() => navigate(`/events/${event._id}`)}
                className='relative cursor-pointer group transition-all duration-500 hover:scale-[1.03] overflow-hidden rounded-2xl shadow-lg aspect-[4/3] w-full'
              >
                {/* Event Image */}
                <img
                  src={event.images[0] || "/assets/placeholder.jpg"}
                  alt={event.title}
                  className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
                />

                {/* Gradient Overlay */}
                <div className='absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90' />

                {/* Category Badge */}
                <div
                  className={`absolute top-4 left-4 sm:top-5 sm:left-5 ${style.bg} ${style.text} rounded-full px-4 sm:px-6 py-1 text-xs sm:text-sm z-10`}
                >
                  {style.name}
                </div>

                {/* Text Content */}
                <div className='absolute bottom-4 left-4 sm:bottom-5 sm:left-5 text-white pr-5 z-10'>
                  <h3 className='text-sm sm:text-base md:text-lg font-bold leading-tight uppercase mb-1'>
                    {event.title}
                  </h3>
                  <p className='text-[10px] sm:text-xs text-slate-200 line-clamp-2 opacity-90'>
                    {event.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LifeAtQubitz;
