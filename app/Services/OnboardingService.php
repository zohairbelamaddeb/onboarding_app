<?php

namespace App\Services;

use App\Models\User;
use App\Models\WorkflowStep;
use App\Models\Training;
use App\Mail\WelcomeEmail;
use App\Mail\OnboardingCompletedEmail;
use Illuminate\Support\Facades\Mail;

class OnboardingService
{
    // ── Step definitions ───────────────────────────────────────────────────────

    public const STEPS = [
        1 => ['title' => 'Création du Profil',          'handled_by_role' => 'rh'],
        2 => ['title' => 'Email de Bienvenue',           'handled_by_role' => 'rh'],
        3 => ['title' => 'Préparation & Configuration IT', 'handled_by_role' => 'it'],
        4 => ['title' => 'Envoi des Accès IT',           'handled_by_role' => 'it'],
        5 => ['title' => 'Validation des Formations',    'handled_by_role' => 'employee'],
        6 => ['title' => 'Vérification du Dossier',      'handled_by_role' => 'rh'],
        7 => ['title' => 'Clôture de l\'Onboarding',    'handled_by_role' => 'rh'],
    ];

    // ── Public API ─────────────────────────────────────────────────────────────

    /**
     * Create the 7 workflow steps for a newly created employee.
     */
    public function createWorkflowSteps(User $employee): void
    {
        foreach (self::STEPS as $number => $data) {
            WorkflowStep::create([
                'user_id'         => $employee->id,
                'step_number'     => $number,
                'title'           => $data['title'],
                'description'     => $this->getStepDescription($number),
                'status'          => 'pending',
                'handled_by_role' => $data['handled_by_role'],
            ]);
        }
    }

    /**
     * Assign trainings to the employee based on their employment_type.
     * Assigns 'all' trainings + trainings matching employment_type.
     */
    public function assignTrainings(User $employee): void
    {
        $trainings = Training::where('target_audience', 'all')
            ->orWhere('target_audience', $employee->employment_type)
            ->get();

        $pivotData = $trainings->mapWithKeys(fn ($t) => [
            $t->id => ['status' => 'in_progress'],
        ])->toArray();

        $employee->trainings()->sync($pivotData);
    }

    /**
     * Automatically complete a step and trigger any side-effects.
     * Called for system-automated steps (2, 4, 7).
     */
    public function autoCompleteStep(User $employee, int $stepNumber): void
    {
        $step = WorkflowStep::where('user_id', $employee->id)
            ->where('step_number', $stepNumber)
            ->first();

        if (!$step || $step->status === 'completed') return;

        $step->update(['status' => 'completed']);
        $this->runStepSideEffects($employee, $stepNumber);
    }

    /**
     * After each training is completed, check if all trainings are done.
     * If so, auto-complete step 5.
     */
    public function checkAndCompleteTrainingsStep(User $employee): void
    {
        $trainings = $employee->trainings()->get();

        if ($trainings->isEmpty()) return;

        $allCompleted = $trainings->every(fn ($t) => $t->pivot->status === 'completed');

        if ($allCompleted) {
            $this->autoCompleteStep($employee, 5);
        }
    }

    // ── Side effects after manual HR/IT validation ─────────────────────────────

    /**
     * Trigger side effects when step N is manually validated by HR or IT.
     * Called from HRController::validateStep() and ITController::saveConfiguration().
     */
    public function onStepManuallyValidated(User $employee, int $stepNumber): void
    {
        // After step 1 validated → auto steps 2 (welcome email)
        if ($stepNumber === 1) {
            $this->autoCompleteStep($employee, 2);
        }

        // After step 3 validated → auto step 4 (credentials email) — handled directly in ITController
        // After step 6 validated → auto step 7 (onboarding completed email)
        if ($stepNumber === 6) {
            $this->autoCompleteStep($employee, 7);
        }
    }

    // ── Private helpers ────────────────────────────────────────────────────────

    private function runStepSideEffects(User $employee, int $stepNumber): void
    {
        match ($stepNumber) {
            2 => $this->sendWelcomeEmail($employee),
            7 => $this->sendOnboardingCompletedEmail($employee),
            default => null,
        };
    }

    private function sendWelcomeEmail(User $employee): void
    {
        Mail::to($employee->personal_email)->queue(new WelcomeEmail($employee));
    }

    private function sendOnboardingCompletedEmail(User $employee): void
    {
        $emailTo = $employee->email ?? $employee->personal_email;
        Mail::to($emailTo)->queue(new OnboardingCompletedEmail($employee));
    }

    private function getStepDescription(int $number): string
    {
        return match ($number) {
            1 => 'Le RH crée le profil complet de la recrue dans le système.',
            2 => 'Un email de bienvenue est envoyé automatiquement à la recrue.',
            3 => 'Le service IT prépare les accès machine et l\'email professionnel.',
            4 => 'Les identifiants de connexion sont envoyés automatiquement à la recrue.',
            5 => 'La recrue complète l\'ensemble de ses formations en ligne.',
            6 => 'Le RH vérifie et valide le dossier administratif de la recrue.',
            7 => 'L\'intégration est officiellement clôturée. Email de confirmation envoyé.',
            default => '',
        };
    }
}
