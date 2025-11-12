# Patrons Système

## Architecture du système

Ce document décrit l'architecture globale du système, les décisions techniques clés et les patrons de conception utilisés.

L'application suit une architecture de type **Single Page Application (SPA)**. La navigation entre les différentes vues est gérée de manière programmatique à l'aide d'un état React (`useState`) dans le composant racine `App.jsx`.

Le flux de l'application est linéaire et se compose de trois étapes :
1.  **HomePage** : Page d'accueil.
2.  **IdentificationForm** : Formulaire d'identification.
3.  **FaceScan** : Écran de scan facial.

## Décisions techniques clés

- 
- 

*(Veuillez lister les décisions techniques importantes qui ont été prises.)*

## Patrons de conception

- 
- 

- **Composition de composants** : L'interface utilisateur est construite en assemblant des composants React indépendants et réutilisables (`HomePage`, `IdentificationForm`, `FaceScan`).
- **Stateful Parent Component** : Le composant `App.jsx` agit comme un composant parent "stateful" qui gère l'état de la page actuelle et passe les fonctions de navigation aux composants enfants.
