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

## ⚡ Installation & Démarrage Rapide

### Option A : Avec Docker (Recommandé)

Si vous avez Docker et Docker Compose installés, utilisez le script d'automatisation :

1. Clonez le projet.
2. Donnez les droits d'exécution au script :
   ```bash
   chmod +x start.sh
   ```
3. Lancez l'installation :
   ```bash
   ./start.sh
   ```
*Le script s'occupe de créer le `.env`, d'installer les dépendances (Composer & NPM), de générer la clé d'application et de lancer les migrations.*

---

### Option B : Installation Manuelle (Local)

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
5. **Lancement :**
   Dans deux terminaux séparés :
   ```bash
   php artisan serve
   npm run dev
   ```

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
