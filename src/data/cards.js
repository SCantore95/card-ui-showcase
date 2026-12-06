// src/data/cards.js

import {
  ZoomShadowCard,
  TwistCard,
  RevealTextCard,
  SpotlightCard,
  GlassCard, 
} from '../components/cards';

export const cards = [
  {
    id: 'zoom-1',
    component: ZoomShadowCard,
    props: {
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80',
      title: 'Zoom & Shadow',
      description: 'Effetto classico: zoom sull\'immagine e ombra che si intensifica.',
    },
  },
  {
    id: 'twist-1',
    component: TwistCard,
    props: {
      icon: '✨',
      title: 'Twist 3D',
      description: 'Rotazione 3D e ingrandimento per un contenuto che spicca.',
    },
  },
  {
    id: 'reveal-1',
    component: RevealTextCard,
    props: {
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
      title: 'Reveal Text',
      description: 'Il pannello di testo sale dal basso con effetto vetro.',
      category: 'React',
    },
  },
  {
    id: 'spotlight-1',
    component: SpotlightCard,
    props: {
      icon: '💡',
      title: 'Spotlight',
      description: 'Un bagliore radiale segue il cursore del mouse.',
    },
  },
   {
    id: 'glass-1',
    component: GlassCard,
    props: {
      title: 'Glassmorphism',
      description: 'Un effetto vetro moderno con backdrop-blur e gradienti vivaci.',
    },
  },
];