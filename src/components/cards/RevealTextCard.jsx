
/**
 * Card con pannello di testo che sale dal basso in hover.
 * Il pannello mantiene un leggero effetto vetro tramite backdrop-blur.
 *
 * @param {string} image       - URL dell'immagine di sfondo
 * @param {string} title       - Titolo rivelato in hover
 * @param {string} revealText  - Testo rivelato in hover
 * @param {string} category    - Categoria opzionale (es. "Design", "React")
 * @param {string} className   - Classi extra per personalizzare il contenitore
 */
export default function RevealTextCard({
  image,
  title,
  revealText,
  category,
  className = '',
}) {
  return (
    <article
      className={`group relative h-72 overflow-hidden rounded-xl shadow-md transition-shadow duration-300 hover:shadow-xl focus-within:shadow-xl ${className}`}
    >
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />

      {/* Overlay con gradiente per garantire leggibilità del testo */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      {/* Badge categoria in alto */}
      {category && (
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur-sm">
          {category}
        </span>
      )}

      {/* Pannello di testo che sale dal basso */}
      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-black/60 p-5 text-white backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-y-0 group-focus-within:translate-y-0 motion-reduce:translate-y-0 motion-reduce:transition-none">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-200">
          {revealText}
        </p>
      </div>
    </article>
  );
}