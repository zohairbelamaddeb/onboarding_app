<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Department;
use App\Models\WorkflowStep;
use App\Services\OnboardingService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HRController extends Controller
{
    public function __construct(private readonly OnboardingService $onboarding) {}

    // ── Dashboard RH (vue globale des employés)
    public function dashboard(): Response
    {
        $employees = User::where('role', 'employee')
            ->with(['department', 'manager'])
            ->withCount([
                'workflowSteps as total_steps',
                'workflowSteps as completed_steps' => fn ($q) => $q->where('status', 'completed'),
            ])
            ->latest()
            ->get()
            ->map(fn ($u) => [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'department' => $u->department?->name ?? '—',
                'manager' => $u->manager?->name ?? '—',
                'progress' => $u->total_steps
                    ? (int) round(($u->completed_steps / $u->total_steps) * 100)
                    : 0,
            ]);

        return Inertia::render('HR/Dashboard', [
            'employees' => $employees,
        ]);
    }

    // ── Liste employés
    public function index(Request $request): Response
    {
        $search = $request->input('search');

        $employees = User::where('role', 'employee')
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%")
                      ->orWhere('personal_email', 'like', "%{$search}%");
                });
            })
            ->with('department')
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('HR/EmployeesList', [
            'employees' => $employees,
            'filters' => ['search' => $search],
        ]);
    }

    // ── Détail onboarding employé
    public function show(User $employee): Response
    {
        abort_if($employee->role !== 'employee', 404);

        $steps = $employee->workflowSteps()->orderBy('step_number')->get();

        return Inertia::render('HR/EmployeeOnboarding', [
            'employee' => $employee->load('department'),
            'steps' => $steps,
        ]);
    }

    // ── Formulaire création employé
    public function create(): Response
    {
        return Inertia::render('HR/CreateEmployee', [
            'departments' => Department::all(),
            'managers' => User::whereIn('role', ['rh', 'employee'])->get(),
        ]);
    }

    // ── Création d'un employé + lancement de l'onboarding
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'personal_email' => 'required|email|unique:users',
            'department_id' => 'required|exists:departments,id',
            'employment_type' => 'required',
            'manager_id' => 'nullable|exists:users,id',
        ]);

        $employee = User::create([
            ...$data,
            'role' => 'employee',
            'password' => null,
        ]);

        // Initialisation du workflow d'intégration
        $this->onboarding->createWorkflowSteps($employee);
        
        // Assignation des formations selon le type de contrat
        $this->onboarding->assignTrainings($employee);

        return redirect()->route('hr.dashboard')
            ->with('success', 'Employé créé avec succès.');
    }

    public function edit(User $employee): Response
    {
        abort_if($employee->role !== 'employee', 404);

        return Inertia::render('HR/EditEmployee', [
            'employee' => $employee->load('department'),
            'departments' => Department::all(),
            'managers' => User::whereIn('role', ['rh', 'employee'])->get(),
        ]);
    }

    public function update(Request $request, User $employee)
    {
        abort_if($employee->role !== 'employee', 404);

        $employee->update($request->all());

        return redirect()->route('hr.dashboard')->with('success', 'Employé mis à jour.');
    }

    public function destroy(User $employee)
    {
        abort_if($employee->role !== 'employee', 404);

        $employee->delete();

        return back()->with('success', 'Employé supprimé.');
    }

    public function restore(int $id)
    {
        User::onlyTrashed()->findOrFail($id)->restore();

        return back()->with('success', 'Employé restauré avec succès.');
    }

    // ── Valider étape workflow
    public function validateStep(WorkflowStep $step)
    {
        abort_if($step->status === 'completed', 422);

        $step->update(['status' => 'completed']);

        $this->onboarding->onStepManuallyValidated($step->user, $step->step_number);

        return back()->with('success', 'Étape validée.');
    }

    // ── Workflows
    public function workflows(Request $request): Response
    {
        $search = $request->input('search');

        $employees = User::where('role', 'employee')
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%")
                      ->orWhere('personal_email', 'like', "%{$search}%");
                });
            })
            ->with('department')
            ->latest()
            ->paginate(9)
            ->withQueryString()
            ->through(function ($u) {
                $total = $u->workflowSteps()->count();
                $completed = $u->workflowSteps()->where('status', 'completed')->count();
                $currentStep = $u->workflowSteps()->where('status', 'pending')->orderBy('step_number')->first();

                return [
                    'id' => $u->id,
                    'name' => $u->name,
                    'department' => $u->department,
                    'progress' => $total ? (int) round(($completed / $total) * 100) : 0,
                    'current_step' => $currentStep ? $currentStep->title : 'Terminé',
                ];
            });

        return Inertia::render('HR/Workflows', [
            'employees' => $employees,
            'filters' => ['search' => $search],
        ]);
    }

    // ── Formations
    public function trainings(): Response
    {
        return Inertia::render('HR/Trainings', [
            'trainings' => \App\Models\Training::all(),
        ]);
    }

    // ── Ajouter une formation
    public function storeTraining(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string',
            'description' => 'required|string',
            'target_audience' => 'required|string',
        ]);

        \App\Models\Training::create($data);

        return back()->with('success', 'Formation ajoutée avec succès.');
    }

    // ── Archives
    public function archives(): Response
    {
        return Inertia::render('HR/Archives', [
            'employees' => User::onlyTrashed()->with('department')->get(),
        ]);
    }
}