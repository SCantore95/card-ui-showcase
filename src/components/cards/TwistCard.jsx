// src/components/cards/TwistCard.jsx

/**
 * IT: Card con effetto "twist". Applica una leggera rotazione 3D e un ingrandimento 
 * al passaggio del mouse (desktop) o al tocco (mobile). Rispetta le preferenze 
 * di sistema per la riduzione del movimento.
 * 
 * EN: Twist Card. Applies a slight 3D rotation and zoom on mouse hover (desktop) 
 * or touch (mobile). Respects system preferences for reduced motion.
 *
 * @param {string} title          - IT: Titolo della card | EN: Card title
 * @param {string} description    - IT: Descrizione breve | EN: Short description
 * @param {React.ReactNode} icon  - IT: Icona opzionale mostrata in alto | EN: Optional icon displayed at the top
 * @param {string} className      - IT: Classi extra per personalizzare il contenitore | EN: Extra classes for the container
 */
export default function TwistCard({
  title,
  description,
  icon,
  className = '',
}) {
  return (
    <article
      className={`
        rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-white shadow-lg 
        transition-all duration-500 ease-out 
        hover:-rotate-3 hover:scale-[1.03] hover:shadow-2xl 
        active:-rotate-3 active:scale-[1.03] active:shadow-2xl 
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 
        motion-reduce:transition-none 
        motion-reduce:hover:rotate-0 motion-reduce:hover:scale-100 
        motion-reduce:active:rotate-0 motion-reduce:active:scale-100 
        ${className}
      `}
    >
      {/* IT: Icona opzionale | EN: Optional icon */}
      {icon && <div className="mb-4 text-3xl">{icon}</div>}
      
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        {description}
      </p>
    </article>
  );
}