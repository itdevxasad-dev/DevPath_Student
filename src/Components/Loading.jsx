import React from "react";

function Loading() {
  return (
    <div className="fixed inset-0 bg-white/70 backdrop-blur-xl flex items-center justify-center z-[9999]">

      <div className="absolute w-52 h-52 rounded-full bg-blue-500/10 blur-3xl animate-pulse"></div>

      <div className="w-24 h-24 rounded-full border-4 border-transparent animate-spin
        bg-gradient-to-r from-blue-500 to-blue-300 p-[2px]">
        <div className="w-full h-full bg-white rounded-full"></div>
      </div>

      <div className="absolute w-6 h-6 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full
        animate-bounce shadow-xl shadow-blue-300/60">
      </div>

      <p className="absolute top-[62%] text-gray-700 font-semibold text-lg tracking-wide animate-pulse">
        Loading...
      </p>
    </div>
  );
}

export default Loading;
