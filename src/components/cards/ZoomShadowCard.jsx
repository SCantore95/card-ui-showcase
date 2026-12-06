// src/components/cards/ZoomShadowCard.jsx

/**
 * IT: Card con effetto zoom sull'immagine e ombra che si intensifica in hover o tap su mobile.
 * Se viene passata la prop `href`, la card diventa un link cliccabile.
 * 
 * EN: Zoom & Shadow Card. The image zooms in and the shadow intensifies on mouse hover or mobile tap.
 * If the `href` prop is provided, the card becomes a clickable link.
 *
 * @param {string}  image       - IT: URL dell'immagine | EN: Image URL
 * @param {string}  title       - IT: Titolo della card | EN: Card title
 * @param {string}  description - IT: Descrizione breve | EN: Short description
 * @param {string}  href        - IT: Link opzionale: se presente, la card diventa cliccabile | EN: Optional link: if present, the card becomes clickable
 * @param {string}  className   - IT: Classi extra per personalizzare il contenitore | EN: Extra classes to customize the container
 */
export default function ZoomShadowCard({
  image,
  title,
  description,
  href,
  className = '',
}) {
  // IT: Il wrapper diventa un tag <a> se c'è un href, altrimenti resta un <article> semantico
  // EN: The wrapper becomes an <a> tag if href is provided, otherwise it remains a semantic <article>
  const Wrapper = href ? 'a' : 'article';

  return (
    <Wrapper
      {...(href ? { href } : {})}
      className={`
        group block overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 
        hover:shadow-xl active:shadow-xl 
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 
        focus-visible:ring-offset-2 motion-reduce:transition-none ${className}`}
    >
      <div className="overflow-hidden">
        {/* IT: L'immagine fa uno zoom (scale) in hover/active. motion-reduce disattiva l'animazione se richiesto. 
            EN: The image zooms (scale) on hover/active. motion-reduce disables the animation if requested. */}
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="
            h-48 w-full object-cover transition-transform duration-500 ease-out 
            group-hover:scale-105 group-active:scale-105 
            motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-active:scale-100
          "
        />
      </div>
      <div className="p-5">
        <h3 
          className="
            text-lg font-bold text-slate-900 transition-colors duration-300 
            group-hover:text-blue-600 group-active:text-blue-600 
            motion-reduce:transition-none
          "
        >
          {title}
        </h3>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </Wrapper>
  );
}