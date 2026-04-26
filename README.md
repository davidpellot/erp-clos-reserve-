# ERP Vignoble — Holding Clos Réservé

Maquette interactive Next.js de l'ERP des cinq domaines viticoles : **Maison Viallet, Les Fils de René Quenard, Bouvet, Les Rocailles, Perrier**.

Deux écrans clés sont intégrés :
- **Dashboard** (`/`) — pilotage groupe avec sélecteur de domaine, KPI, charts, alertes
- **DRM Quenard mars 2026** (`/drm`) — déclaration récapitulative mensuelle avec réconciliation et validation

## Démarrage rapide

Prérequis : **Node.js 18 ou plus**. Vérifie avec `node -v`. Si tu n'as pas Node, installe-le depuis [nodejs.org](https://nodejs.org/).

Ouvre un terminal dans le dossier du projet, puis :

```bash
# 1. Installer les dépendances (une seule fois, prend ~2 min)
npm install

# 2. Lancer le serveur de développement
npm run dev
```

Ouvre ensuite **http://localhost:3000** dans ton navigateur.

Le dashboard s'affiche en premier. Clique sur le domaine **Quenard** dans le sélecteur en haut, puis sur le bouton **"Voir Quenard"** (ou directement sur la ligne Quenard dans le tableau des DRM, ou le bouton **"Générer DRM"** en haut à droite) pour atterrir sur l'écran DRM détaillé.

Pour revenir au dashboard, clique sur le logo Mountain ou sur **"Clos Réservé"** dans le breadcrumb en haut.

## Structure du projet

```
erp-clos-reserve/
├── package.json              # dépendances et scripts
├── next.config.js            # config Next.js
├── tailwind.config.js        # config Tailwind
├── postcss.config.js         # config PostCSS
├── jsconfig.json             # alias d'import @/*
├── README.md                 # ce fichier
├── public/                   # assets statiques (vide pour l'instant)
└── src/
    └── app/
        ├── layout.jsx        # layout racine + chargement polices Google
        ├── globals.css       # CSS global Tailwind
        ├── page.jsx          # 📊 dashboard Clos Réservé
        └── drm/
            └── page.jsx      # 📄 écran DRM Quenard
```

## Stack

- **Next.js 14** — App Router, mode production-ready
- **React 18** — composants client (`'use client'`)
- **Tailwind CSS 3** — utilitaires de layout (couleurs et fonts custom en inline styles)
- **Recharts** — graphiques (AreaChart, BarChart, PieChart)
- **Lucide React** — icônes
- **Google Fonts** — Fraunces (display) + Manrope (body) + JetBrains Mono (mono)

## Charte graphique

Direction esthétique « luxe éditorial alpin », cohérente avec les projets ALTITUDE et la collection Sentinelles des Alpes.

| Couleur | Hex | Usage |
|---|---|---|
| Encre nuit | `#0E1620` | Fond principal |
| Encre profonde | `#0A1018` | Header, footer, zones de focus |
| Carte | `#161F2B` | Cartes et conteneurs |
| Crème | `#EFE5D0` | Texte principal |
| Or vieilli | `#C9A961` | Accent Maison Viallet, CTA, accents |
| Cuivre | `#B07A4A` | Accent Quenard, sorties fiscales |
| Sage | `#7A8B6F` | Accent Bouvet, entrées fiscales, états positifs |
| Bourgogne | `#9C3D3D` | Accent Rocailles, alertes, écarts négatifs |
| Acier | `#5C7088` | Accent Perrier, états neutres |

## Personnaliser les données

Toutes les données sont en mock dans les deux pages. Pour les modifier :

- **Dashboard** : `src/app/page.jsx`, constantes `KPI_BY_DOMAINE`, `STOCK_VRAC_12M`, `CA_PAR_DOMAINE`, `REPARTITION_AOP`, `DRM_STATUT`, `ACTIVITE`, `ALERTES`
- **DRM** : `src/app/drm/page.jsx`, constantes `DRM`, `STOCK_RECAP`, `LIGNES`, `DAE_EMIS`, `CRD`, `PERTES`

## Étapes suivantes

Une fois la maquette validée avec Guy, les prochaines étapes techniques sont :

1. **Brancher Supabase** : créer le projet sur [supabase.com](https://supabase.com), exécuter le script SQL fourni séparément (modèle de données holding + 5 domaines + cave + DRM), remplacer les constantes mock par des appels SupabaseClient
2. **Authentification** : Supabase Auth avec magic link, créer les profils utilisateurs Quenard / Bouvet / etc. avec leurs rôles
3. **RLS** : activer les politiques Row Level Security pour cloisonner par domaine
4. **Déploiement** : push sur GitHub puis import dans Vercel (déploiement automatique en 2 minutes)
5. **Mobile-first chai** : créer les écrans de saisie d'opération cave (soutirage, sulfitage, mise) optimisés tablette
6. **Génération DRM** : Edge Function Supabase mensuelle qui consolide les `mouvement_fiscal` et exporte au format ProDouane

## Déploiement sur Vercel

```bash
# Initialiser un dépôt git
git init
git add .
git commit -m "Initial commit — ERP Clos Réservé v1"

# Créer un repo sur github.com puis :
git remote add origin https://github.com/<ton-compte>/erp-clos-reserve.git
git push -u origin main
```

Va sur [vercel.com](https://vercel.com) → Import Project → sélectionne le repo. Vercel détecte automatiquement Next.js. Premier déploiement en 2 minutes, URL en `.vercel.app` partagée immédiatement à Guy.

## Commandes utiles

```bash
npm run dev      # serveur de développement (hot-reload)
npm run build    # build de production
npm start        # lancer le build en local
npm run lint     # vérifier le code
```

## Crédits

Maquette préparée pour la holding Clos Réservé · avril 2026
