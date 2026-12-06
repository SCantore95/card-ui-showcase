// src/components/cards/SpotlightCard.jsx
import { useState, useRef } from 'react';

/**
 * IT: Card con effetto Spotlight. Un bagliore radiale segue il cursore del mouse 
 * (desktop) o il dito (mobile). Utilizza gli hook nativi di React (`useState`, `useRef`) 
 * per tracciare la posizione esatta in tempo reale.
 * 
 * EN: Spotlight Card. A radial glow follows the mouse cursor (desktop) or the finger 
 * (mobile). Uses native React hooks (`useState`, `useRef`) to track the exact position 
 * in real time.
 * 
 * @param {string} title       - IT: Titolo della card | EN: Card title
 * @param {string} description - IT: Descrizione breve | EN: Short description
 * @param {string} icon        - IT: Icona opzionale mostrata in alto | EN: Optional icon displayed at the top
 * @param {string} className   - IT: Classi extra per il contenitore | EN: Extra classes for the container
 */
export default function SpotlightCard({ title, description, icon, className = '' }) {
  const cardRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // IT: Funzione per calcolare la posizione (usata sia da mouse che da touch)
  // EN: Function to calculate position (used by both mouse and touch)
  const updatePosition = (clientX, clientY) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: clientX - rect.left,
      y: clientY - rect.top,
    });
  };

  // --- IT: Eventi Mouse (Desktop) | EN: Mouse Events (Desktop) ---
  const handleMouseMove = (e) => {
    updatePosition(e.clientX, e.clientY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // --- IT: Eventi Touch (Mobile) | EN: Touch Events (Mobile) ---
  const handleTouchStart = (e) => {
    setIsHovered(true);
    // IT: Prendiamo il primo dito che tocca lo schermo
    // EN: Take the first finger touching the screen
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
      // IT: Eventi Mouse | EN: Mouse Events
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      // IT: Eventi Touch | EN: Touch Events
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      className={`group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 p-6 transition-colors duration-300 hover:border-slate-700 ${className}`}
    >
      {/* IT: Bagliore radiale. Usiamo isHovered per l'opacità così funziona anche col tocco. 
          EN: Radial glow. We use isHovered for opacity so it works with touch too. */}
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