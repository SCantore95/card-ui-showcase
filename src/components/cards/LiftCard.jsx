// src/components/cards/LiftCard.jsx

/**
 * IT: Card con effetto sollevamento. Si sposta verso l'alto, il basso, a sinistra 
 * o a destra in base alla prop `direction`. Il comportamento è identico su desktop (hover) e mobile (active).
 * 
 * EN: Lift Card. Moves up, down, left, or right based on the `direction` prop. 
 * The behavior is identical on desktop (hover) and mobile (active).
 * 
 * @param {string} title       - IT: Titolo della card | EN: Card title
 * @param {string} description - IT: Descrizione breve | EN: Short description
 * @param {string} direction   - IT: Direzione ('up', 'down', 'left', 'right') | EN: Direction
 * @param {string} className   - IT: Classi extra per il contenitore | EN: Extra classes for the container
 */
export default function LiftCard({ title, description, direction = 'up', className = '' }) {
  const directions = {
    // Ora active: segue esattamente la stessa direzione di hover:
    up: 'hover:-translate-y-2 active:-translate-y-2',
    down: 'hover:translate-y-2 active:translate-y-2', 
    left: 'hover:-translate-x-2 active:-translate-x-2',
    right: 'hover:translate-x-2 active:translate-x-2',
  };

  const directionClass = directions[direction] || directions.up;

  return (
    <article 
      className={`
        group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 p-6 shadow-2xl backdrop-blur-md transition-all duration-300 ease-out transform-gpu
        hover:border-slate-600 hover:bg-slate-800/80 hover:shadow-blue-500/10 
        active:border-slate-600 active:bg-slate-800/80 active:shadow-blue-500/10 
        motion-reduce:hover:transform-none motion-reduce:active:transform-none 
        ${directionClass} ${className}
      `}
    >
      {/* Riflesso di luce sulla card */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100" />

      <div className="relative z-10">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 p-2 text-blue-400 ring-1 ring-slate-700 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-500 group-active:bg-blue-600 group-active:text-white group-active:ring-blue-500">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        
        <h3 className="text-lg font-bold text-white transition-colors group-hover:text-blue-400 group-active:text-blue-400">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {description}
        </p>
      </div>
    </article>
  );
}