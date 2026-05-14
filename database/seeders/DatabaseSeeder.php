<?php

namespace Database\Seeders;

use App\Models\Training;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Départements ───────────────────────────────────────────
        $rhDept = \App\Models\Department::create(['name' => 'Ressources Humaines']);
        $itDept = \App\Models\Department::create(['name' => 'Informatique']);
        $mkDept = \App\Models\Department::create(['name' => 'Marketing']);
        $slDept = \App\Models\Department::create(['name' => 'Ventes']);

        // ── Comptes système ────────────────────────────────────────
        User::create([
            'name'           => 'Admin RH',
            'personal_email' => 'rh@personal.com',
            'email'          => 'rh@entreprise.com',
            'password'       => Hash::make('password'),
            'role'           => 'rh',
            'department_id'  => $rhDept->id,
        ]);

        User::create([
            'name'           => 'Support IT',
            'personal_email' => 'it@personal.com',
            'email'          => 'it@entreprise.com',
            'password'       => Hash::make('password'),
            'role'           => 'it',
            'department_id'  => $itDept->id,
        ]);

        // ── Formations par défaut ──────────────────────────────────
        $trainings = [
            [
                'title'           => 'Sécurité Informatique',
                'description'     => 'Règles essentielles de cybersécurité : mots de passe, phishing, gestion des données sensibles.',
                'target_audience' => 'all',
            ],
            [
                'title'           => 'Politique RH & Règlement Intérieur',
                'description'     => 'Présentation des règles de l\'entreprise, code de conduite, congés et avantages.',
                'target_audience' => 'all',
            ],
            [
                'title'           => 'Outils & Environnement de Travail',
                'description'     => 'Prise en main des outils internes : messagerie, espace de stockage, logiciels métier.',
                'target_audience' => 'all',
            ],
            [
                'title'           => 'Gestion de Projet & Processus Internes (CDI)',
                'description'     => 'Méthodologie, suivi de projet, reporting et processus spécifiques aux postes permanents.',
                'target_audience' => 'cdi',
            ],
            [
                'title'           => 'Accueil Stagiaire & Objectifs de Stage',
                'description'     => 'Présentation du cadre du stage, des objectifs pédagogiques et des livrables attendus.',
                'target_audience' => 'stagiaire',
            ],
        ];

        foreach ($trainings as $data) {
            Training::create($data);
        }

        // ── Génération de plusieurs utilisateurs RH ─────────────────────────
        User::factory(3)->create([
            'role' => 'rh',
            'department_id' => $rhDept->id,
            'email' => fn () => fake()->unique()->safeEmail(),
            'password' => Hash::make('password'),
        ]);

        // ── Génération de plusieurs utilisateurs IT ─────────────────────────
        User::factory(3)->create([
            'role' => 'it',
            'department_id' => $itDept->id,
            'email' => fn () => fake()->unique()->safeEmail(),
            'password' => Hash::make('password'),
        ]);

        // ── Génération de beaucoup d'employés (Onboarding) ────────────────
        $employees = User::factory(50)->create();

        $onboardingService = app(\App\Services\OnboardingService::class);

        foreach ($employees as $employee) {
            $onboardingService->createWorkflowSteps($employee);
            $onboardingService->assignTrainings($employee);

            // Optionnel : Randomiser quelques statuts de workflow
            $steps = $employee->workflowSteps()->get();
            $randomCompletedSteps = rand(0, 4); // Complète entre 0 et 4 étapes
            
            foreach ($steps->take($randomCompletedSteps) as $step) {
                $step->update(['status' => 'completed']);
            }
        }
    }
}
