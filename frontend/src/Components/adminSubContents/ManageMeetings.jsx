import {
  AlertTriangle,
  Calendar,
  CheckCircle,
  Clock,
  Filter,
  Loader2,
  Mail,
  Phone,
  Play,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const ManageMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  /* --- POPUP & FEEDBACK STATE --- */
  const [deleteId, setDeleteId] = useState(null);
  const [feedback, setFeedback] = useState({
    show: false,
    type: "",
    message: "",
  });

  useEffect(() => {
    fetchMeetings();
  }, []);

  const showFeedback = (type, message) => {
    setFeedback({ show: true, type, message });
    if (type === "success") {
      setTimeout(
        () => setFeedback({ show: false, type: "", message: "" }),
        3000,
      );
    }
  };

  /* --- API ACTIONS --- */
  const fetchMeetings = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/meetings`);
      const data = await res.json();
      if (data.success) {
        setMeetings(data.data);
      } else {
        showFeedback("error", "Failed to retrieve data.");
      }
    } catch (err) {
      showFeedback("error", "Server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    // 1. Force lowercase to match Backend Mongoose Enum
    const statusValue = newStatus.toLowerCase();

    try {
      const res = await fetch(`${API_BASE_URL}/api/meetings/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: statusValue }),
      });

      const data = await res.json();

      if (data.success) {
        // 2. Sync local state with the exact value the backend confirmed
        setMeetings((prev) =>
          prev.map((m) =>
            m._id === id ? { ...m, status: data.data.status } : m,
          ),
        );
        showFeedback("success", `Marked as ${newStatus}`);
      } else {
        // 3. Show the specific error from Mongoose (e.g., Validation Error)
        showFeedback("error", data.message || "Update rejected.");
      }
    } catch (err) {
      showFeedback("error", "Failed to update status.");
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/meetings/${deleteId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (data.success) {
        setMeetings((prev) => prev.filter((m) => m._id !== deleteId));
        setDeleteId(null);
        showFeedback("success", "Meeting permanently deleted.");
      } else {
        showFeedback("error", "Delete request failed.");
      }
    } catch (err) {
      showFeedback("error", "Connection error during deletion.");
      setDeleteId(null);
    }
  };

  /* --- HELPERS & STYLING --- */
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "progress":
        return "bg-blue-100 text-blue-700";
      case "finished":
        return "bg-green-100 text-green-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const filteredMeetings =
    filter === "All" ? meetings : meetings.filter((m) => m.service === filter);

  if (loading)
    return (
      <div className='flex h-screen items-center justify-center text-indigo-600 bg-gray-50'>
        <div className='flex flex-col items-center gap-4'>
          <Loader2 className='animate-spin' size={48} />
          <p className='font-bold animate-pulse'>Loading Dashboard...</p>
        </div>
      </div>
    );

  return (
    <div className='p-6 bg-gray-50 relative font-sans'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4'>
          <div>
            <h2 className='text-3xl font-black text-gray-900 tracking-tight'>
              Meeting Dashboard
            </h2>
            <p className='text-gray-500 text-sm'>
              Manage your client discovery calls.
            </p>
          </div>

          <div className='flex items-center gap-3 bg-white px-4 py-2 rounded-2xl shadow-sm border border-gray-200'>
            <Filter size={18} className='text-gray-400' />
            <select
              className='outline-none bg-transparent text-sm font-bold text-gray-600 cursor-pointer'
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value='All'>All Services</option>
              <option value='Web & Mobile App Development'>Web & App</option>
              <option value='AI Solutions'>AI Solutions</option>
              <option value='Digital Marketing'>Marketing</option>
              <option value='UI/UX Design'>UI/UX Design</option>
              <option value='ERP & CRM Solutions'>ERP/CRM</option>
              <option value='Extended Teams'>Extended Teams</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className='bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100'>
          <div className='overflow-x-auto'>
            <table className='w-full text-left border-collapse'>
              <thead>
                <tr className='bg-gray-50 text-gray-400 text-[10px] uppercase font-black tracking-widest border-b border-gray-100'>
                  <th className='p-5'>Client</th>
                  <th className='p-5'>Contact</th>
                  <th className='p-5'>Service</th>
                  <th className='p-5'>Schedule</th>
                  <th className='p-5 text-center'>Status</th>
                  <th className='p-5 text-center'>Actions</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-50'>
                {filteredMeetings.length > 0 ? (
                  filteredMeetings.map((meeting) => (
                    <tr
                      key={meeting._id}
                      className='hover:bg-indigo-50/30 transition-colors group'
                    >
                      <td className='p-5'>
                        <div className='flex items-center gap-3'>
                          <div className='w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold uppercase'>
                            {meeting.name.charAt(0)}
                          </div>
                          <span className='font-bold text-gray-900'>
                            {meeting.name}
                          </span>
                        </div>
                      </td>
                      <td className='p-5'>
                        <div className='flex flex-col gap-1'>
                          <a
                            href={`mailto:${meeting.email}`}
                            className='text-xs text-indigo-600 hover:underline flex items-center gap-2'
                          >
                            <Mail size={12} /> {meeting.email}
                          </a>
                          <a
                            href={`tel:${meeting.phone}`}
                            className='text-xs text-gray-500 font-medium flex items-center gap-2'
                          >
                            <Phone size={12} /> {meeting.phone}
                          </a>
                        </div>
                      </td>
                      <td className='p-5'>
                        <span className='px-3 py-1 bg-white border border-gray-200 text-gray-600 rounded-full text-[10px] font-bold shadow-sm'>
                          {meeting.service}
                        </span>
                      </td>
                      <td className='p-5'>
                        <div className='text-xs font-bold text-gray-800 flex items-center gap-2'>
                          <Calendar size={13} className='text-indigo-400' />
                          {new Date(meeting.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </div>
                        <div className='text-[10px] text-gray-400 mt-1 ml-5'>
                          {meeting.startTime} - {meeting.endTime}
                        </div>
                      </td>
                      <td className='p-5 text-center'>
                        <span
                          className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter shadow-sm ${getStatusStyle(meeting.status)}`}
                        >
                          {meeting.status}
                        </span>
                      </td>
                      <td className='p-5 text-center'>
                        <div className='flex justify-center gap-1'>
                          <button
                            title='Pending'
                            onClick={() =>
                              handleStatusChange(meeting._id, "Pending")
                            }
                            className='p-2 hover:bg-yellow-100 text-yellow-600 rounded-xl'
                          >
                            <Clock size={16} />
                          </button>
                          <button
                            title='Progress'
                            onClick={() =>
                              handleStatusChange(meeting._id, "Progress")
                            }
                            className='p-2 hover:bg-blue-100 text-blue-600 rounded-xl'
                          >
                            <Play size={16} />
                          </button>
                          <button
                            title='Finished'
                            onClick={() =>
                              handleStatusChange(meeting._id, "Finished")
                            }
                            className='p-2 hover:bg-green-100 text-green-600 rounded-xl'
                          >
                            <CheckCircle size={16} />
                          </button>
                          <button
                            title='Delete'
                            onClick={() => setDeleteId(meeting._id)}
                            className='p-2 hover:bg-red-100 text-red-500 rounded-xl'
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan='6'
                      className='p-10 text-center text-gray-400 font-medium'
                    >
                      No meetings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* --- CONFIRM DELETE MODAL --- */}
      {deleteId && (
        <div className='fixed inset-0 bg-gray-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4'>
          <div className='bg-white rounded-[2.5rem] shadow-2xl max-w-sm w-full p-8 text-center'>
            <div className='w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6'>
              <AlertTriangle size={40} />
            </div>
            <h3 className='text-2xl font-black text-gray-900'>
              Confirm Delete
            </h3>
            <p className='text-gray-500 my-4 text-sm'>
              This action is irreversible.
            </p>
            <div className='flex gap-3 mt-8'>
              <button
                onClick={() => setDeleteId(null)}
                className='flex-1 py-4 bg-gray-100 rounded-2xl font-bold'
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className='flex-1 py-4 bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-200'
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- FEEDBACK POPUP --- */}
      {feedback.show && (
        <div className='fixed bottom-10 left-1/2 -translate-x-1/2 z-[110]'>
          <div
            className={`flex items-center gap-4 px-8 py-5 rounded-[2rem] shadow-2xl border bg-white ${feedback.type === "success" ? "border-green-100" : "border-red-100"}`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${feedback.type === "success" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}
            >
              {feedback.type === "success" ? (
                <CheckCircle size={20} />
              ) : (
                <AlertTriangle size={20} />
              )}
            </div>
            <div>
              <p className='font-black text-gray-900 text-sm'>
                {feedback.type === "success" ? "Success" : "Error"}
              </p>
              <p className='text-gray-500 text-xs'>{feedback.message}</p>
            </div>
            <button
              onClick={() => setFeedback({ ...feedback, show: false })}
              className='ml-4 p-2 hover:bg-gray-100 rounded-full'
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageMeetings;
