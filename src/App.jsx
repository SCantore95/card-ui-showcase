// src/App.jsx
import { useState } from 'react';
import CardContainer from './components/CardContainer';
import { cards } from './data/cards';

import itTranslations from './assets/lan/it.json';
import enTranslations from './assets/lan/en.json';

export default function App() {
  const [lang, setLang] = useState('it');
  const t = lang === 'it' ? itTranslations : enTranslations;

  const toggleLanguage = () => {
    setLang((prevLang) => (prevLang === 'it' ? 'en' : 'it'));
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#09090b] px-4 py-20 text-slate-200">
      
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(to_bottom,#ffffff14_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        
        <div className="mb-16 text-center relative">
          
          <div className="absolute right-0 top-0 hidden sm:block">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-sm font-semibold text-slate-300 backdrop-blur-sm transition-all hover:border-slate-500 hover:bg-slate-700 hover:text-white"
            >
              <span>🌍</span> {t.header.switchLang}
            </button>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Card UI <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Showcase</span>
          </h1>
          <p className="mt-4 text-lg text-slate-400">
            {t.header.subtitle}
          </p>

          <div className="mt-6 flex justify-center sm:hidden">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-sm font-semibold text-slate-300 backdrop-blur-sm transition-all hover:border-slate-500 hover:bg-slate-700 hover:text-white"
            >
              <span>🌍</span> {t.header.switchLang}
            </button>
          </div>
        </div>

        <CardContainer>
          {cards.map(({ id, component: CardComponent, staticProps }) => {
            // Uniamo i dati statici (immagini, direzioni) con i testi tradotti
            const translatedProps = t.cards[id] || {};
            
            return (
              <CardComponent 
                key={id} 
                {...staticProps} 
                {...translatedProps} 
              />
            );
          })}
        </CardContainer>
        
      </div>
    </main>
  );
}