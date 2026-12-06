
/**
 * IT: Card con effetto Glassmorphism (vetro smerigliato). L'effetto vetro risalta 
 * al meglio se c'è uno sfondo colorato o un'immagine dietro la card.
 * Reagisce al passaggio del mouse (desktop) e al tocco (mobile).
 * 
 * EN: Glassmorphism (frosted glass) Card. The glass effect stands out best 
 * when there is a colorful background or an image behind the card. 
 * Reacts to mouse hover (desktop) and touch (mobile).
 * 
 * @param {string} title       - IT: Titolo della card | EN: Card title
 * @param {string} description - IT: Descrizione breve | EN: Short description
 * @param {string} className   - IT: Classi extra per il contenitore | EN: Extra classes for the container
 */
export default function GlassCard({ title, description, className = '' }) {
  return (
    <article
     className={`
        relative overflow-hidden rounded-xl border border-white/30 bg-white/20 p-6 shadow-lg backdrop-blur-md transition-all duration-300 
        hover:bg-white/30 hover:shadow-xl active:bg-white/30 active:shadow-xl 
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 
        motion-reduce:transition-none ${className}
      `}
    >
      {/* IT: Gradiente di sfondo per far risaltare l'effetto vetro | EN: Background gradient to make the glass effect stand out */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-80" />
      <h3 className="text-xl font-bold text-white drop-shadow-md">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/90 drop-shadow">
        {description}
      </p>
    </article>
  );
}