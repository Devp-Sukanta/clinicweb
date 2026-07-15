"use client"


import React from "react";
import { Lock } from "lucide-react";

const Unauthorized = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden">
      
      {/* Neon background glow */}
      <div className="absolute w-125 h-125 bg-cyan-500 opacity-20 blur-[150px] rounded-full -top-25 -left-25" />
      <div className="absolute w-100 h-100 bg-fuchsia-600 opacity-20 blur-[120px] rounded-full -bottom-25 -right-25" />

      <div className="relative z-10 text-center max-w-xl">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="p-6 rounded-full border border-cyan-400 shadow-[0_0_25px_#00ffff]">
            <Lock className="text-cyan-400 w-12 h-12" />
          </div>
        </div>

        {/* 403 Text */}
        <h1 className="text-6xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-fuchsia-500 to-cyan-400 animate-pulse">
          403
        </h1>

        {/* Title */}
        <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-white">
          Access Forbidden
        </h2>

        {/* Description */}
        <p className="mt-4 text-gray-400 text-sm sm:text-base leading-relaxed">
          You don’t have permission to access this resource.  
          Please contact your administrator or return to a safe page.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 rounded-xl bg-transparent border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 shadow-[0_0_15px_#00ffff]"
          >
            Go Back
          </button>

          <button
            onClick={() => (window.location.href = "/")}
            className="px-6 py-3 rounded-xl bg-fuchsia-600 text-white hover:bg-fuchsia-500 transition-all duration-300 shadow-[0_0_20px_#d946ef]"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;