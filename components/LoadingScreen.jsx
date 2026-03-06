"use client";
import { useState, useEffect } from 'react';
import { EVENT_CONFIG } from '../constants';

export default function LoadingScreen({ isVideoLoaded }) {
  const [shouldRender, setShouldRender] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (isVideoLoaded) {
      setIsExiting(true);
      // Wait for fade animation to complete before removing from DOM
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 500); // Match fade-out duration
      return () => clearTimeout(timer);
    }
  }, [isVideoLoaded]);

  if (!shouldRender) return null;

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 ${isExiting ? 'animate-fade-out' : ''}`}>
      <div className="relative animate-scale-pulse">
        <div className="w-24 h-24 rounded-full border-4 border-transparent border-t-amber-400 border-b-orange-500 animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center font-bold text-amber-500 text-xl animate-text-pulse">
          DHAARA{EVENT_CONFIG.year}
        </div>
      </div>
      <p className="mt-4 text-amber-400/80 font-light tracking-widest text-sm uppercase animate-text-pulse">
        Loading...
      </p>
    </div>
  );
}
