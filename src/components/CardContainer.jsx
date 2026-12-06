
/**
 * IT: Componente wrapper per la griglia. Gestisce il layout responsive 
 * (1 colonna su mobile, 2 su tablet, 3 su desktop) e lo spazio tra le card.
 * 
 * EN: Grid wrapper component. Handles the responsive layout 
 * (1 column on mobile, 2 on tablet, 3 on desktop) and the gap between cards.
 * 
 * @param {React.ReactNode} children - IT: Le card da visualizzare | EN: The cards to display
 */
export default function CardContainer({ children }) {
  return (
    // IT: Qui gestiamo la griglia responsive e lo spazio tra le card
    // EN: Here we manage the responsive grid and the gap between cards
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  );
}