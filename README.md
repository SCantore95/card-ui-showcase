# 🎴 Card UI Showcase

![Anteprima del progetto](./public/preview.png)

[🇮🇹 Italiano](#-italiano) | [🇬🇧 English](#-english)

**🔗 Live Demo:** [https://card-ui-showcase.vercel.app/](https://card-ui-showcase.vercel.app/)

---

## 🎯 Obiettivo del Progetto / Project Objective

### 🇮🇹 Italiano
**L'obiettivo di "Card UI Showcase"** è duplice: creare elementi di interfaccia riutilizzabili e per esplorare le potenzialità avanzate di **React 19** in combinazione con **Tailwind CSS 4**.

Il progetto si concretizza nel voler gestire l'interattività e l'esperienza utente (UX) in scenari diversi, analizzando e seguendo la seguente architettura:

1. **Architettura e Clean Code**: Separazione dei dati (`data/cards.js`) dalla logica di presentazione tramite il pattern "Data-Driven UI" per un codice scalabile.
2. **Animazioni**: Oltre a un layout standard, implementare effetti: transizioni 3D, gradienti animati, effetti vetro e bagliori radiali tracciati tramite il mouse.
3. **Mobile-First & Cross-Device UX**: Risoluzione della sfida del "mancato hover" sui dispositivi touch. Tutte le card sono ottimizzate per reagire al tocco (`active` o `useState`), garantendo un'esperienza identica a quella desktop.
4. **Accessibilità**: Integrazione di best practice come la navigazione da tastiera (`tabIndex`) e il rispetto delle preferenze di sistema (`prefers-reduced-motion`).

L'obiettivo finale per me è nel voler realizzare semplici elementi UI in componenti interattivi, performanti e capaci di adattarsi sia su desktop che mobile.

---

### 🇬🇧 English
**The objective of "Card UI Showcase"** is twofold: to create reusable UI elements and to explore the advanced capabilities of **React 19** combined with **Tailwind CSS 4**.

The project focuses on managing interactivity and user experience (UX) across different scenarios by analyzing and following this architecture:

1. **Architecture and Clean Code**: Separating data (`data/cards.js`) from presentation logic using the "Data-Driven UI" pattern for a scalable codebase.
2. **Animations**: Going beyond standard layouts by implementing 3D transitions, animated gradients, frosted glass effects, and mouse-tracked radial glows.
3. **Mobile-First & Cross-Device UX**: Solving the "lack of hover" challenge on touch devices. All cards are optimized to react to touch (`active` or `useState`), ensuring an identical experience to desktop.
4. **Accessibility**: Integrating best practices like keyboard navigation (`tabIndex`) and respecting system preferences (`prefers-reduced-motion`).

My ultimate goal is to transform simple UI elements into interactive, performant components that adapt seamlessly to both desktop and mobile.

---

## 🇮🇹 Italiano

Una Single Page Application (SPA) sviluppata con **React 19** e **Tailwind CSS 4**, che raccoglie una collezione di componenti Card interattivi, moderni e completamente responsive. 

Il progetto nasce come vetrina tecnica per esplorare le potenzialità delle animazioni CSS, delle transizioni 3D e delle interazioni al tocco (touch) su dispositivi mobili, mantenendo un design cinematografico e d'impatto.

### ✨ Caratteristiche del Progetto
- **11+ Effetti Card Diversi**: Dallo zoom classico (`ZoomShadowCard`) a effetti avanzati come rotazioni 3D (`Flip3DCard`, `TwistCard`), bagliori radiali (`SpotlightCard`), bordi animati (`GradientBorderCard`) e Glassmorphism (`GlassCard`).
- **Mobile-Ready (UX)**: Tutte le animazioni progettate per il desktop (`hover`) sono state adattate per funzionare sui dispositivi touch (`active` o tramite gestione dello stato con `useState`), garantendo un'esperienza utente ottimale su smartphone e tablet.
- **Design Cinematografico**: Interfaccia scura (Dark Mode) con sfondi a griglia, luci soffuse (glow) e pannelli in vetro smerigliato.
- **Zero Librerie di Animazione Esterne**: Gli effetti sono stati realizzati interamente con Tailwind CSS e gli Hook nativi di React (`useState`, `useRef`).
- **Accessibilità**: Supporto per la navigazione da tastiera (`tabIndex`, `onKeyDown`) e rispetto delle preferenze di sistema per la riduzione del movimento (`prefers-reduced-motion`).

---

## 🇬🇧 English

A Single Page Application (SPA) built with **React 19** and **Tailwind CSS 4**, featuring a collection of interactive, modern, and fully responsive Card components.

This project serves as a technical showcase to explore the potential of CSS animations, 3D transitions, and touch interactions on mobile devices, while maintaining a cinematic and high-impact design.

### ✨ Features
- **11+ Different Card Effects**: From classic zoom (`ZoomShadowCard`) to advanced effects like 3D rotations (`Flip3DCard`, `TwistCard`), radial glows (`SpotlightCard`), animated borders (`GradientBorderCard`), and Glassmorphism (`GlassCard`).
- **Mobile-Ready (UX)**: All desktop-designed animations (`hover`) have been adapted to work on touch devices (`active` or via React state management with `useState`), ensuring an optimal user experience on smartphones and tablets.
- **Cinematic Design**: Dark Mode interface with grid backgrounds, soft glows, and frosted glass panels.
- **Zero External Animation Libraries**: All effects are built entirely with Tailwind CSS and native React Hooks (`useState`, `useRef`).
- **Accessibility**: Keyboard navigation support (`tabIndex`, `onKeyDown`) and respect for system preferences for reduced motion (`prefers-reduced-motion`).

---

## 🛠 Tech Stack & Librerie / Libraries

*Qui sotto le dipendenze installate estratte dal file `package.json`.*
*Below are the installed dependencies extracted from `package.json`.*

**Core:**
- `react@19.3.1` & `react-dom@19.3.1`
- `vite@8.4.1`

**Styling:**
- `tailwindcss@4.3.5` & `@tailwindcss/vite@4.3.5`

**Build Tooling & Compilation:**
- `@vitejs/plugin-react@6.3.1`
- `@babel/core@7.29.17`, `@rolldown/plugin-babel@0.3.2`, `babel-plugin-react-compiler@1.0.0` *(for automatic performance optimization)*

**Linting:**
- `oxlint@1.96.0`

---

## 📂 Project Structure / Struttura del Progetto

```text
src/
├── assets/
├── components/
│   ├── cards/                  # Individual Card components
│   │   ├── Flip3DCard.jsx
│   │   ├── GlassCard.jsx
│   │   ├── GradientBorderCard.jsx
│   │   ├── index.js            # Barrel export
│   │   ├── LiftCard.jsx
│   │   ├── NeonGlowCard.jsx
│   │   ├── RevealTextCard.jsx
│   │   ├── SpotlightCard.jsx
│   │   ├── TwistCard.jsx
│   │   └── ZoomShadowCard.jsx
│   └── CardContainer.jsx       # Responsive grid wrapper
├── data/
│   └── cards.js                # Card data (titles, descriptions, props)
├── App.jsx                     # Main layout and background
├── index.css                   # Tailwind configuration
└── main.jsx                    # Entry point
