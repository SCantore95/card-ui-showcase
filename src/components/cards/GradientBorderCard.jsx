/**
 * IT: Card con effetto bordo sfumato. Il bordo e il titolo si illuminano con un 
 * gradiente multicolore al passaggio del mouse (desktop) o al tocco (mobile).
 * 
 * EN: Gradient Border Card. The border and title light up with a multicolor 
 * gradient on mouse hover (desktop) or touch (mobile).
 * 
 * @param {string} title       - IT: Titolo della card | EN: Card title
 * @param {string} description - IT: Descrizione breve | EN: Short description
 * @param {string} className   - IT: Classi extra per il contenitore | EN: Extra classes for the container
 */

export default function GradientBorderCard({ title, description, className = '' }) {
  return (
    <div className={`group relative rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-[1px] transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] active:shadow-[0_0_20px_rgba(168,85,247,0.4)] motion-reduce:transition-none ${className}`}>
      
      <article className="flex h-full flex-col justify-center rounded-xl bg-slate-950 p-6">
        
        <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-pink-400 group-active:text-transparent group-active:bg-clip-text group-active:bg-gradient-to-r group-active:from-blue-400 group-active:to-pink-400 motion-reduce:transition-none">
          {title}
        </h3>
        
        <p className="mt-2 text-sm text-slate-400">
          {description}
        </p>
      </article>
    </div>
  );
}