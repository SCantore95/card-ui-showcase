
/**
 * IT: Card con effetto Neon Glow. Il bordo e l'ombra si illuminano di fucsia 
 * al passaggio del mouse (desktop) o al tocco (mobile). Include un gradiente 
 * di sfondo e un'icona luminosa per un look cyberpunk.
 * 
 * EN: Neon Glow Card. The border and shadow light up in fuchsia on mouse hover 
 * (desktop) or touch (mobile). Features a background gradient and a glowing 
 * icon for a cyberpunk look.
 * 
 * @param {string} title       - IT: Titolo della card | EN: Card title
 * @param {string} description - IT: Descrizione breve | EN: Short description
 * @param {string} icon        - IT: Icona opzionale mostrata in alto | EN: Optional icon displayed at the top
 * @param {string} className   - IT: Classi extra per il contenitore | EN: Extra classes for the container
 */
export default function NeonGlowCard({ title, description, icon, className = '' }) {
  return (
    <article className={`group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-6 transition-all duration-300 hover:border-fuchsia-500 hover:shadow-[0_0_30px_rgba(217,70,239,0.3)] active:border-fuchsia-500 active:shadow-[0_0_30px_rgba(217,70,239,0.3)] motion-reduce:transition-none ${className}`}>
      
      {/* IT: Overlay con gradiente neon | EN: Neon gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 to-cyan-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100 motion-reduce:transition-none" />
      
      <div className="relative z-10">
        {/* IT: Icona con effetto bagliore | EN: Icon with glow effect */}
        {icon && <div className="mb-4 text-3xl drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]">{icon}</div>}
        
        <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-fuchsia-400 group-active:text-fuchsia-400 motion-reduce:transition-none">
          {title}
        </h3>
        
        <p className="mt-2 text-sm text-slate-400 transition-colors duration-300 group-hover:text-slate-300 group-active:text-slate-300 motion-reduce:transition-none">
          {description}
        </p>
      </div>
    </article>
  );
}