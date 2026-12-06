// src/components/cards/SpotlightCard.jsx

import { SpotlightCard as Spotlight } from 'spotlight-card';

/**
 * Card con effetto "spotlight": un bagliore radiale segue il cursore del mouse.
 *
 * @param {string} title       - Titolo della card
 * @param {string} description - Descrizione breve
 * @param {React.ReactNode} icon - Icona opzionale in alto
 * @param {string} glowColor   - Colore del bagliore (es. "rgba(59,130,246,0.15)")
 * @param {string} className   - Classi extra per personalizzare il contenitore
 */
export default function SpotlightCard({
  title,
  description,
  icon,
  glowColor = 'rgba(59, 130, 246, 0.18)',
  className = '',
}) {
  return (
    <Spotlight
      color={glowColor}
      className={`block rounded-xl border border-slate-800 bg-slate-900 p-6 transition-colors duration-300 hover:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 ${className}`}
    >
      {icon && <div className="mb-4 text-3xl">{icon}</div>}
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        {description}
      </p>
    </Spotlight>
  );
}