<?php

namespace App\Http\Controllers;

use App\Services\OnboardingService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EmployeeController extends Controller
{
    public function __construct(private readonly OnboardingService $onboarding) {}

    // ── Dashboard (Welcome screen only) ────────────────────────
    public function dashboard(Request $request): Response
    {
        $user = $request->user();
        $totalSteps = $user->workflowSteps()->count();
        $completedSteps = $user->workflowSteps()->where('status', 'completed')->count();
        $progress = $totalSteps > 0 ? (int) round(($completedSteps / $totalSteps) * 100) : 0;

        $trainings = $user->trainings()->withPivot('status')->get();
        $totalTrainings = $trainings->count();
        $pendingTrainings = $trainings->where('pivot.status', 'pending')->count();

        return Inertia::render('Employee/Dashboard', [
            'progress'          => $progress,
            'completed'         => $completedSteps,
            'total'             => $totalSteps,
            'totalTrainings'    => $totalTrainings,
            'pendingTrainings'  => $pendingTrainings,
        ]);
    }

    // ── Workflow Stepper ──────────────────────────────────────
    public function workflow(Request $request): Response
    {
        $steps = $request->user()
            ->workflowSteps()
            ->orderBy('step_number')
            ->get(['id', 'step_number', 'title', 'description', 'status', 'handled_by_role']);

        return Inertia::render('Employee/Workflow', [
            'steps' => $steps,
        ]);
    }

    // ── Trainings list ────────────────────────────────────────────
    public function trainings(Request $request): Response
    {
        $trainings = $request->user()
            ->trainings()
            ->get()
            ->map(fn ($training) => [
                'id'          => $training->id,
                'title'       => $training->title,
                'description' => $training->description,
                'status'      => $training->pivot->status,
            ]);

        return Inertia::render('Employee/Trainings', [
            'trainings' => $trainings,
        ]);
    }

    // ── Mark training as completed ────────────────────────────────
    public function completeTraining(Request $request, int $trainingId)
    {
        $user = $request->user();

        // Update pivot status
        $user->trainings()->updateExistingPivot($trainingId, ['status' => 'completed']);

        // Check if all trainings are done → auto-complete step 5
        $user->refresh();
        $this->onboarding->checkAndCompleteTrainingsStep($user);

        return back();
    }
}
