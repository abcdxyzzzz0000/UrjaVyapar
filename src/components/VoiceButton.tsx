import { Mic } from 'lucide-react';
import { useState } from 'react';

export default function VoiceButton() {
  const [isActive, setIsActive] = useState(false);

  return (
    <button
      className={`fixed bottom-8 right-8 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center z-50 transition-all duration-300 ${
        isActive
          ? 'bg-gradient-to-r from-red-500 to-red-600 animate-pulse scale-110'
          : 'bg-gradient-to-r from-[#0FA958] to-[#004AAD] hover:scale-110'
      }`}
      onClick={() => setIsActive(!isActive)}
    >
      <Mic className="w-8 h-8 text-white" />

      {!isActive && (
        <>
          <div className="absolute inset-0 rounded-full bg-[#0FA958] animate-ping opacity-20" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
        </>
      )}

      {isActive && (
        <div className="absolute -top-16 right-0 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap shadow-xl">
          Listening...
        </div>
      )}
    </button>
  );
}
