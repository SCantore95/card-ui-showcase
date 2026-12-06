// src/components/cards/RevealTextCard.jsx
import { useState } from 'react';

/**
 * IT: Card con pannello di testo che sale dal basso in hover (o al tap su mobile).
 * Il pannello mantiene un leggero effetto vetro tramite backdrop-blur e l'immagine
 * fa uno zoom per dare risalto. Include il supporto per l'accessibilità da tastiera.
 * 
 * EN: Reveal Text Card. A text panel slides up from the bottom on hover (or tap on mobile).
 * The panel keeps a subtle frosted glass effect using backdrop-blur, and the image
 * zooms in to stand out. Includes keyboard accessibility support.
 *
 * @param {string} image       - IT: URL dell'immagine di sfondo | EN: Background image URL
 * @param {string} title       - IT: Titolo rivelato in hover | EN: Title revealed on hover/tap
 * @param {string} revealText  - IT: Testo rivelato in hover | EN: Text revealed on hover/tap
 * @param {string} category    - IT: Categoria opzionale (es. "Design", "React") | EN: Optional category
 * @param {string} className   - IT: Classi extra per personalizzare il contenitore | EN: Extra classes for the container
 */
export default function RevealTextCard({
  image,
  title,
  revealText,
  category,
  className = '',
}) {
  // IT: Stato per gestire l'apertura del pannello su mobile (e al click su desktop)
  // EN: State to manage panel opening on mobile (and click on desktop)
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <article
      onClick={handleToggle}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleToggle();
        }
      }}
      role="button"
      aria-expanded={isOpen}
      className={`
        group relative h-72 cursor-pointer overflow-hidden rounded-xl shadow-md transition-shadow duration-300 
        hover:shadow-xl active:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 
        focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${className}
      `}
    >
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="
          h-full w-full object-cover transition-transform duration-700 ease-out 
          group-hover:scale-105 group-active:scale-105 
          motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-active:scale-100
        "
      />

      {/* IT: Overlay con gradiente per garantire leggibilità del testo 
          EN: Gradient overlay to ensure text readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      {/* IT: Badge categoria in alto | EN: Category badge at the top */}
      {category && (
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur-sm">
          {category}
        </span>
      )}

      {/* IT: Pannello di testo che sale dal basso 
          EN: Text panel sliding up from the bottom */}
      <div 
        className={`
          absolute inset-x-0 bottom-0 bg-black/60 p-5 text-white backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] 
          group-hover:translate-y-0 
          ${isOpen ? 'translate-y-0' : 'translate-y-full'} 
          motion-reduce:translate-y-0 motion-reduce:transition-none
        `}
      >
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-200">
          {revealText}
        </p>
      </div>
    </article>
  );
}