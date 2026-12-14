# Part 3 : 🏦 Angular Frontend

![Angular](https://img.shields.io/badge/Angular-22.3-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?logo=reactivex&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-Backend-6DB33F?logo=springboot&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-Microservices-blue)

## 📌 Présentation du projet

E-Bank est une application bancaire basée sur une architecture
microservices, combinant un back-end développé avec Spring Boot
et une interface utilisateur développée avec Angular.

Ce module représente la partie front-end du projet. Il permet
aux utilisateurs de consulter les comptes bancaires et d'interagir
avec un assistant bancaire intelligent basé sur l'intelligence
artificielle.

Le front-end communique avec les différents microservices
à travers une API Gateway, permettant une séparation claire
entre la couche présentation et la couche métier.

---

## 🚀 Fonctionnalités

### 💳 Consultation des comptes bancaires

- Récupération des comptes bancaires via une API REST.
- Affichage des comptes sous forme de tableau.
- Consultation des informations suivantes :
  - Identifiant du compte.
  - Solde du compte.
  - Date de création.
  - Type de compte bancaire.
  - Identifiant du client.
- Gestion des erreurs HTTP.
- Affichage dynamique des données avec RxJS et AsyncPipe.

### 🤖 Assistant bancaire intelligent

- Interface conversationnelle intégrée à Angular.
- Communication avec le microservice E-Bank Bot.
- Envoi de questions en langage naturel.
- Réception des réponses en streaming HTTP.
- Affichage progressif des réponses générées par l'IA.
- Rendu des réponses au format Markdown.
- Prise en charge des réponses classiques et streamées.

### ⏳ Gestion du chargement

- Intercepteur HTTP fonctionnel.
- Service centralisé de gestion du chargement.
- Utilisation des Angular Signals.
- Affichage automatique d'un spinner pendant les requêtes.
- Réinitialisation de l'état de chargement avec RxJS finalize.

### 🧭 Navigation

- Navigation entre les différentes pages avec Angular Router.
- Barre de navigation responsive avec Bootstrap.
- Architecture basée sur des composants Angular standalone.

---

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| Angular 22.3 | Framework front-end |
| TypeScript 6 | Développement et typage statique |
| HTML5 | Structure des interfaces |
| CSS3 | Personnalisation des interfaces |
| Bootstrap 5.3 | Design responsive |
| Bootstrap Icons | Icônes |
| RxJS 7.8 | Programmation réactive |
| Angular Signals | Gestion réactive de l'état |
| Angular Router | Navigation |
| Angular HttpClient | Communication avec les API REST |
| Angular Forms | Gestion des formulaires |
| ngx-markdown | Rendu Markdown des réponses IA |
| npm | Gestion des dépendances |

---

## 🏗️ Architecture globale

<img width="376" height="819" alt="Screenshot 2026-12-14 at 11 40 21" src="https://github.com/user-attachments/assets/0e7bc510-7e7c-44fe-9554-1f8f66e548fd" />


### Architecture des services

| Service | Port | Description |
|---|---|---|
| Angular Frontend | 4200 | Interface utilisateur |
| API Gateway | 9999 | Point d'entrée des requêtes |
| Discovery Service | 8761 | Découverte des microservices |
| Customer Service | 8086 | Gestion des clients |
| E-Bank Service | 8087 | Gestion des comptes bancaires |
| E-Bank Bot | 8088 | Assistant bancaire intelligent |

Le front-end communique uniquement avec l'API Gateway,
qui assure le routage vers les microservices concernés.

---

## ⚙️ Fonctionnement technique

### 1. Programmation réactive avec RxJS

La récupération des comptes bancaires repose sur les
Observables de RxJS.

Le composant Accounts utilise un Observable de type
`AccountListState` afin de gérer les données reçues
et les éventuelles erreurs.

Les principaux concepts utilisés sont :

- Observable.
- AsyncPipe.
- map.
- catchError.
- finalize.

L'utilisation d'AsyncPipe permet de gérer automatiquement
la souscription et la désinscription aux Observables.

Les nouvelles structures de contrôle Angular `@if` et `@for`
permettent également de simplifier l'affichage dynamique
des données dans les templates.

### 2. Gestion centralisée du chargement

Un intercepteur HTTP permet de gérer automatiquement
l'état de chargement des requêtes.

Le Loading Service utilise les Angular Signals afin de
partager cet état avec les composants de l'application.

### 3. Streaming des réponses de l'assistant IA

L'assistant bancaire utilise le streaming HTTP afin
d'afficher progressivement les réponses générées par
le microservice E-Bank Bot.

Contrairement à une requête HTTP classique, l'utilisateur
n'a pas besoin d'attendre la génération complète de la
réponse avant de commencer à la lire.

Les réponses sont ensuite affichées avec `ngx-markdown`,
permettant un rendu structuré des titres, listes, tableaux
et blocs de code.

---

## 🔗 Test Service Accounts

### Cas normal

<img width="1509" height="857" alt="Screenshot 2026-12-13 at 18 08 18" src="https://github.com/user-attachments/assets/41362d3e-b7aa-4982-aecb-938a733278f4" />

### Cas Erreur 

<img width="1234" height="192" alt="Screenshot 2026-12-13 at 15 58 21" src="https://github.com/user-attachments/assets/80c3581d-751a-4e57-8343-0329bad8b5bd" />


---

## 🧪 Tests chatbot

### 1)

<img width="1271" height="214" alt="Screenshot 2026-12-13 at 18 09 18" src="https://github.com/user-attachments/assets/c7e0e628-5cc0-4559-add1-b3f085474b1f" />


### 2)

<img width="1275" height="644" alt="Screenshot 2026-12-13 at 18 09 59" src="https://github.com/user-attachments/assets/7f6464f3-17c6-442a-94f2-cac10f57bef0" />


### 3) 

<img width="1275" height="536" alt="Screenshot 2026-12-13 at 18 10 27" src="https://github.com/user-attachments/assets/c29bd316-1c9b-49b6-8c21-61ee0951b792" />


---

