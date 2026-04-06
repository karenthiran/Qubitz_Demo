import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { GoDotFill } from "react-icons/go";
import { useParams } from "react-router-dom";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const Events = () => {
  const { id } = useParams(); // Get ID from URL
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEventDetail = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/events/${id}`);
        const data = await response.json();
        if (data.success) {
          setEvent(data.event);
        }
      } catch (error) {
        console.error("Error fetching event details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEventDetail();
  }, [id]);

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <Loader2 className='animate-spin text-secondary' size={48} />
      </div>
    );
  }

  if (!event) return <div className='text-center py-20'>Event not found.</div>;

  return (
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
      {/* Event Hero Section */}
      <div className='relative my-4 sm:my-8 rounded-3xl overflow-hidden min-h-[300px] md:min-h-[400px] flex items-end'>
        <div
          className='absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105'
          style={{ backgroundImage: `url(${event.images[0]})` }}
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent' />

        <div className='relative p-6 sm:p-10 md:p-12 w-full'>
          <h1 className='text-2xl sm:text-4xl md:text-5xl font-bold font-[poppins] text-white max-w-4xl leading-tight'>
            {event.title}
          </h1>

          <div className='mt-4 flex flex-wrap items-center gap-3 text-sm sm:text-base'>
            <span className='bg-primary px-3 py-1 rounded-md text-white font-medium'>
              {event.location}
            </span>
            <GoDotFill className='text-white/50 hidden sm:block' />
            <span className='text-white/90 font-medium bg-black/20 backdrop-blur-sm px-3 py-1 rounded-md sm:bg-transparent sm:p-0'>
              {new Date(event.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>

      {/* About the Event */}
      <section className='bg-white rounded-3xl my-4 sm:my-8 p-6 sm:p-10 md:p-12 shadow-sm border border-gray-100'>
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-10'>
          <h2 className='text-2xl sm:text-3xl md:text-4xl font-black text-black lg:col-span-1 uppercase tracking-tight'>
            description
          </h2>

          <div className='lg:col-span-3 space-y-6'>
            <p className='text-base sm:text-lg md:text-xl leading-relaxed text-gray-700 text-left'>
              {event.description}
            </p>

            {event.highlights && event.highlights.length > 0 && (
              <ul className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-4'>
                {event.highlights.map((point, index) => (
                  <li
                    key={index}
                    className='flex items-start gap-3 text-base text-gray-800'
                  >
                    <div className='mt-2 w-2 h-2 rounded-full bg-blue-600 shrink-0' />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className='bg-white rounded-3xl my-4 sm:my-8 p-6 sm:p-10 md:p-12 shadow-sm border border-gray-100'>
        <h2 className='text-center font-bold text-2xl sm:text-3xl mb-8'>
          <span className='text-secondary italic'>Moments</span> &{" "}
          <span className='text-primary italic'>Milestones</span>
        </h2>

        {/* Improved Masonry for Tablet */}
        <div className='columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6'>
          {event.images.map((imgUrl, index) => (
            <div
              key={index}
              className='break-inside-avoid rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300'
            >
              <img
                src={imgUrl}
                className='w-full h-auto object-cover block'
                alt={`Event gallery ${index + 1}`}
                loading='lazy'
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Events;
