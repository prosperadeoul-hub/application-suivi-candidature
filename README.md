# Job Tracker - Application de Suivi de Candidatures

Job Tracker est une application Web moderne de type SaaS conçue pour aider les développeurs (et autres professionnels) à suivre et gérer efficacement leurs candidatures à des offres d'emploi.

## Fonctionnalités Principales

- **Tableau de Bord (Dashboard)** : Vue d'ensemble de l'état de vos recherches d'emploi (statistiques clés : total, entretiens, refus, acceptations).
- **Visualisation des Données** : Graphiques interactifs (répartition des statuts et évolution des candidatures dans le temps) grâce à Recharts.
- **Gestion des Candidatures** : Ajouter, modifier et supprimer des candidatures avec des détails précis (entreprise, poste, date, statut, lieu, notes).
- **Filtrage et Recherche** : Recherche en temps réel par entreprise ou par poste, et filtrage par statut de candidature.
- **Sauvegarde Locale** : Les données sont automatiquement sauvegardées de manière persistante dans le navigateur (`localStorage`), garantissant la confidentialité et l'accès rapide sans base de données externe.
- **Interface Moderne** : Design professionnel, minimaliste, respectueux des standards UI/UX actuels (sans dégradés, couleurs solides, police Inter).

## Stack Technique

- **Framework** : [React 19](https://react.dev/)
- **Outil de Build** : [Vite](https://vitejs.dev/)
- **Routage** : `react-router-dom`
- **Graphiques** : `recharts`
- **Icônes** : `lucide-react`
- **Gestion des dates** : `date-fns`
- **Génération d'IDs** : `uuid`
- **Style** : CSS personnalisé (variables CSS, flexbox/grid)

## Installation & Lancement

1. **Cloner le projet** ou récupérer les sources.
2. **Naviguer dans le répertoire du projet** :
   ```bash
   cd job-tracker
   ```
3. **Installer les dépendances** :
   ```bash
   npm install
   ```
4. **Démarrer le serveur de développement** :
   ```bash
   npm run dev
   ```
   L'application sera accessible (généralement) à l'adresse `http://localhost:5173/`.

5. **Créer le build de production** :
   ```bash
   npm run build
   ```

## Structure du Projet

```
job-tracker/
├── src/
│   ├── components/      # Composants UI (Navbar, JobCard, JobForm, etc.)
│   ├── context/         # React Context pour la gestion de l'état global (JobContext)
│   ├── hooks/           # Custom hooks utiles (useJobs)
│   ├── pages/           # Pages de l'application (Dashboard, AddJob)
│   ├── utils/           # Fonctions utilitaires (formatage date, calcul des stats, couleurs)
│   ├── App.jsx          # Composant racine avec la définition du routage
│   ├── main.jsx         # Point d'entrée de l'application React
│   └── index.css        # Styles CSS globaux incluant le thème de couleur personnalisé
├── index.html           # Structure de la page HTML de base
└── package.json         # Dépendances et configuration NPM
```
