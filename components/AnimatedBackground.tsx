'use client';

import React, { useEffect, useState } from 'react';

export const AnimatedBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 30 });
  const [reducedMotion] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleMouseMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        setMousePos({ x, y });
      };

      const handleTouchMove = (e: TouchEvent) => {
        if (e.touches[0]) {
          const x = (e.touches[0].clientX / window.innerWidth) * 100;
          const y = (e.touches[0].clientY / window.innerHeight) * 100;
          setMousePos({ x, y });
        }
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('touchmove', handleTouchMove, { passive: true });

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchmove', handleTouchMove);
      };
    }
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050507]">
      {/* Dynamic Cursor / Touch Glow */}
      {!reducedMotion && (
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[140px] opacity-25 transition-all duration-700 ease-out pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.5) 0%, rgba(109, 40, 217, 0.2) 50%, transparent 80%)',
            left: `${mousePos.x}%`,
            top: `${mousePos.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
        />
      )}

      {/* Ambient Moving Gradient Blobs */}
      <div
        className={`absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#6D28D9]/20 blur-[150px] ${
          !reducedMotion ? 'animate-pulse duration-10000' : ''
        }`}
      />
      <div
        className={`absolute bottom-[-15%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-[#8B5CF6]/15 blur-[160px] ${
          !reducedMotion ? 'animate-pulse duration-7000' : ''
        }`}
      />
      <div className="absolute top-[40%] right-[15%] w-[35vw] h-[35vw] rounded-full bg-[#A78BFA]/10 blur-[130px]" />

      {/* Cyber Grid Lines Overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(to right, #8B5CF6 1px, transparent 1px), linear-gradient(to bottom, #8B5CF6 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Diagonal Light Beams */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12)_0%,transparent_60%)]" />

      {/* Floating Glowing Particle Dots */}
      {!reducedMotion && (
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-1/4 left-1/5 w-1.5 h-1.5 rounded-full bg-[#A78BFA] shadow-[0_0_10px_#A78BFA] animate-ping duration-3000" />
          <div className="absolute top-2/3 left-3/4 w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_12px_#8B5CF6] animate-pulse duration-4000" />
          <div className="absolute top-1/2 left-1/2 w-1 h-1 rounded-full bg-white shadow-[0_0_8px_white] animate-ping duration-5000" />
          <div className="absolute top-4/5 left-1/3 w-1.5 h-1.5 rounded-full bg-[#6D28D9] shadow-[0_0_10px_#6D28D9] animate-pulse duration-2000" />
        </div>
      )}

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
    </div>
  );
};
