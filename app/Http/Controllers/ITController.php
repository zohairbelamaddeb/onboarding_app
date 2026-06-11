<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\OnboardingService;
use App\Mail\CredentialsEmail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ITController extends Controller
{
    public function __construct(private readonly OnboardingService $onboarding) {}

    // ── Dashboard IT (KPIs simples)
    public function index(): Response
    {
        $pending = User::where('role', 'employee')
            ->whereHas('workflowSteps', function ($q) {
                $q->where('step_number', 3)
                  ->where('status', 'pending');
            })
            ->count();

        $completedThisMonth = User::where('role', 'employee')
            ->whereHas('workflowSteps', function ($q) {
                $q->where('step_number', 3)
                  ->where('status', 'completed')
                  ->whereMonth('updated_at', now()->month)
                  ->whereYear('updated_at', now()->year);
            })
            ->count();

        $totalCompleted = User::where('role', 'employee')
            ->whereHas('workflowSteps', function ($q) {
                $q->where('step_number', 3)
                  ->where('status', 'completed');
            })
            ->count();

        return Inertia::render('IT/Dashboard', [
            'stats' => [
                'pending'              => $pending,
                'completed_this_month' => $completedThisMonth,
                'total_completed'      => $totalCompleted,
            ],
        ]);
    }

    // ── Liste des tâches IT
    public function tasks(Request $request): Response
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
            ->whereHas('workflowSteps', function ($q) {
                $q->where('step_number', 3)
                  ->where('status', 'pending');
            })
            ->latest()
            ->get();

        return Inertia::render('IT/Tasks', [
            'employees' => $employees,
            'filters' => ['search' => $search],
        ]);
    }

    public function assets(): Response
    {
        return Inertia::render('IT/Assets');
    }

    public function settings(Request $request): Response
    {
        $search = $request->input('search');

        $history = User::where('role', 'employee')
            ->where('is_manager', false)
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%")
                      ->orWhere('personal_email', 'like', "%{$search}%");
                });
            })
            ->whereHas('workflowSteps', function ($q) {
                $q->where('step_number', 3)
                  ->where('status', 'completed');
            })
            ->with('department')
            ->latest('updated_at')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('IT/Settings', [
            'history' => $history,
            'filters' => ['search' => $search],
        ]);
    }

    // ── Formulaire de configuration IT
    public function configure(User $employee): Response
    {
        abort_if($employee->role !== 'employee', 404);

        $step3 = $employee->workflowSteps()
            ->where('step_number', 3)
            ->first();

        abort_if(!$step3, 404);

        $suggestedEmail = Str::slug($employee->name, '.') . '@company.com';

        return Inertia::render('IT/ConfigureEmployee', [
            'employee' => $employee->load('department'),
            'suggestedEmail' => $suggestedEmail,
        ]);
    }

    // ── Sauvegarde configuration IT
    public function saveConfiguration(Request $request, User $employee)
    {
        abort_if($employee->role !== 'employee', 404);

        $data = $request->validate([
            'professional_email' => 'required|email|unique:users,email,' . $employee->id,
            'pc_type' => 'nullable|string',
            'pc_name' => 'nullable|string',
            'pc_username' => 'nullable|string',
            'pc_password' => 'nullable|string',
        ]);

        // Mot de passe généré pour l’employé
        $plainPassword = Str::lower(Str::slug($employee->name)) . rand(100, 999);

        // Mise à jour utilisateur
        $employee->update([
            'email' => $data['professional_email'],
            'password' => Hash::make($plainPassword),
            'it_equipment' => [
                'pc_type' => $data['pc_type'] ?? null,
                'pc_name' => $data['pc_name'] ?? null,
                'pc_username' => $data['pc_username'] ?? null,
                'pc_password' => $data['pc_password'] ?? null,
            ],
        ]);

        // Étape IT complétée
        $employee->workflowSteps()
            ->where('step_number', 3)
            ->update(['status' => 'completed']);

        // Envoi email credentials
        Mail::to($employee->personal_email)
            ->send(new CredentialsEmail($employee, $plainPassword));

        // Étape suivante automatique
        $this->onboarding->autoCompleteStep($employee, 4);

        return redirect()->route('it.dashboard')
            ->with('success', 'Configuration IT enregistrée avec succès.');
    }
}