# 🏦 E-Bank — Application bancaire intelligente Full Stack

![Java](https://img.shields.io/badge/Java-21-ED8B00?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.1.2-6DB33F?logo=springboot&logoColor=white)
![Spring Cloud](https://img.shields.io/badge/Spring_Cloud-Microservices-6DB33F)
![Spring AI](https://img.shields.io/badge/Spring_AI-Agent_IA-6DB33F)
![MCP](https://img.shields.io/badge/MCP-Model_Context_Protocol-333333)
![Angular](https://img.shields.io/badge/Angular-22.3-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?logo=reactivex&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-Microservices-blue)

---

## 📌 Présentation du projet

**E-Bank** est une application bancaire Full Stack basée sur une
**architecture microservices**, combinant un backend développé avec
Spring Boot et Spring Cloud, un agent intelligent basé sur Spring AI
et MCP, ainsi qu'une interface utilisateur développée avec Angular.

L'application permet de gérer les clients et leurs comptes bancaires,
de consulter les données à travers des API REST et d'interagir avec
un assistant bancaire intelligent en langage naturel.

L'assistant est accessible à travers plusieurs interfaces :

- Application web Angular.
- API REST.
- Telegram.
- Discord.

Le projet est organisé en trois parties complémentaires :

| Partie | Description |
|---|---|
| Partie 1 | Architecture Backend Microservices |
| Partie 2 | Agent IA avec Spring AI et MCP |
| Partie 3 | Interface Frontend Angular |

---

## 📋 Table des matières

- [Présentation du projet](#-présentation-du-projet)
- [Objectifs](#-objectifs)
- [Architecture globale](#-architecture-globale)
- [Technologies utilisées](#-technologies-utilisées)
- [Partie 1 — Backend Microservices](#-partie-1--backend-microservices)
  - [Structure du projet](#structure-du-projet)
  - [Les microservices](#les-microservices)
  - [Communication avec OpenFeign](#communication-avec-openfeign)
  - [Tolérance aux pannes avec Resilience4J](#tolérance-aux-pannes-avec-resilience4j)
  - [Tests via la Gateway](#tests-via-la-gateway)
  - [Tests avec Swagger UI](#tests-avec-swagger-ui)
- [Partie 2 — Agent IA avec Spring AI et MCP](#-partie-2--agent-ia-avec-spring-ai-et-mcp)
  - [Architecture de l'agent IA](#architecture-de-lagent-ia)
  - [Fonctionnement de Spring AI et MCP](#fonctionnement-de-spring-ai-et-mcp)
  - [Tests avec un client REST](#tests-avec-un-client-rest)
  - [Intégration Discord](#intégration-discord)
  - [Intégration Telegram](#intégration-telegram)
- [Partie 3 — Frontend Angular](#-partie-3--frontend-angular)
  - [Fonctionnalités du frontend](#fonctionnalités-du-frontend)
  - [Fonctionnement technique](#fonctionnement-technique)
  - [Tests de consultation des comptes](#tests-de-consultation-des-comptes)
  - [Tests du chatbot Angular](#tests-du-chatbot-angular)
- [Installation et démarrage](#-installation-et-démarrage)
- [Conclusion](#-conclusion)

---

## 🎯 Objectifs

### Backend Microservices

- [x] Développer le microservice Customer-Service.
- [x] Développer le microservice EBank-Service.
- [x] Établir la communication inter-services avec OpenFeign.
- [x] Mettre en place la tolérance aux pannes avec Resilience4J.
- [x] Développer une API Gateway avec Spring Cloud Gateway.
- [x] Mettre en place un Discovery Service avec Eureka Server.
- [x] Documenter et tester les API REST avec Swagger UI.

### Agent Intelligence Artificielle

- [x] Développer un Agent IA basé sur Spring AI.
- [x] Exposer les fonctionnalités des microservices à travers MCP.
- [x] Connecter le chatbot aux microservices avec MCP.
- [x] Tester le chatbot avec un client REST.
- [x] Intégrer et tester le chatbot avec Telegram.
- [x] Intégrer et tester le chatbot avec Discord.

### Frontend Angular

- [x] Développer une interface utilisateur avec Angular.
- [x] Afficher les comptes bancaires dynamiquement.
- [x] Assurer la communication avec les microservices via la Gateway.
- [x] Intégrer une interface conversationnelle intelligente.
- [x] Mettre en place le streaming HTTP des réponses de l'IA.
- [x] Utiliser RxJS et Angular Signals.
- [x] Centraliser la gestion du chargement et des erreurs HTTP.
- [x] Intégrer le rendu Markdown des réponses du chatbot.

---

## 🏗️ Architecture globale

<p align="center">
  <img width="337" height="477" alt="Screenshot 2026-12-15 at 22 11 48" src="https://github.com/user-attachments/assets/76290d63-bb80-4db2-a224-2ab86d245a00" />
</p>

### Architecture des services

| Service | Port | Responsabilité |
|---|:---:|---|
| Angular Frontend | `4200` | Interface utilisateur |
| API Gateway | `9999` | Point d'entrée unique et routage |
| Discovery Service | `8761` | Découverte des microservices |
| Customer-Service | `8086` | Gestion des clients |
| EBank-Service | `8087` | Gestion des comptes bancaires |
| E-Bank Bot | `8088` | Assistant bancaire intelligent |

---

## 🛠️ Technologies utilisées

### Backend

| Technologie | Utilisation |
|---|---|
| Java 21 | Langage de programmation principal |
| Spring Boot 4.1.2 | Développement des microservices |
| Spring Cloud | Infrastructure microservices |
| Netflix Eureka | Enregistrement et découverte des services |
| Spring Cloud Gateway | Routage des requêtes |
| OpenFeign | Communication inter-services |
| Resilience4J | Circuit Breaker et tolérance aux pannes |
| Spring Data JPA | Gestion de la persistance |
| H2 Database | Base de données |
| Lombok | Réduction du code répétitif |
| Swagger UI | Documentation et test des API REST |
| Maven | Gestion des dépendances et compilation |

### Intelligence artificielle

| Technologie | Utilisation |
|---|---|
| Spring AI | Intégration de l'intelligence artificielle |
| MCP | Model Context Protocol |
| MCP Client | Communication avec les serveurs MCP |
| REST API | Communication avec les clients externes |
| Telegram Bot API | Intégration du chatbot avec Telegram |
| Discord API | Intégration du chatbot avec Discord |

### Frontend

| Technologie | Utilisation |
|---|---|
| Angular 22.3 | Framework frontend |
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
| AsyncPipe | Gestion automatique des Observables |
| ngx-markdown | Rendu Markdown des réponses IA |
| npm | Gestion des dépendances |

---

# 🔧 Partie 1 — Backend Microservices

## Présentation

Cette première partie constitue le socle métier de l'application.

Elle assure la gestion des clients et des comptes bancaires,
la communication entre les microservices, la découverte dynamique
des services et la tolérance aux pannes.

---

### Structure du projet

<p align="center">
  <img width="521" alt="Structure du projet backend" src="https://github.com/user-attachments/assets/5907cc72-1d0b-4aca-9e1d-c7a1f21f6c90" />
</p>

---

### Les microservices

#### 1. Discovery Service

Le Discovery Service repose sur Netflix Eureka Server.

Il permet :

- L'enregistrement automatique des microservices.
- La découverte dynamique des services.
- La communication entre services sans dépendre d'adresses
  réseau codées en dur.
- La visualisation des services enregistrés.


#### 2. Customer-Service

Ce microservice est responsable de la gestion du cycle de vie
des clients.


#### 3. EBank-Service

Ce microservice est responsable de la gestion des comptes bancaires.

Chaque compte bancaire est associé à un client dont les
informations sont récupérées depuis Customer-Service.


#### 4. API Gateway

La Gateway constitue le point d'entrée unique de l'application.

Elle permet :

- Le routage des requêtes HTTP.
- La centralisation des accès aux microservices.
- La découverte dynamique des services grâce à Eureka.
- La séparation entre les clients externes et les services métier.

---

### Communication avec OpenFeign

`EBank-Service` communique avec `Customer-Service` de manière
déclarative grâce à **OpenFeign**.

Lorsqu'un utilisateur consulte un compte bancaire, EBank-Service
peut récupérer les informations du client associé à ce compte.

---

### Tolérance aux pannes avec Resilience4J

Un **Circuit Breaker** protège EBank-Service en cas
d'indisponibilité de Customer-Service.

Lorsqu'un appel échoue, une méthode de repli appelée
**Fallback** permet de fournir une réponse alternative.

#### États du Circuit Breaker

| État | Comportement |
|---|---|
| `CLOSED` | Les appels passent normalement et leurs résultats sont surveillés. |
| `OPEN` | Les appels sont temporairement bloqués et le fallback peut être exécuté. |
| `HALF_OPEN` | Un nombre limité d'appels permet de vérifier le rétablissement du service. |

#### Test du mécanisme de résilience

1. Démarrer tous les microservices.
2. Appeler `GET /accounts/{id}`.
3. Vérifier que les informations du client sont affichées.
4. Arrêter Customer-Service.
5. Appeler à nouveau `GET /accounts/{id}`.
6. Observer la réponse de fallback.

<img width="753" alt="Test du mécanisme de fallback" src="https://github.com/user-attachments/assets/3d618b09-148e-4d43-a3b0-06927fa56fe0" />

---

### Tests via la Gateway

#### EBank-Service — Affichage de tous les comptes bancaires

<img width="527" alt="Liste des comptes bancaires" src="https://github.com/user-attachments/assets/8e8b9a64-2f57-4053-85b5-5dc73620f82f" />

#### EBank-Service — Affichage d'un compte par son identifiant

<img width="721" alt="Consultation d'un compte bancaire" src="https://github.com/user-attachments/assets/bd5bbfe6-f302-427c-904a-358451ee8d81" />

#### Customer-Service — Affichage de tous les clients

<img width="503" alt="Liste des clients" src="https://github.com/user-attachments/assets/5e7aaa0c-eeb9-497e-ad9a-4572632e0b8f" />

---

### Tests avec Swagger UI

Swagger UI permet de :

- Visualiser les endpoints REST exposés.
- Envoyer des requêtes HTTP.
- Tester les opérations GET, POST, PUT et DELETE.
- Inspecter les réponses et les codes HTTP.
- Documenter les API REST.

#### GET — Récupération de tous les comptes bancaires

<img width="100%" alt="Swagger GET Accounts" src="https://github.com/user-attachments/assets/2c07feb6-ec05-4465-8024-8b40297e8701" />

#### POST — Ajout d'un compte bancaire

<img width="100%" alt="Swagger POST Account" src="https://github.com/user-attachments/assets/ec3b891d-93c2-4651-a8db-c997c0f89f25" />

#### GET — Récupération d'un compte par son identifiant

<img width="100%" alt="Swagger GET Account by ID" src="https://github.com/user-attachments/assets/a2599b7c-e1e2-4505-8fb6-f3023132e57f" />

---

# 🤖 Partie 2 — Agent IA avec Spring AI et MCP

## Présentation

Cette deuxième partie consiste à enrichir l'architecture
microservices existante avec un **Agent d'Intelligence Artificielle**
basé sur Spring AI et le Model Context Protocol (MCP).

L'objectif principal est de mettre en place un assistant bancaire
intelligent capable de communiquer avec les microservices,
d'accéder à leurs fonctionnalités et de fournir des réponses
pertinentes aux utilisateurs en langage naturel.

L'assistant est accessible depuis :

- Une API REST.
- Discord.
- Telegram.
- L'interface web Angular.

---

### Architecture de l'agent IA

<p align="center">
  <img width="512" alt="Architecture Spring AI et MCP" src="https://github.com/user-attachments/assets/0f56420b-73d8-490f-b0af-b7764c0bb7fb" />
</p>

---

### Tests avec un client REST

Les captures suivantes présentent les différents scénarios
de test de l'assistant bancaire intelligent.

<details>
<summary><b>Test REST 1</b></summary>

<br>

<img width="100%" alt="Test REST 1" src="https://github.com/user-attachments/assets/0ecce5f6-6bad-4791-ba43-c4dcc475d84d" />

</details>

<details>
<summary><b>Test REST 2</b></summary>

<br>

<img width="100%" alt="Test REST 2" src="https://github.com/user-attachments/assets/b615017d-ad42-4369-9da0-bff77dfed604" />

</details>

<details>
<summary><b>Test REST 3</b></summary>

<br>

<img width="100%" alt="Test REST 3" src="https://github.com/user-attachments/assets/ce4f861b-7f3f-487d-a5d1-f6d5fe61d346" />

</details>

<details>
<summary><b>Test REST 4</b></summary>

<br>

<img width="100%" alt="Test REST 4" src="https://github.com/user-attachments/assets/d15393ff-ba81-436d-8bd7-d685dee7daf2" />

</details>

<details>
<summary><b>Test REST 5</b></summary>

<br>

<img width="100%" alt="Test REST 5" src="https://github.com/user-attachments/assets/d80e3321-dfd8-4ae9-9e21-f646d9efde70" />

</details>

<details>
<summary><b>Test REST 6</b></summary>

<br>

<img width="100%" alt="Test REST 6" src="https://github.com/user-attachments/assets/3f4bec34-bcaf-48ae-969f-25e6c42adb4a" />

</details>

---

### Intégration Discord

L'intégration avec Discord permet aux utilisateurs d'interagir
avec l'assistant bancaire intelligent directement depuis
un bot Discord.

Les messages envoyés au bot sont traités par l'Agent IA,
qui peut accéder aux fonctionnalités des microservices
à travers MCP.

#### Test Discord 1

<img width="947" alt="Test du chatbot Discord 1" src="https://github.com/user-attachments/assets/9e9965ef-c32c-46f7-bd3f-3e5ce1e83330" />

#### Test Discord 2

<img width="581" alt="Test du chatbot Discord 2" src="https://github.com/user-attachments/assets/93965d52-0b6e-481f-a245-f7fcb08c2a67" />

---

### Intégration Telegram

L'intégration avec Telegram permet d'envoyer des questions
à l'assistant bancaire intelligent et de recevoir les réponses
directement depuis l'application de messagerie.

#### Test Telegram 1

<img width="571" alt="Test du chatbot Telegram 1" src="https://github.com/user-attachments/assets/74d0e243-f234-4e66-9130-a2d870dd1603" />

#### Test Telegram 2

<img width="559" alt="Test du chatbot Telegram 2" src="https://github.com/user-attachments/assets/3588f39c-2a6c-4133-a7be-2dc86270e1cf" />

---

# 💻 Partie 3 — Frontend Angular

## Présentation

Le module `Angular-front` représente la couche présentation
de l'application E-Bank.

Il permet aux utilisateurs de consulter les comptes bancaires
et d'interagir avec l'assistant bancaire intelligent à travers
une interface web moderne et responsive.

Le frontend communique uniquement avec l'API Gateway,
qui assure le routage des requêtes vers les microservices
concernés.

Cette architecture garantit une séparation claire entre
la couche présentation et la couche métier.

---

### Fonctionnalités du frontend

#### 💳 Consultation des comptes bancaires

- Récupération des comptes bancaires via une API REST.
- Affichage des comptes sous forme de tableau.
- Affichage dynamique des données avec RxJS et AsyncPipe.
- Gestion des erreurs HTTP.

Les informations affichées sont :

- Identifiant du compte.
- Solde du compte.
- Date de création.
- Type de compte bancaire.
- Identifiant du client.

#### 🤖 Assistant bancaire intelligent

- Interface conversationnelle intégrée à Angular.
- Communication avec le microservice E-Bank Bot.
- Envoi de questions en langage naturel.
- Réception des réponses en streaming HTTP.
- Affichage progressif des réponses générées par l'IA.
- Prise en charge des réponses classiques et streamées.
- Rendu des réponses au format Markdown.

#### ⏳ Gestion du chargement

- Intercepteur HTTP fonctionnel.
- Service centralisé de gestion du chargement.
- Utilisation des Angular Signals.
- Affichage automatique d'un spinner pendant les requêtes.
- Réinitialisation de l'état de chargement avec RxJS `finalize`.

#### 🧭 Navigation

- Navigation entre les pages avec Angular Router.
- Barre de navigation responsive avec Bootstrap.
- Utilisation des Bootstrap Icons.
- Architecture basée sur des composants Angular standalone.

---

### Fonctionnement technique

#### 1. Programmation réactive avec RxJS

La récupération des comptes bancaires repose sur les
Observables de RxJS.

Le composant Accounts utilise un Observable de type
`AccountListState` afin de gérer les données reçues
et les éventuelles erreurs.

Les principaux concepts utilisés sont :

| Concept | Rôle |
|---|---|
| Observable | Représentation d'un flux de données asynchrone |
| AsyncPipe | Gestion automatique des souscriptions |
| map | Transformation des données reçues |
| catchError | Interception et gestion des erreurs |
| finalize | Exécution d'une action à la fin du flux |

L'utilisation d'AsyncPipe permet de gérer automatiquement
la souscription et la désinscription aux Observables.

Les structures de contrôle Angular `@if` et `@for`
permettent également de simplifier l'affichage dynamique
des données dans les templates.

#### 2. Gestion centralisée du chargement

Un intercepteur HTTP permet de gérer automatiquement
l'état de chargement des requêtes.

Le Loading Service utilise les Angular Signals afin
de partager cet état avec les différents composants
de l'application.

Ce mécanisme permet d'afficher automatiquement un spinner
pendant les requêtes et de réinitialiser l'état de chargement
lorsqu'elles se terminent, même en cas d'erreur.

#### 3. Streaming des réponses de l'assistant IA

L'assistant bancaire utilise le streaming HTTP afin
d'afficher progressivement les réponses générées par
le microservice E-Bank Bot.

Contrairement à une requête HTTP classique, l'utilisateur
n'a pas besoin d'attendre la génération complète de
la réponse avant de commencer à la lire.

Les réponses sont ensuite affichées avec `ngx-markdown`,
permettant un rendu structuré des titres, des listes,
des tableaux et des blocs de code.

---

### Tests de consultation des comptes

#### Cas normal — Affichage des comptes bancaires

Lorsque les microservices sont disponibles, les comptes
bancaires sont récupérés et affichés dynamiquement dans
l'interface Angular.

<img width="100%" alt="Interface Angular - Liste des comptes bancaires" src="https://github.com/user-attachments/assets/41362d3e-b7aa-4982-aecb-938a733278f4" />

#### Cas d'erreur — Gestion des erreurs HTTP

En cas d'indisponibilité d'un service ou d'erreur HTTP,
l'application affiche un message d'erreur adapté.

<img width="100%" alt="Interface Angular - Gestion des erreurs HTTP" src="https://github.com/user-attachments/assets/80c3581d-751a-4e57-8343-0329bad8b5bd" />

---

### Tests du chatbot Angular

Les captures suivantes présentent les différents tests
de l'assistant bancaire intelligent intégré à l'interface
Angular.

#### Test 1

<img width="100%" alt="Test chatbot Angular 1" src="https://github.com/user-attachments/assets/c7e0e628-5cc0-4559-add1-b3f085474b1f" />

#### Test 2

<img width="100%" alt="Test chatbot Angular 2" src="https://github.com/user-attachments/assets/7f6464f3-17c6-442a-94f2-cac10f57bef0" />

#### Test 3

<img width="100%" alt="Test chatbot Angular 3" src="https://github.com/user-attachments/assets/c29bd316-1c9b-49b6-8c21-61ee0951b792" />

---

# 🚀 Installation et démarrage

## Prérequis

Avant de lancer le projet, il est nécessaire de disposer de :

- Java JDK 21.
- Maven.
- Node.js compatible avec la version Angular du projet.
- npm.
- Un environnement de développement Java et Angular.
- Une configuration valide du modèle IA utilisé par Spring AI.
- Un token Telegram pour tester l'intégration Telegram.
- Un token Discord pour tester l'intégration Discord.

> **Important :** les clés API et les tokens des bots doivent
> être stockés dans des variables d'environnement ou dans une
> configuration locale non versionnée. Ils ne doivent jamais
> être publiés sur GitHub.

---

## 1. Démarrer les microservices

Respecter l'ordre de démarrage suivant :

| Ordre | Service | Port |
|:---:|---|:---:|
| 1 | Discovery Service | `8761` |
| 2 | Customer-Service | `8086` |
| 3 | EBank-Service | `8087` |
| 4 | API Gateway | `9999` |
| 5 | E-Bank Bot | `8088` |
| 6 | Angular Frontend | `4200` |


---


# 🔮 Perspectives d'amélioration

Plusieurs fonctionnalités pourraient être intégrées
dans les prochaines versions du projet :

- Authentification et autorisation avec Spring Security.
- Sécurisation des API avec OAuth2 et JWT.
- Gestion des rôles et des permissions.
- Sécurisation des outils MCP.
- Gestion des opérations et transactions bancaires.
- Historique des conversations avec l'assistant IA.
- Migration vers une base de données PostgreSQL.
- Conteneurisation des microservices avec Docker.
- Orchestration avec Kubernetes.
- Mise en place d'un pipeline CI/CD.
- Monitoring des microservices avec Prometheus et Grafana.
- Déploiement de l'application dans le Cloud.

---

<p align="center">
  <b>🏦 E-Bank — Microservices | Artificial Intelligence | Angular</b>
</p>

<p align="center">
  Java • Spring Boot • Spring Cloud • Spring AI • MCP • Angular
</p>
