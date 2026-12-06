// src/components/cards/GlassCard.jsx

/**
 * Card con effetto Glassmorphism (vetro smerigliato).
 * Necessita di uno sfondo colorato o un'immagine dietro per risaltare.
 */
export default function GlassCard({ title, description, className = '' }) {
  return (
    <article
      className={`relative overflow-hidden rounded-xl border border-white/30 bg-white/20 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-white/30 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 ${className}`}
    >
      {/* Un gradiente di sfondo per far risaltare l'effetto vetro */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-80" />
      
      <h3 className="text-xl font-bold text-white drop-shadow-md">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/90 drop-shadow">
        {description}
      </p>
    </article>
  );
}