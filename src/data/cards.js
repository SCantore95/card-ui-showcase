// src/data/cards.js

import {
  ZoomShadowCard,
  TwistCard,
  RevealTextCard,
  SpotlightCard,
  GlassCard,
  GradientBorderCard,
  NeonGlowCard,
  Flip3DCard,
  LiftCard,
} from '../components/cards';

/**
 * IT: Array di configurazione per la galleria di card. 
 * Separa i dati (titoli, descrizioni, props) dalla logica di presentazione.
 * Ogni oggetto definisce il componente da renderizzare e le props da passargli.
 * 
 * EN: Configuration array for the card gallery. 
 * Separates data (titles, descriptions, props) from presentation logic.
 * Each object defines the component to render and the props to pass to it.
 */
export const cards = [
  {
    id: 'zoom-1',
    component: ZoomShadowCard,
    staticProps: {
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80',
    },
  },
  {
    id: 'twist-1',
    component: TwistCard,
    staticProps: { icon: '✨' },
  },
  {
    id: 'reveal-1',
    component: RevealTextCard,
    staticProps: {
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
      category: 'React',
    },
  },
  {
    id: 'spotlight-1',
    component: SpotlightCard,
    staticProps: { icon: '💡' },
  },
  {
    id: 'glass-1',
    component: GlassCard,
    staticProps: {},
  },
  {
    id: 'gradient-1',
    component: GradientBorderCard,
    staticProps: {},
  },
  {
    id: 'neon-1',
    component: NeonGlowCard,
    staticProps: { icon: '⚡' },
  },
  {
    id: 'flip-1',
    component: Flip3DCard,
    staticProps: {},
  },
  {
    id: 'lift-up-1',
    component: LiftCard,
    staticProps: { direction: 'up' },
  },
  {
    id: 'lift-down-1',
    component: LiftCard,
    staticProps: { direction: 'down' },
  },
  {
    id: 'lift-right-1',
    component: LiftCard,
    staticProps: { direction: 'right' },
  },
  {
    id: 'lift-left-1',
    component: LiftCard,
    staticProps: { direction: 'left' },
  },
];