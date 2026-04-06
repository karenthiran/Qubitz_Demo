import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Edit,
  Loader2,
  Search,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import AddEvent from "./AddEvent";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null); // Stores the ID of event to be deleted
  const [isProcessing, setIsProcessing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/events/all`);
      const data = await res.json();
      if (data.success) setEvents(data.events);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // --- NEW DELETE LOGIC ---
  const handleDelete = async () => {
    if (!deleteConfirm) return;
    setIsProcessing(true);
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/events/delete/${deleteConfirm}`,
        {
          method: "DELETE",
        },
      );
      const data = await res.json();
      if (data.success) {
        // Remove from local state immediately
        setEvents(events.filter((e) => e._id !== deleteConfirm));
        setDeleteConfirm(null);
      } else {
        alert(data.message || "Failed to delete event");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Error connecting to server");
    } finally {
      setIsProcessing(false);
    }
  };

  const filteredEvents = events.filter((e) =>
    e.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (editingId) {
    return (
      <div className='animate-in fade-in slide-in-from-bottom-4 duration-500'>
        <button
          onClick={() => {
            setEditingId(null);
            fetchEvents();
          }}
          className='mb-2 flex items-center gap-2 text-blue-600 hover:bg-blue-50  rounded-lg font-bold transition-all'
        >
          <ArrowLeft size={20} /> Back to Event List
        </button>
        <div className='bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100'>
          <AddEvent editId={editingId} />
        </div>
      </div>
    );
  }

  if (loading)
    return (
      <div className='flex justify-center p-20'>
        <Loader2 className='animate-spin text-blue-600' size={40} />
      </div>
    );

  return (
    <div className='w-full relative'>
      {/* --- DELETE CONFIRMATION MODAL --- */}
      {deleteConfirm && (
        <div className='fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200'>
          <div className='bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200'>
            <div className='w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center mb-6'>
              <AlertTriangle className='text-rose-500' size={32} />
            </div>
            <h2 className='text-2xl font-black text-slate-900 mb-2'>
              Confirm Deletion
            </h2>
            <p className='text-slate-500 mb-8 leading-relaxed'>
              Are you sure you want to remove this event? This action is
              permanent and cannot be undone.
            </p>
            <div className='flex gap-3'>
              <button
                onClick={() => setDeleteConfirm(null)}
                className='flex-1 py-4 px-6 rounded-2xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all'
              >
                Cancel
              </button>
              <button
                disabled={isProcessing}
                onClick={handleDelete}
                className='flex-1 py-4 px-6 rounded-2xl font-bold text-white bg-rose-500 hover:bg-rose-600 shadow-lg shadow-rose-200 transition-all flex items-center justify-center gap-2'
              >
                {isProcessing ? (
                  <Loader2 className='animate-spin' size={20} />
                ) : (
                  "Delete Event"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className='flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4'>
        <h1 className='text-3xl font-black text-slate-900'>Manage Events</h1>
        <div className='relative'>
          <Search
            className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
            size={18}
          />
          <input
            type='text'
            placeholder='Search events...'
            className='pl-10 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-xl outline-none w-full md:w-72 transition-all'
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className='grid grid-cols-1 gap-4'>
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <div
              key={event._id}
              className='bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between hover:border-blue-200 transition-all group'
            >
              <div className='flex gap-4 items-center'>
                <div className='h-12 w-12 rounded-lg bg-slate-100 overflow-hidden flex items-center justify-center'>
                  {event.images?.[0] ? (
                    <img
                      src={event.images[0]}
                      className='h-full w-full object-cover'
                      alt={event.title}
                    />
                  ) : (
                    <Calendar className='text-slate-300' />
                  )}
                </div>
                <div>
                  <h3 className='font-bold text-slate-800'>{event.title}</h3>
                  <p className='text-[10px] text-slate-400 uppercase font-black tracking-widest'>
                    {event.location}
                  </p>
                </div>
              </div>
              <div className='flex gap-2'>
                <button
                  onClick={() => setEditingId(event._id)}
                  className='p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all'
                  title='Edit'
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => setDeleteConfirm(event._id)}
                  className='p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all'
                  title='Delete'
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className='text-center py-20 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200'>
            <p className='text-slate-400 font-medium'>No events found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageEvents;
