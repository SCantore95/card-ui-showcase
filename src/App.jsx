import { cards } from './data/cards';

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <h1 className="mb-10 text-center text-4xl font-bold text-slate-900">
        Card UI Showcase
      </h1>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ id, component: CardComponent, props }) => (
          <CardComponent key={id} {...props} />
        ))}
      </div>
    </main>
  );
}