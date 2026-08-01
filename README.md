# Application Web Portfolio Collectif — LOG3500

> Plateforme web monopage (SPA) conçue et développée dans le cadre du cours **LOG3500 (Conception et programmation de sites Web I)** à l'**ISTEAH**.

##  Présentation du Projet

Ce projet est une vitrine technologique full-stack développée pour présenter une équipe d'étudiants, leurs compétences techniques, leurs parcours académiques ainsi que leurs réalisations. 

L'application repose sur une architecture moderne séparant clairement l'interface utilisateur frontend de l'API backend :
- **Côté Frontend :** Une Single Page Application (SPA) réactive construite avec React, offrant un routage côté client fluide, une interface adaptative (Responsive Design) et un gestionnaire de thème dynamique (Light/Dark Mode).
- **Côté Backend :** Un serveur Node.js/Express qui sert les fichiers statiques de l'application en production et fournit une API REST permettant le traitement et la persistance locale des messages envoyés via le formulaire de contact.

---

##  Stack Technique & Outils

### **Frontend**
- **React 18** : Bibliothèque principale pour la création de composants UI modulaires.
- **React Router v6** : Gestion du routage dynamique côté client sans rechargement de page (SPA).
- **Vite** : Outil de build rapide et environnement de développement moderne avec Hot Module Replacement (HMR)[cite: 1, 5].
- **CSS3 Natif** : Stylisation épurée exploitant les variables CSS (`:root`), Flexbox et CSS Grid pour le support du mode sombre/clair et le design responsive.

### **Backend & Persistance**
- **Node.js** : Environnement d'exécution JavaScript côté serveur[cite: 1, 5].
- **Express.js** : Framework minimaliste pour le routage HTTP, le service des fichiers statiques et l'API REST[cite: 1, 5].
- **Storage JSON** : Persistance légère des données à l'aide du fichier système `messages.json`.

