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

    // ── Dashboard HR (vue globale des employés en cours)
    public function dashboard(Request $request): Response
    {
        $search = $request->input('search');

        // Requête de base pour tous les employés actifs
        $allEmployeesQuery = User::where('role', 'employee')
            ->whereNull('deleted_at')
            ->where('is_manager', false);

        // Statistiques globales de la compagnie (indépendantes du filtre de recherche)
        $totalEmployeesCount = (clone $allEmployeesQuery)->count();

        // Un dossier est considéré validé si l'étape 6 est complétée
        $completedEmployeesCount = (clone $allEmployeesQuery)
            ->whereHas('workflowSteps', function ($q) {
                $q->where('step_number', 6)->where('status', 'completed');
            })->count();

        $inProgressEmployeesCount = (clone $allEmployeesQuery)
            ->whereDoesntHave('workflowSteps', function ($q) {
                $q->where('step_number', 6)->where('status', 'completed');
            })->count();

        // Calculer la progression moyenne de ceux qui sont en cours d'intégration
        $activeEmployeesWithSteps = (clone $allEmployeesQuery)
            ->whereDoesntHave('workflowSteps', function ($q) {
                $q->where('step_number', 6)->where('status', 'completed');
            })
            ->withCount([
                'workflowSteps as total_steps',
                'workflowSteps as completed_steps' => fn ($q) => $q->where('status', 'completed'),
            ])
            ->get();

        $totalProgress = 0;
        foreach ($activeEmployeesWithSteps as $emp) {
            $progress = $emp->total_steps ? ($emp->completed_steps / $emp->total_steps) * 100 : 0;
            $totalProgress += $progress;
        }
        $avgProgress = $activeEmployeesWithSteps->count() > 0
            ? (int) round($totalProgress / $activeEmployeesWithSteps->count())
            : 0;

        // Requête pour la liste filtrée à afficher sur le dashboard (uniquement les actifs en onboarding)
        $employeesQuery = (clone $allEmployeesQuery)
            ->whereDoesntHave('workflowSteps', function ($q) {
                $q->where('step_number', 6)->where('status', 'completed');
            });

        if ($search) {
            $employeesQuery->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('personal_email', 'like', "%{$search}%");
            });
        }

        $employees = $employeesQuery
            ->with(['department', 'manager'])
            ->withCount([
                'workflowSteps as total_steps',
                'workflowSteps as completed_steps' => fn ($q) => $q->where('status', 'completed'),
            ])
            ->latest()
            ->get()
            ->map(function ($u) {
                $actualProgress = $u->total_steps
                    ? (int) round(($u->completed_steps / $u->total_steps) * 100)
                    : 0;

                return [
                    'id'              => $u->id,
                    'name'            => $u->name,
                    'email'           => $u->email,
                    'personal_email'  => $u->personal_email,
                    'department'      => $u->department?->name ?? '—',
                    'manager'         => $u->manager?->name ?? '—',
                    'progress'        => $actualProgress,
                    'total_steps'     => $u->total_steps,
                    'completed_steps' => $u->completed_steps,
                    'is_complete'     => false,
                ];
            })
            ->values();

        return Inertia::render('HR/Dashboard', [
            'employees' => $employees,
            'stats' => [
                'total' => $totalEmployeesCount,
                'completed' => $completedEmployeesCount,
                'in_progress' => $inProgressEmployeesCount,
                'avg_progress' => $avgProgress,
            ],
            'filters' => ['search' => $search],
        ]);
    }

    // ── Liste employés (en cours uniquement)
    public function index(Request $request): Response
    {
        $search = $request->input('search');

        $employees = User::where('role', 'employee')
            ->whereNull('deleted_at')
            ->where('is_manager', false)
            ->whereDoesntHave('workflowSteps', function ($q) {
                $q->where('step_number', 6)->where('status', 'completed');
            })
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%")
                      ->orWhere('personal_email', 'like', "%{$search}%");
                });
            })
            ->with(['department', 'workflowSteps'])
            ->withCount([
                'workflowSteps as total_steps',
                'workflowSteps as completed_steps' => fn ($q) => $q->where('status', 'completed'),
            ])
            ->latest()
            ->paginate(10)
            ->withQueryString()
            ->through(function ($u) {
                $actualProgress = $u->total_steps
                    ? (int) round(($u->completed_steps / $u->total_steps) * 100)
                    : 0;

                return [
                    'id'              => $u->id,
                    'name'            => $u->name,
                    'email'           => $u->email,
                    'personal_email'  => $u->personal_email,
                    'department'      => $u->department,
                    'employment_type' => $u->employment_type,
                    'progress'        => $actualProgress,
                    'total_steps'     => $u->total_steps,
                    'completed_steps' => $u->completed_steps,
                    'is_complete'     => false,
                ];
            });

        return Inertia::render('HR/EmployeesList', [
            'employees' => $employees,
            'filters'   => ['search' => $search],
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
            'managers' => User::where('is_manager', true)->get(['id', 'name', 'department_id']),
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
            'start_date' => 'nullable|date',
        ]);

        $employee = User::create([
            ...$data,
            'role' => 'employee',
            'password' => null,
        ]);

        $this->onboarding->createWorkflowSteps($employee);
        $this->onboarding->assignTrainings($employee);
        $this->onboarding->autoCompleteStep($employee, 1);
        $this->onboarding->onStepManuallyValidated($employee, 1);

        return redirect()->route('hr.dashboard')
            ->with('success', 'employé créé avec succès.');
    }

    public function edit(User $employee): Response
    {
        abort_if($employee->role !== 'employee', 404);

        return Inertia::render('HR/EditEmployee', [
            'employee' => $employee->load('department'),
            'departments' => Department::all(),
            'managers' => User::where('is_manager', true)->get(['id', 'name', 'department_id']),
        ]);
    }

    public function update(Request $request, User $employee)
    {
        abort_if($employee->role !== 'employee', 404);

        $employee->update($request->all());

        return redirect()->route('hr.dashboard')->with('success', 'employé mis à jour.');
    }

    public function destroy(User $employee)
    {
        abort_if($employee->role !== 'employee', 404);

        $employee->delete();

        return back()->with('success', 'employé archivé.');
    }

    public function restore(int $id)
    {
        User::onlyTrashed()->findOrFail($id)->restore();
        return back()->with('success', 'employé restauré avec succès.');
    }

    public function forceDelete(int $id)
    {
        $user = User::withTrashed()->findOrFail($id);
        $user->forceDelete();
        return back()->with('success', 'employé supprimé définitivement.');
    }

    public function validateStep(WorkflowStep $step)
    {
        abort_if($step->status === 'completed', 422);

        $step->update(['status' => 'completed']);

        $this->onboarding->onStepManuallyValidated($step->user, $step->step_number);

        return back()->with('success', 'étape validée.');
    }

    // ── Workflows
    public function workflows(Request $request): Response
    {
        $search = $request->input('search');

        $employees = User::where('role', 'employee')
            ->whereNull('deleted_at')
            ->where('is_manager', false)
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%")
                      ->orWhere('personal_email', 'like', "%{$search}%");
                });
            })
            ->with('department')
            ->latest()
            ->get()
            ->filter(function ($u) {
                $isDossierValidated = $u->workflowSteps()->where('step_number', 6)->where('status', 'completed')->exists();
                $total = $u->workflowSteps()->count();
                $completed = $u->workflowSteps()->where('status', 'completed')->count();
                $progress = $total ? ($completed / $total) * 100 : 0;
                return !($isDossierValidated || $progress >= 100);
            })
            ->map(function ($u) {
                $total = $u->workflowSteps()->count();
                $completed = $u->workflowSteps()->where('status', 'completed')->count();
                $currentStep = $u->workflowSteps()->where('status', 'pending')->orderBy('step_number')->first();
                
                $actualProgress = $total ? (int) round(($completed / $total) * 100) : 0;

                return [
                    'id'           => $u->id,
                    'name'         => $u->name,
                    'department'   => $u->department,
                    'progress'     => $actualProgress,
                    'current_step' => $currentStep ? $currentStep->title : 'en attente',
                    'is_complete'  => false,
                ];
            })
            ->values();

        return Inertia::render('HR/Workflows', [
            'employees' => [
                'data' => $employees,
                'total' => $employees->count(),
                'links' => [], 
            ],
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
            'title'           => 'required|string',
            'description'     => 'required|string',
            'target_audience' => 'required|string',
            'content_type'    => 'required|in:video,pdf,link,text',
            'content_file'    => 'nullable|file|mimes:pdf,mp4,mov,avi,mkv|max:102400', // Max 100MB
            'content_url'     => 'nullable|string',
            'content_body'    => 'nullable|string',
        ]);

        if ($request->hasFile('content_file')) {
            $path = $request->file('content_file')->store('trainings', 'public');
            $data['content_url'] = '/storage/' . $path;
        }

        \App\Models\Training::create($data);

        return back()->with('success', 'Formation ajoutée avec succès.');
    }

    // ── Archives (Inclut les supprimés ET les terminés)
    public function archives(Request $request): Response
    {
        $search = $request->input('search');

        $archivedUsers = User::withTrashed()
            ->where('role', 'employee')
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%")
                      ->orWhere('personal_email', 'like', "%{$search}%");
                });
            })
            ->with(['department', 'workflowSteps'])
            ->get()
            ->filter(function ($u) {
                $isCompleted = $u->workflowSteps()->where('step_number', 6)->where('status', 'completed')->exists();
                $total = $u->workflowSteps()->count();
                $completed = $u->workflowSteps()->where('status', 'completed')->count();
                $progress = $total ? ($completed / $total) * 100 : 0;
                
                return $u->trashed() || $isCompleted || $progress >= 100;
            })
            ->map(function ($u) {
                $step6 = $u->workflowSteps()->where('step_number', 6)->first();
                return [
                    'id'             => $u->id,
                    'name'           => $u->name,
                    'personal_email' => $u->personal_email,
                    'department'     => $u->department?->name,
                    'status'         => $u->trashed() ? 'deleted' : 'completed',
                    'start_date'     => $u->start_date ? $u->start_date->format('Y-m-d') : '—',
                    'completed_date' => ($u->trashed() ? $u->deleted_at : ($step6?->updated_at ?? $u->updated_at))->format('Y-m-d'),
                ];
            })
            ->values();

        return Inertia::render('HR/Archives', [
            'employees' => $archivedUsers,
            'filters' => ['search' => $search],
        ]);
    }
}