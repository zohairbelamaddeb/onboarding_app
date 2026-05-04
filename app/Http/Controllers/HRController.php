<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Department;
use App\Models\WorkflowStep;
use App\Services\OnboardingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

class HRController extends Controller
{
    public function __construct(private readonly OnboardingService $onboarding) {}

    // ── Dashboard : list all employees ────────────────────────────
    public function dashboard(): Response
    {
        $employees = User::query()
            ->where('role', 'employee')
            ->with(['department', 'manager'])
            ->withCount([
                'workflowSteps as total_steps',
                'workflowSteps as completed_steps' => fn ($q) => $q->where('status', 'completed'),
            ])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn (User $u) => [
                'id'              => $u->id,
                'name'            => $u->name,
                'email'           => $u->email,
                'personal_email'  => $u->personal_email,
                'department'      => $u->department?->name ?? '—',
                'manager_name'    => $u->manager?->name ?? '—',
                'employment_type' => $u->employment_type,
                'start_date'      => $u->start_date?->format('d/m/Y'),
                'total_steps'     => $u->total_steps,
                'completed_steps' => $u->completed_steps,
                'progress'        => $u->total_steps > 0
                    ? (int) round(($u->completed_steps / $u->total_steps) * 100)
                    : 0,
            ]);

        return Inertia::render('HR/Dashboard', [
            'employees' => $employees,
            'stats'     => [
                'active'    => User::where('role', 'employee')->count(),
                'completed' => User::where('role', 'employee')->get()->filter(fn($u) => $u->workflowSteps()->count() > 0 && $u->workflowSteps()->where('status', 'pending')->count() === 0)->count(),
            ]
        ]);
    }

    // ── Employee List ──────────────────────────────────────────────
    public function index(): Response
    {
        $employees = User::query()
            ->where('role', 'employee')
            ->with(['department'])
            ->withCount([
                'workflowSteps as total_steps',
                'workflowSteps as completed_steps' => fn ($q) => $q->where('status', 'completed'),
            ])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn (User $u) => [
                'id'              => $u->id,
                'name'            => $u->name,
                'email'           => $u->email,
                'personal_email'  => $u->personal_email,
                'department'      => $u->department?->name ?? '—',
                'manager_name'    => $u->manager?->name ?? '—',
                'employment_type' => $u->employment_type,
                'start_date'      => $u->start_date?->format('d/m/Y'),
                'total_steps'     => $u->total_steps,
                'completed_steps' => $u->completed_steps,
                'progress'        => $u->total_steps > 0
                    ? (int) round(($u->completed_steps / $u->total_steps) * 100)
                    : 0,
            ]);

        return Inertia::render('HR/EmployeesList', [
            'employees' => $employees,
        ]);
    }

    // ── Workflows Grid ─────────────────────────────────────────────
    public function workflows(): Response
    {
        $employees = User::query()
            ->where('role', 'employee')
            ->with(['department', 'workflowSteps' => fn($q) => $q->orderBy('step_number')])
            ->withCount([
                'workflowSteps as total_steps',
                'workflowSteps as completed_steps' => fn ($q) => $q->where('status', 'completed'),
            ])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn (User $u) => [
                'id'              => $u->id,
                'name'            => $u->name,
                'department'      => $u->department?->name ?? '—',
                'progress'        => $u->total_steps > 0
                    ? (int) round(($u->completed_steps / $u->total_steps) * 100)
                    : 0,
                'current_step'    => $u->workflowSteps->firstWhere('status', 'pending')?->title ?? 'Terminé',
            ]);

        return Inertia::render('HR/Workflows', [
            'employees' => $employees,
        ]);
    }

    // ── Trainings Catalogue ────────────────────────────────────────
    public function trainings(): Response
    {
        return Inertia::render('HR/Trainings', [
            'trainings' => \App\Models\Training::orderBy('created_at', 'desc')->get(),
        ]);
    }

    // ── Store Training ─────────────────────────────────────────────
    public function storeTraining(Request $request)
    {
        $validated = $request->validate([
            'title'           => 'required|string|max:255',
            'description'     => 'required|string',
            'target_audience' => 'required|string|max:255',
        ]);

        \App\Models\Training::create($validated);

        return back()->with('success', 'Formation ajoutée avec succès.');
    }

    // ── Archives (Completed Onboardings & Deleted) ─────────────────
    public function archives(): Response
    {
        $employees = User::withTrashed()
            ->where('role', 'employee')
            ->with(['workflowSteps' => fn($q) => $q->orderBy('step_number')])
            ->withCount([
                'workflowSteps as total_steps',
                'workflowSteps as completed_steps' => fn ($q) => $q->where('status', 'completed'),
            ])
            ->orderBy('deleted_at', 'desc')
            ->orderBy('created_at', 'desc')
            ->get()
            ->filter(function ($u) {
                if ($u->trashed()) return true;
                return $u->total_steps > 0 && $u->total_steps === $u->completed_steps;
            })
            ->map(fn (User $u) => [
                'id'              => $u->id,
                'name'            => $u->name,
                'email'           => $u->email,
                'start_date'      => $u->start_date?->format('d/m/Y') ?? '—',
                'completed_date'  => $u->trashed() 
                                        ? $u->deleted_at?->format('d/m/Y') 
                                        : ($u->workflowSteps->last()?->updated_at?->format('d/m/Y') ?? $u->updated_at?->format('d/m/Y')),
                'status'          => $u->trashed() ? 'deleted' : 'completed',
            ])
            ->values();

        return Inertia::render('HR/Archives', [
            'employees' => $employees,
        ]);
    }

    // ── Restore deleted employee ───────────────────────────────────
    public function restore($id)
    {
        $employee = User::onlyTrashed()->findOrFail($id);
        $employee->restore();
        
        return back()->with('success', 'Employé restauré avec succès.');
    }

    // ── Create employee form ───────────────────────────────────────
    public function create(): Response
    {
        $managers = User::whereIn('role', ['rh', 'employee'])
            ->orderBy('name')
            ->get(['id', 'name', 'department_id']);

        return Inertia::render('HR/CreateEmployee', [
            'managers'    => $managers,
            'departments' => Department::orderBy('name')->get(['id', 'name']),
        ]);
    }

    // ── Store new employee + trigger onboarding ────────────────────
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'            => 'required|string|max:255',
            'personal_email'  => 'required|email|unique:users,personal_email',
            'department_id'   => 'required|exists:departments,id',
            'employment_type' => 'required|in:cdi,cdd,stagiaire',
            'manager_id'      => 'nullable|exists:users,id',
            'start_date'      => 'nullable|date',
        ]);

        $employee = User::create([
            ...$validated,
            'role'     => 'employee',
            'password' => null,
        ]);

        // Step 1: Create workflow + assign trainings
        $this->onboarding->createWorkflowSteps($employee);
        $this->onboarding->assignTrainings($employee);

        // Auto-complete step 1 (profile created)
        $this->onboarding->autoCompleteStep($employee, 1);

        // Auto-complete step 2 (welcome email sent)
        $this->onboarding->onStepManuallyValidated($employee, 1);

        return redirect()->route('hr.employees.show', $employee)
            ->with('success', "Le profil de {$employee->name} a été créé et l'email de bienvenue envoyé.");
    }

    // ── Edit employee form ─────────────────────────────────────────
    public function edit(User $employee): Response
    {
        abort_if($employee->role !== 'employee', 404);

        $managers = User::whereIn('role', ['rh', 'employee'])
            ->orderBy('name')
            ->get(['id', 'name', 'department']);

        return Inertia::render('HR/EditEmployee', [
            'employee' => [
                'id'              => $employee->id,
                'name'            => $employee->name,
                'personal_email'  => $employee->personal_email,
                'department_id'   => $employee->department_id,
                'employment_type' => $employee->employment_type,
                'manager_id'      => $employee->manager_id,
                'start_date'      => $employee->start_date?->format('Y-m-d'),
            ],
            'managers'    => User::whereIn('role', ['rh', 'employee'])->get(['id', 'name', 'department_id']),
            'departments' => Department::orderBy('name')->get(['id', 'name']),
        ]);
    }

    // ── Update employee ────────────────────────────────────────────
    public function update(Request $request, User $employee)
    {
        abort_if($employee->role !== 'employee', 404);

        $validated = $request->validate([
            'name'            => 'required|string|max:255',
            'personal_email'  => 'required|email|unique:users,personal_email,'.$employee->id,
            'department_id'   => 'required|exists:departments,id',
            'employment_type' => 'required|in:cdi,cdd,stagiaire',
            'manager_id'      => 'nullable|exists:users,id',
            'start_date'      => 'nullable|date',
        ]);

        $employee->update($validated);

        return redirect()->route('hr.dashboard')->with('success', 'Employé mis à jour avec succès.');
    }

    // ── Destroy employee (SoftDelete) ──────────────────────────────
    public function destroy(User $employee)
    {
        abort_if($employee->role !== 'employee', 404);

        $employee->delete();

        return redirect()->route('hr.dashboard')->with('success', 'Employé supprimé avec succès.');
    }

    // ── Employee detail ────────────────────────────────────────────
    public function show(User $employee): Response
    {
        abort_if($employee->role !== 'employee', 404);

        $steps = $employee->workflowSteps()
            ->orderBy('step_number')
            ->get()
            ->map(fn (WorkflowStep $s) => [
                'id'              => $s->id,
                'step_number'     => $s->step_number,
                'title'           => $s->title,
                'description'     => $s->description,
                'status'          => $s->status,
                'handled_by_role' => $s->handled_by_role,
                'created_at'      => $s->created_at->format('d/m/Y H:i'),
                'updated_at'      => $s->updated_at->format('d/m/Y H:i'),
            ]);

        $totalSteps     = $steps->count();
        $completedSteps = $steps->where('status', 'completed')->count();

        return Inertia::render('HR/EmployeeOnboarding', [
            'employee' => [
                'id'              => $employee->id,
                'name'            => $employee->name,
                'email'           => $employee->email,
                'personal_email'  => $employee->personal_email,
                'department'      => $employee->department?->name ?? '—',
                'employment_type' => $employee->employment_type,
                'start_date'      => $employee->start_date?->format('d/m/Y'),
                'progress'        => $totalSteps > 0
                    ? (int) round(($completedSteps / $totalSteps) * 100)
                    : 0,
            ],
            'steps'    => $steps->values(),
        ]);
    }

    // ── Validate a step manually (RH-only steps) ───────────────────
    public function validateStep(WorkflowStep $step)
    {
        abort_if($step->handled_by_role !== 'rh', 403, 'Cette étape n\'est pas gérée par les RH.');
        abort_if($step->status === 'completed', 422, 'Cette étape est déjà validée.');

        $employee = $step->user;
        $step->update(['status' => 'completed']);

        // Trigger side effects (step 1 → welcome, step 6 → close)
        $this->onboarding->onStepManuallyValidated($employee, $step->step_number);

        return back()->with('success', "Étape « {$step->title} » validée.");
    }


}
