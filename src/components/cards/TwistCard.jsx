
/**
 * Card con effetto "twist": leggera rotazione 3D e ingrandimento in hover.
 *
 * @param {string} title       - Titolo della card
 * @param {string} description - Descrizione breve
 * @param {React.ReactNode} icon - Icona opzionale mostrata in alto
 * @param {string} className   - Classi extra per personalizzare il contenitore
 */
export default function TwistCard({
  title,
  description,
  icon,
  className = '',
}) {
  return (
    <article
      className={`rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-white shadow-lg transition-all duration-500 ease-out hover:-rotate-3 hover:scale-[1.03] hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:rotate-0 motion-reduce:hover:scale-100 ${className}`}
    >
      {icon && <div className="mb-4 text-3xl">{icon}</div>}
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        {description}
      </p>
    </article>
  );
}