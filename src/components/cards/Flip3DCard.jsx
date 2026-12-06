import { useState } from 'react';

/**
 * IT: Card con effetto Flip 3D. 
 *  al passaggio del mouse o al click del dito si gira 
 *  per mostrare il conentunto del retro.
 * 
 * EN: 3D Flip Card. It flips on mouse hover or finger tap 
 * to reveal the content on the back.
 * @param {string} title     - IT: Titolo della card | EN: Card title
 * @param {string} frontText - IT: Testo mostrato sul fronte | EN: Text shown on the front
 * @param {string} backText  - IT: Testo mostrato sul retro | EN: Text shown on the back
 * @param {string} className - IT: Classi extra per il contenitore | EN: Extra classes for the container
 */

export default function Flip3DCard({ title, frontText, backText, className = '' }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleToggle = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div 
      className={`group h-64 w-full [perspective:1000px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${className}`}
      onClick={handleToggle}
      // Accessibilità: permette di girare la card anche con la tastiera (Invio o Spazio)
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleToggle();
        }
      }}
      role="button"
      aria-pressed={isFlipped}
    >
      <div 
        className={`
          relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] 
          group-hover:[transform:rotateY(180deg)]
          ${isFlipped ? '[transform:rotateY(180deg)]' : ''}
        `}
      >
        
        {/* Fronte */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-indigo-600 p-6 text-white [backface-visibility:hidden]">
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="mt-2 text-sm text-indigo-200">{frontText}</p>
          <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Clicca o passa il mouse
          </span>
        </div>

        {/* Retro */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-slate-900 p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="text-center text-sm text-slate-300">{backText}</p>
        </div>

      </div>
    </div>
  );
}