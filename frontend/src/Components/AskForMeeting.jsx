import { useState } from "react";
import {
  MdAccessTime,
  MdClose,
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdLanguage,
  MdVideoCall,
} from "react-icons/md";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const AskForMeeting = ({ onClose }) => {
  const [popup, setPopup] = useState({
    show: false,
    type: "",
    message: "",
    loading: false,
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Select an option",
    agreed: false,
  });

  // Time & Date Logic
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const formatHour = (h) => String(h % 12 || 12).padStart(2, "0");
  const roundToTen = (m) =>
    String((Math.ceil(m / 10) * 10) % 60).padStart(2, "0");

  const [hour, setHour] = useState(formatHour(now.getHours()));
  const [minute, setMinute] = useState(roundToTen(now.getMinutes()));
  const [period, setPeriod] = useState(now.getHours() >= 12 ? "PM" : "AM");
  const [selectedDate, setSelectedDate] = useState(now);
  const [currentMonth, setCurrentMonth] = useState(
    new Date(now.getFullYear(), now.getMonth(), 1),
  );

  // Calendar Helpers
  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0,
  ).getDate();
  const startDay = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1,
  ).getDay();
  const dateLabel = selectedDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const monthLabel = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const adjustTime = (type, inc) => {
    if (type === "hour") {
      setHour((prev) => {
        const val = parseInt(prev, 10);
        const next = inc
          ? val === 12
            ? 1
            : val + 1
          : val === 1
            ? 12
            : val - 1;
        return String(next).padStart(2, "0");
      });
    } else if (type === "minute") {
      setMinute((prev) => {
        const val = parseInt(prev, 10);
        const next = inc
          ? val >= 50
            ? 0
            : val + 10
          : val <= 0
            ? 50
            : val - 10;
        return String(next).padStart(2, "0");
      });
    } else {
      setPeriod((prev) => (prev === "AM" ? "PM" : "AM"));
    }
  };

  const calculateEndTime = () => {
    let h = parseInt(hour, 10);
    let m = parseInt(minute, 10) + 30;
    let p = period;
    if (m >= 60) {
      m -= 60;
      h = h === 12 ? 1 : h + 1;
      if (h === 12) p = period === "AM" ? "PM" : "AM";
    }
    return { h: String(h).padStart(2, "0"), m: String(m).padStart(2, "0"), p };
  };

  const endTime = calculateEndTime();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPopup({
      show: true,
      type: "loading",
      message: "Scheduling...",
      loading: true,
    });
    try {
      const res = await fetch(`${API_BASE_URL}/api/meetings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          date: selectedDate.toISOString(),
          startTime: `${hour}:${minute} ${period}`,
          endTime: `${endTime.h}:${endTime.m} ${endTime.p}`,
          timezone: "Asia/Colombo",
        }),
      });
      const data = await res.json();
      if (data.success)
        setPopup({
          show: true,
          type: "success",
          message: "Meeting scheduled!",
          loading: false,
        });
      else throw new Error(data.message || "Failed to schedule");
    } catch (err) {
      setPopup({
        show: true,
        type: "error",
        message: err.message,
        loading: false,
      });
    }
  };

  return (
    <div className='relative w-[95vw] max-w-5xl max-h-[92vh] bg-white rounded-[2rem] shadow-2xl overflow-y-auto border border-gray-100 antialiased custom-scrollbar'>
      {/* Close Button - Fixed position relative to the scrollable modal */}
      <button
        onClick={onClose}
        className='absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-md hover:bg-red-50 hover:text-red-500 rounded-full transition-all z-50 shadow-sm border border-gray-100 active:scale-90'
      >
        <MdClose size={24} />
      </button>

      <div className='grid grid-cols-1 lg:grid-cols-2'>
        {/* LEFT SIDE: INPUT FORM */}
        <div className='px-6 pt-2 bg-gradient-to-br from-white to-gray-50'>
          <header className='mb-8'>
            <h1 className='text-3xl font-black text-gray-900 leading-tight'>
              Grow your Business <span className='text-primary'>Faster.</span>
            </h1>
            <p className='text-gray-500 mt-2 font-medium'>
              Book a 30 minute Session with Our Experts.
            </p>
          </header>

          <form className='space-y-5'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='flex flex-col gap-1.5'>
                <label className='text-[11px] font-bold uppercase text-gray-400 ml-1'>
                  Full Name
                </label>
                <input
                  type='text'
                  className='px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-blue-50 outline-none transition-all'
                  placeholder='John Doe'
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div className='flex flex-col gap-1.5'>
                <label className='text-[11px] font-bold uppercase text-gray-400 ml-1'>
                  Contact Number
                </label>
                <input
                  type='tel'
                  className='px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-blue-50 outline-none transition-all'
                  placeholder='+00 ...'
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className='text-[11px] font-bold uppercase text-gray-400 ml-1'>
                Email Address
              </label>
              <input
                type='email'
                className='px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-blue-50 outline-none transition-all'
                placeholder='john@company.com'
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className='text-[11px] font-bold uppercase text-gray-400 ml-1'>
                Service
              </label>
              <select
                className='px-4 py-3 rounded-xl border border-gray-200 outline-none bg-white cursor-pointer hover:border-blue-300'
                onChange={(e) =>
                  setFormData({ ...formData, service: e.target.value })
                }
              >
                <option>Select an option</option>
                <option>Web & Mobile App Development</option>
                <option>AI Solutions</option>
                <option>Digital Marketing</option>
                <option>UI/UX Design</option>
                <option>ERP & CRM Solutions</option>
                <option>Extended Teams</option>
              </select>
            </div>

            <div className='p-4 bg-[#ccc9f1] rounded-2xl border border-primarylow space-y-3'>
              <div className='text-[11px] font-bold uppercase text-primary ml-1'>
                Meeting Essentials
              </div>
              <div className='grid grid-cols-3 gap-2'>
                <div className='flex items-center gap-2 text-[10px] font-bold text-primary uppercase'>
                  <MdAccessTime size={16} className='shrink-0' /> 30 Mins
                </div>
                <div className='flex items-center gap-2 text-[10px] font-bold text-primary uppercase'>
                  <MdLanguage size={16} className='shrink-0' /> Colombo
                </div>
                <div className='flex items-center gap-2 text-[10px] font-bold text-primary uppercase'>
                  <MdVideoCall size={18} className='shrink-0' /> Online
                </div>
              </div>
            </div>

            <label className='flex items-center gap-3 cursor-pointer py-2 select-none'>
              <input
                type='checkbox'
                className='w-5 h-5 rounded border-gray-300 text-primary focus:ring-blue-500'
                onChange={(e) =>
                  setFormData({ ...formData, agreed: e.target.checked })
                }
              />
              <span className='text-xs text-gray-500 font-medium'>
                I agree to the meeting essentials.
              </span>
            </label>
          </form>
        </div>

        {/* RIGHT SIDE: CALENDAR & TIME */}
        <div className='px-6 pt-2 bg-gray-50 border-t lg:border-t-0 lg:border-l border-gray-100 flex flex-col items-center'>
          {/* Date and time */}
          <div className='px-8 text-center lg:text-right mb-2 w-full'>
            <h2 className='text-4xl font-black text-gray-900'>{dateLabel}</h2>
            <div className='inline-block mt-3 px-4 py-2 bg-primary text-white rounded-full text-sm font-bold shadow-md shadow-blue-200'>
              {hour}:{minute} {period} — {endTime.h}:{endTime.m} {endTime.p}
            </div>
          </div>

          <div className='flex gap-2 justify-center items-center mb-4'>
            {["hour", "minute", "period"].map((type, idx) => (
              <div key={type} className='flex items-center'>
                {/* Container for the controls */}
                <div className='flex flex-col items-center bg-white p-1 rounded-xl shadow-sm border border-gray-100'>
                  <button
                    onClick={() => adjustTime(type, true)}
                    className='text-primary hover:bg-blue-50 rounded-lg p-0.5 transition-colors'
                  >
                    <MdKeyboardArrowUp size={16} />
                  </button>

                  <div className='w-8 text-center text-xs font-bold text-primary tabular-nums'>
                    {type === "hour"
                      ? hour
                      : type === "minute"
                        ? minute
                        : period}
                  </div>

                  <button
                    onClick={() => adjustTime(type, false)}
                    className='text-primary hover:bg-blue-50 rounded-lg p-0.5 transition-colors'
                  >
                    <MdKeyboardArrowDown size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Optimized Calendar UI */}
          <div className='bg-white rounded-3xl p-5 shadow-lg border border-gray-100 w-full max-w-[320px] mb-2'>
            {/* Header: Month & Navigation */}
            <div className='flex items-center justify-between mb-4 px-1'>
              <button
                type='button'
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth() - 1,
                      1,
                    ),
                  )
                }
                className='w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full font-bold text-gray-400 transition-colors'
              >
                ‹
              </button>
              <p className='font-bold text-sm text-gray-900 tracking-tight'>
                {monthLabel}
              </p>
              <button
                type='button'
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth() + 1,
                      1,
                    ),
                  )
                }
                className='w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full font-bold text-gray-400 transition-colors'
              >
                ›
              </button>
            </div>

            {/* FIXED DAY NAMES: Single grid row, no nesting */}
            <div className='grid grid-cols-7 gap-1 mb-2'>
              {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                <div
                  key={`header-${index}`}
                  className='text-[11px] font-bold text-gray-400 text-center uppercase tracking-tighter'
                >
                  {day}
                </div>
              ))}
            </div>

            {/* DATES GRID */}
            <div className='grid grid-cols-7 gap-1'>
              {/* Month Offset Empty Divs */}
              {Array.from({ length: startDay }).map((_, i) => (
                <div key={`empty-${i}`} className='aspect-square' />
              ))}

              {/* Actual Days */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const date = new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth(),
                  day,
                );
                const isSelected =
                  selectedDate.toDateString() === date.toDateString();
                const isPast = date < today;

                return (
                  <button
                    key={`day-${day}`}
                    type='button'
                    disabled={isPast}
                    onClick={() => setSelectedDate(date)}
                    className={`aspect-square flex items-center justify-center rounded-xl text-[13px] font-semibold transition-all
            ${
              isSelected
                ? "bg-primary text-white shadow-md scale-105"
                : isPast
                  ? "text-gray-200 cursor-not-allowed"
                  : "hover:bg-blue-50 text-gray-600 active:scale-95"
            }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!formData.agreed}
            className='w-full max-w-sm my-2 bg-gray-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-primary transition-all active:scale-[0.98] disabled:bg-gray-200 disabled:text-gray-400 shadow-xl'
          >
            Schedule Meeting
          </button>
        </div>
      </div>

      {/* Popups code remains exactly the same as previous */}
      {popup.show && (
        <div className='fixed inset-0 bg-gray-900/40 backdrop-blur-md flex items-center justify-center z-[100] p-4'>
          {/* Popup content */}
          <div className='bg-white rounded-[2.5rem] p-10 w-full max-w-sm text-center shadow-2xl'>
            {popup.loading ? (
              <div className='flex flex-col items-center gap-4'>
                <div className='w-14 h-14 border-4 border-blue-100 border-t-primary rounded-full animate-spin' />
                <p className='font-bold text-gray-700'>{popup.message}</p>
              </div>
            ) : (
              <div className='flex flex-col gap-5'>
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto text-4xl ${popup.type === "success" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}
                >
                  {popup.type === "success" ? "✓" : "✕"}
                </div>
                <h3 className='text-2xl font-black text-gray-900'>
                  {popup.type === "success" ? "Success!" : "Oops!"}
                </h3>
                <p className='text-gray-500 font-medium'>{popup.message}</p>
                <button
                  onClick={() => {
                    setPopup({ ...popup, show: false });
                    if (popup.type === "success") onClose();
                  }}
                  className='w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800'
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }
      `}</style>
    </div>
  );
};

export default AskForMeeting;
