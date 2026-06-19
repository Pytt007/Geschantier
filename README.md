# ChronoChantier — ERP BTP Côte d'Ivoire

> ERP web/mobile léger pour les PME du BTP en Afrique de l'Ouest 🏗️

[![Made with React](https://img.shields.io/badge/Made%20with-React-61dafb?logo=react)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6.x-646cff?logo=vite)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-CDN-06b6d4?logo=tailwindcss)](https://tailwindcss.com)

---

## 📋 Fonctionnalités

| Module | Description |
|---|---|
| 🏠 **Dashboard** | KPIs animés, activité récente, mini-cartes projets |
| 🏗️ **Projets** | Gestion complète des chantiers avec galerie photos |
| 📅 **Planning** | Gantt et calendrier des tâches |
| 📄 **Devis & BOQ** | Éditeur de devis inline avec calcul TVA (18% UEMOA) |
| 💰 **Finance** | Suivi des recettes/dépenses et facturation |
| 🤖 **Assistant IA** | Chat spécialisé BTP : rapports, estimations, contrats |
| 👥 **Portail Client** | Suivi projet, jalons et factures pour les clients |
| 👷 **Équipes & Membres** | Gestion des équipes et affectations |
| ⏱️ **Pointage** | Suivi de présence des ouvriers |
| 🔧 **Matériel** | Inventaire et suivi des engins/équipements |
| 🏭 **Fournisseurs** | Annuaire et gestion des sous-traitants |
| 📊 **Rapports** | Génération de rapports quotidiens |

## 🎨 Design

- **Dark/Light mode** automatique
- Animations riches : staggered entries, progress bars, compteurs animés
- PWA-ready (responsive mobile avec navbar bottom)
- Données localisées Côte d'Ivoire : FCFA, TVA 18% UEMOA

## 🚀 Lancement

```bash
npm install
npm run dev
```

Ouvre : http://localhost:3000/

## 🛠️ Stack

- **Frontend** : React 18 + TypeScript
- **Build** : Vite 6
- **Styling** : TailwindCSS (CDN) + CSS Animations custom
- **Charts** : Canvas API (custom LineChart + DoughnutChart)
- **Icons** : Heroicons (SVG inline)

## 📁 Structure

```
src/
├── components/     # Composants réutilisables (Sidebar, Header, Modals...)
├── pages/          # Pages de l'application
├── contexts/       # React Contexts (Toast, Confirmation)
├── types.ts        # Types TypeScript
└── constants.ts    # Données mock initiales
```

## 🌍 Contexte

Conçu pour les PME du BTP en **Côte d'Ivoire** et en **Afrique de l'Ouest** :
- Prix en **FCFA**
- TVA **18%** (UEMOA)
- Projets de référence ivoiriens
- Interface en **français**

---

*Développé avec ❤️ — ChronoChantier ERP BTP*
