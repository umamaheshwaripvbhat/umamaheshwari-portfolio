import React from 'react';

export const StudioBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Radial-masked Architectural Grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-90" />

      {/* Subtle Tactile Film Grain */}
      <div className="absolute inset-0 bg-studio-noise opacity-[0.025] mix-blend-overlay" />

      {/* Controlled Top-Right Studio Key Light */}
      <div
        className="absolute -top-[18%] right-[5%] w-[52vw] h-[52vw] max-w-[780px] max-h-[780px] rounded-full blur-[140px] transition-colors duration-500"
        style={{
          background: 'radial-gradient(circle, var(--ambient-light-1) 0%, transparent 70%)',
        }}
      />

      {/* Controlled Bottom-Left Studio Fill Light */}
      <div
        className="absolute -bottom-[20%] -left-[8%] w-[48vw] h-[48vw] max-w-[700px] max-h-[700px] rounded-full blur-[150px] transition-colors duration-500"
        style={{
          background: 'radial-gradient(circle, var(--ambient-light-2) 0%, transparent 70%)',
        }}
      />
    </div>
  );
};
