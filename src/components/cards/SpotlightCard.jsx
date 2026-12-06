// src/components/cards/SpotlightCard.jsx
import { useState, useRef } from 'react';

export default function SpotlightCard({ title, description, icon, className = '' }) {
  const cardRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Funzione per calcolare la posizione (usata sia da mouse che da touch)
  const updatePosition = (clientX, clientY) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: clientX - rect.left,
      y: clientY - rect.top,
    });
  };

  // --- Eventi Mouse (Desktop) ---
  const handleMouseMove = (e) => {
    updatePosition(e.clientX, e.clientY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // --- Eventi Touch (Mobile) ---
  const handleTouchStart = (e) => {
    setIsHovered(true);
    // Prendiamo il primo dito che tocca lo schermo
    const touch = e.touches[0];
    updatePosition(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e) => {
    const touch = e.touches[0];
    updatePosition(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = () => {
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      // Eventi Mouse
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      // Eventi Touch
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      className={`group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 p-6 transition-colors duration-300 hover:border-slate-700 ${className}`}
    >
      {/* Bagliore radiale. Usiamo isHovered per l'opacità così funziona anche col tocco */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: `radial-gradient(350px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), transparent 80%)`,
        }}
      />

      <div className="relative z-10">
        {icon && <div className="mb-4 text-3xl">{icon}</div>}
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}