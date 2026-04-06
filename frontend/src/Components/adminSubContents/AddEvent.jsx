import {
  AlignLeft,
  Calendar,
  CheckCircle2,
  Image as ImageIcon,
  Link,
  ListPlus,
  Loader2,
  MapPin,
  PlusCircle,
  Sparkles,
  Trash2,
  Type,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const AddEvent = ({ editId }) => {
  const { id: paramId } = useParams();
  const id = editId || paramId;
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [highlights, setHighlights] = useState([""]);
  const [imageUrls, setImageUrls] = useState([""]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    date: "",
    description: "",
  });

  useEffect(() => {
    if (isEditMode && id) {
      const fetchEventData = async () => {
        try {
          const res = await fetch(`${API_BASE_URL}/api/events/${id}`);
          const data = await res.json();
          if (data.success) {
            const event = data.event;
            setFormData({
              title: event.title,
              location: event.location,
              date: new Date(event.date).toISOString().split("T")[0],
              description: event.description,
            });
            setHighlights(
              event.highlights.length > 0 ? event.highlights : [""],
            );
            setImageUrls(event.images.length > 0 ? event.images : [""]);
          }
        } catch (error) {
          console.error("Error loading event:", error);
        }
      };
      fetchEventData();
    }
  }, [id, isEditMode]);

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleArrayUpdate = (setter, arr, index, val) => {
    const newArr = [...arr];
    newArr[index] = val;
    setter(newArr);
  };

  const removeField = (setter, arr, index) =>
    setter(arr.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const eventData = {
      ...formData,
      highlights: highlights.filter((h) => h.trim() !== ""),
      images: imageUrls.filter((url) => url.trim() !== ""),
    };

    try {
      const endpoint = isEditMode
        ? `${API_BASE_URL}/api/events/update/${id}`
        : `${API_BASE_URL}/api/events/add`;

      const response = await fetch(endpoint, {
        method: isEditMode ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventData),
      });

      const data = await response.json();
      if (data.success) {
        setShowToast(true);
        setTimeout(() => {
          setShowToast(false);
          if (!editId) navigate("/qubitzadmin");
        }, 2000);
      }
    } catch (error) {
      alert("Error connecting to server");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='max-w-5xl mx-auto '>
      {/* Success Toast */}
      {showToast && (
        <div className='fixed top-10 left-1/2 -translate-x-1/2 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-2xl flex items-center gap-3 shadow-2xl animate-in fade-in zoom-in slide-in-from-top-10 duration-300'>
          <CheckCircle2 className='w-6 h-6' />
          <span className='font-bold text-lg'>
            {isEditMode
              ? "Changes Saved Successfully!"
              : "Event Published Live!"}
          </span>
        </div>
      )}

      {/* Header Section */}
      <div className='mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4'>
        <div>
          <h1 className='text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3'>
            {isEditMode ? "Edit Event" : "Create Event"}
            <Sparkles className='text-blue-500' size={28} />
          </h1>
          <p className='text-slate-500 mt-1'>
            Fill in the details to broadcast this event to the platform.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className='space-y-8'>
        <div className='bg-white border border-slate-200 rounded-[2.5rem] p-6 md:p-10 shadow-sm transition-all hover:shadow-md'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            {/* Title - Full Width */}
            <div className='space-y-2 md:col-span-2'>
              <label className='text-sm font-bold text-slate-700 flex items-center gap-2 ml-1'>
                <Type size={16} className='text-blue-500' /> Event Title
              </label>
              <input
                required
                name='title'
                value={formData.title}
                onChange={handleInputChange}
                placeholder='e.g. Annual Tech Symposium 2024'
                className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-lg font-medium'
              />
            </div>

            {/* Location */}
            <div className='space-y-2'>
              <label className='text-sm font-bold text-slate-700 flex items-center gap-2 ml-1'>
                <MapPin size={16} className='text-rose-500' /> Location
              </label>
              <input
                required
                name='location'
                value={formData.location}
                onChange={handleInputChange}
                placeholder='City, Country or Venue'
                className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all'
              />
            </div>

            {/* Date */}
            <div className='space-y-2'>
              <label className='text-sm font-bold text-slate-700 flex items-center gap-2 ml-1'>
                <Calendar size={16} className='text-emerald-500' /> Event Date
              </label>
              <input
                required
                name='date'
                value={formData.date}
                onChange={handleInputChange}
                type='date'
                className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all cursor-pointer'
              />
            </div>

            {/* Description */}
            <div className='space-y-2 md:col-span-2'>
              <label className='text-sm font-bold text-slate-700 flex items-center gap-2 ml-1'>
                <AlignLeft size={16} className='text-indigo-500' /> About Event
              </label>
              <textarea
                required
                name='description'
                value={formData.description}
                onChange={handleInputChange}
                rows='5'
                placeholder='Describe the essence of the event...'
                className='w-full bg-slate-50 border border-slate-200 rounded-[2rem] py-4 px-6 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all resize-none'
              ></textarea>
            </div>
          </div>

          <hr className='my-10 border-slate-100' />

          {/* Highlights Section */}
          <div className='space-y-4'>
            <div className='flex items-center justify-between mb-2'>
              <label className='text-sm font-bold text-slate-700 flex items-center gap-2'>
                <ListPlus size={18} className='text-orange-500' /> Key
                Highlights
              </label>
              <button
                type='button'
                onClick={() => setHighlights([...highlights, ""])}
                className='px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold hover:bg-blue-100 transition-colors flex items-center gap-1'
              >
                <PlusCircle size={14} /> Add Highlight
              </button>
            </div>

            <div className='grid grid-cols-1 gap-3'>
              {highlights.map((h, i) => (
                <div key={i} className='group flex gap-3 items-center'>
                  <div className='flex-1 relative'>
                    <input
                      value={h}
                      onChange={(e) =>
                        handleArrayUpdate(
                          setHighlights,
                          highlights,
                          i,
                          e.target.value,
                        )
                      }
                      placeholder='e.g. 50+ Global Speakers'
                      className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 outline-none focus:border-blue-400 transition-all'
                    />
                  </div>
                  {highlights.length > 1 && (
                    <button
                      type='button'
                      onClick={() => removeField(setHighlights, highlights, i)}
                      className='p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all'
                    >
                      <Trash2 size={20} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <hr className='my-10 border-slate-100' />

          {/* Image URLs Section */}
          <div className='space-y-4'>
            <div className='flex items-center justify-between mb-2'>
              <label className='text-sm font-bold text-slate-700 flex items-center gap-2'>
                <ImageIcon size={18} className='text-purple-500' /> Gallery
                Image Links
              </label>
              <button
                type='button'
                onClick={() => setImageUrls([...imageUrls, ""])}
                className='px-4 py-2 bg-purple-50 text-purple-600 rounded-xl text-xs font-bold hover:bg-purple-100 transition-colors flex items-center gap-1'
              >
                <PlusCircle size={14} /> Add Image
              </button>
            </div>

            <div className='grid grid-cols-1 gap-4'>
              {imageUrls.map((url, i) => (
                <div key={i} className='flex gap-3'>
                  <div className='flex-1 relative group'>
                    <Link
                      size={18}
                      className='absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-500 transition-colors'
                    />
                    <input
                      type='url'
                      value={url}
                      onChange={(e) =>
                        handleArrayUpdate(
                          setImageUrls,
                          imageUrls,
                          i,
                          e.target.value,
                        )
                      }
                      placeholder='https://images.unsplash.com/...'
                      className='w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-14 pr-6 outline-none focus:border-purple-400 transition-all'
                    />
                  </div>
                  {imageUrls.length > 1 && (
                    <button
                      type='button'
                      onClick={() => removeField(setImageUrls, imageUrls, i)}
                      className='p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all'
                    >
                      <Trash2 size={20} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className='flex flex-col md:flex-row gap-4 pt-4'>
          <button
            disabled={isSubmitting}
            type='submit'
            className='flex-1 bg-slate-900 text-white py-6 rounded-[2rem] font-bold text-xl shadow-xl hover:bg-blue-600 hover:-translate-y-1 active:scale-[0.98] transition-all disabled:bg-slate-400 disabled:transform-none flex items-center justify-center gap-3'
          >
            {isSubmitting ? (
              <Loader2 className='animate-spin' />
            ) : isEditMode ? (
              <>Save Changes</>
            ) : (
              <>Publish Now</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEvent;
