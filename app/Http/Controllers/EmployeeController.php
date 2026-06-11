<?php

namespace App\Http\Controllers;

use App\Services\OnboardingService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EmployeeController extends Controller
{
    public function __construct(private readonly OnboardingService $onboarding) {}

    // ── Dashboard employé (résumé onboarding)
    public function dashboard(Request $request): Response
    {
        $user = $request->user();

        $total = $user->workflowSteps()->count();
        $completed = $user->workflowSteps()->where('status', 'completed')->count();

        $progress = $total ? (int) round(($completed / $total) * 100) : 0;

        $trainings = $user->trainings()->withPivot('status')->get();

        return Inertia::render('Employee/Dashboard', [
            'progress' => $progress,
            'completed' => $completed,
            'total' => $total,
            'pendingTrainings' => $trainings->where('pivot.status', 'pending')->count(),
        ]);
    }

    // ── Workflow (étapes onboarding)
    public function workflow(Request $request): Response
    {
        return Inertia::render('Employee/Workflow', [
            'steps' => $request->user()
                ->workflowSteps()
                ->orderBy('step_number')
                ->get(),
        ]);
    }

    // ── Liste formations
    public function trainings(Request $request): Response
    {
        $trainings = $request->user()
            ->trainings()
            ->get()
            ->map(fn ($t) => [
                'id'           => $t->id,
                'title'        => $t->title,
                'description'  => $t->description,
                'status'       => $t->pivot->status,
                'content_type' => $t->content_type,
                'content_url'  => $t->content_url,
                'content_body' => $t->content_body,
            ]);

        return Inertia::render('Employee/Trainings', [
            'trainings' => $trainings,
        ]);
    }

    public function equipment(Request $request): Response
    {
        $user = $request->user();
        $itAgent = \App\Models\User::where('role', 'it')->first();

        return Inertia::render('Employee/Equipment', [
            'equipment'          => $user->it_equipment,
            'professional_email' => $user->email,
            'itContact'          => $itAgent ? [
                'name'  => $itAgent->name,
                'email' => $itAgent->email,
            ] : null,
        ]);
    }

    // ── Marquer formation comme terminée
    public function completeTraining(Request $request, int $trainingId)
    {
        $user = $request->user();

        // Mise à jour statut formation
        $user->trainings()->updateExistingPivot($trainingId, [
            'status' => 'completed'
        ]);

        // Vérifier progression onboarding
        $this->onboarding->checkAndCompleteTrainingsStep($user);

        return back()->with('success', 'Formation complétée.');
    }
}