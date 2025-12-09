import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  children?: React.ReactNode; // for custom UI
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, message, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm text-center text-[#2E1F1B] animate-fadeIn">
        
        {title && <h3 className="text-2xl font-bold mb-3">{title}</h3>}
        {message && <p className="text-gray-700 mb-6">{message}</p>}

        {/* Custom UI */}
        {children}

        <button
          onClick={onClose}
          className="mt-4 px-6 py-2 bg-[#2E1F1B] text-white rounded-lg hover:bg-[#3a261f] transition"
        >
          Close
        </button>
      </div>
      
    </div>
  );
};

export default Modal;
