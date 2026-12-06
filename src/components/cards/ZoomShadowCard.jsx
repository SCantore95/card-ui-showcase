
/**
 * Card con effetto zoom sull'immagine e ombra che si intensifica in hover.
 *
 * @param {string}  image       - URL dell'immagine
 * @param {string}  title       - Titolo della card
 * @param {string}  description - Descrizione breve
 * @param {string}  href        - Link opzionale: se presente, la card diventa cliccabile
 * @param {string}  className   - Classi extra per personalizzare il contenitore
 */
export default function ZoomShadowCard({
  image,
  title,
  description,
  href,
  className = '',
}) {
  const Wrapper = href ? 'a' : 'article';

  return (
    <Wrapper
      {...(href ? { href } : {})}
      className={`group block overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 motion-reduce:transition-none ${className}`}
    >
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-48 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900 transition-colors duration-300 group-hover:text-blue-600 motion-reduce:transition-none">
          {title}
        </h3>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </Wrapper>
  );
}