# 🚀 Application de Gestion d'Onboarding (Stage)

Cette application est une plateforme complète pour gérer le processus d'intégration (onboarding) des nouveaux employés. Elle permet de coordonner les actions entre les départements RH, IT et les nouveaux collaborateurs.

## 🛠 Tech Stack

- **Backend:** Laravel 13 (PHP 8.3+)
- **Frontend:** React 18 + Inertia.js
- **Styling:** TailwindCSS 4.0
- **Database:** MySQL
- **Cache/Queue:** Redis
- **Tooling:** Vite, Ziggy, Lucide React

## 👥 Rôles & Fonctionnalités

- **RH (Ressources Humaines):** 
    - Création de nouveaux profils employés.
    - Suivi global des workflows d'intégration.
    - Validation manuelle des étapes administratives.
    - Gestion des formations et archives.
- **IT (Support Technique):**
    - Configuration du matériel (PC, Type de poste).
    - Création des emails professionnels.
    - Attribution des accès techniques.
- **Employé:**
    - Visualisation de sa propre progression.
    - Accès aux formations obligatoires.
    - Suivi de son workflow personnel.

---

## ⚡ Installation & Démarrage (Local)

1. **Dépendances PHP :**
   ```bash
   composer install
   ```
2. **Dépendances JS :**
   ```bash
   npm install
   ```
3. **Configuration :**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
4. **Base de données :**
   Configurez vos accès MySQL dans le `.env`, puis :
   ```bash
   php artisan migrate
   ```
---

## 🧪 Exécution & Test

Pour faire fonctionner l'application correctement et tester toutes les fonctionnalités (y compris les envois d'emails et processus en arrière-plan), vous devez lancer ces **3 commandes** simultanément dans des terminaux séparés :

1. **Vite (Frontend) :**
   ```bash
   npm run dev
   ```
2. **Serveur Laravel (Backend) :**
   ```bash
   php artisan serve
   ```
3. **Queue Worker (Processus de fond) :**
   ```bash
   php artisan queue:work
   ```

> [!IMPORTANT]
> Le `queue:work` est essentiel pour le bon fonctionnement des workflows et l'enchaînement automatique des étapes d'onboarding.

---

## 💡 Notes Importantes

- **Ziggy Routes :** Si vous ajoutez de nouvelles routes dans `web.php`, n'oubliez pas de régénérer le fichier Ziggy pour que le frontend React les reconnaisse :
  ```bash
  php artisan ziggy:generate
  ```
- **Accès par défaut :** L'application utilise un système de rôles (`rh`, `it`, `employee`). Assurez-vous que vos utilisateurs ont le bon rôle dans la colonne `role` de la table `users`.

## 📁 Structure du Projet

- `app/Http/Controllers`: Logique métier par rôle.
- `resources/js/Pages`: Composants React pour chaque dashboard.
- `resources/js/Layouts`: Structures de navigation différenciées par rôle.
- `routes/web.php`: Définition des accès et middlewares de sécurité.

---
*Développé dans le cadre d'un projet de stage.*
