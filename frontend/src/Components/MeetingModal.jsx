import { useEffect } from "react";
import { createPortal } from "react-dom";
import AskForMeeting from "./AskForMeeting";

const MeetingModal = ({ open, onClose }) => {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 antialiased'>
      {/* Backdrop */}
      <div
        className='absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity'
        onClick={onClose}
      />

      {/* Centered Container */}
      <div className='relative z-[110] w-full max-w-5xl max-h-full flex items-center justify-center animate-in fade-in zoom-in duration-300'>
        <AskForMeeting onClose={onClose} />
      </div>
    </div>,
    document.body,
  );
};

export default MeetingModal;
