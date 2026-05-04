<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\WorkflowStep;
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

    // ── Assets ───────────────────────────────────────────────────
    public function assets(): Response
    {
        return Inertia::render('IT/Assets');
    }

    // ── Settings ─────────────────────────────────────────────────
    public function settings(): Response
    {
        return Inertia::render('IT/Settings');
    }

    // ── Dashboard : KPIs only ───────────────────────────────────────
    public function index(): Response
    {
        $pending = User::where('role', 'employee')
            ->whereHas('workflowSteps', fn ($q) =>
                $q->where('step_number', 3)->where('status', 'pending')
            )->count();

        $completedThisMonth = \App\Models\WorkflowStep::where('step_number', 3)
            ->where('status', 'completed')
            ->whereMonth('updated_at', now()->month)
            ->count();

        return Inertia::render('IT/Dashboard', [
            'stats' => [
                'pending'              => $pending,
                'completed_this_month' => $completedThisMonth,
            ],
        ]);
    }

    // ── Tasks : pending employees list ─────────────────────────────
    public function tasks(): Response
    {
        $employees = User::query()
            ->where('role', 'employee')
            ->whereHas('workflowSteps', fn ($q) =>
                $q->where('step_number', 3)->where('status', 'pending')
            )
            ->with(['department'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn (User $u) => [
                'id'              => $u->id,
                'name'            => $u->name,
                'personal_email'  => $u->personal_email,
                'department'      => $u->department?->name ?? '—',
                'employment_type' => $u->employment_type,
                'start_date'      => $u->start_date?->format('d/m/Y'),
            ]);

        return Inertia::render('IT/Tasks', [
            'employees' => $employees,
        ]);
    }

    // ── Show IT configuration form ─────────────────────────────────
    public function configure(User $employee): Response
    {
        abort_if($employee->role !== 'employee', 404);

        $step3 = $employee->workflowSteps()->where('step_number', 3)->first();
        abort_if(!$step3 || $step3->status === 'completed', 422, 'Cette étape a déjà été configurée.');

        // Pre-generate a suggestion for the professional email
        $suggestedEmail = Str::slug($employee->name, '.') . '@company.com';

        return Inertia::render('IT/ConfigureEmployee', [
            'employee'       => [
                'id'             => $employee->id,
                'name'           => $employee->name,
                'personal_email' => $employee->personal_email,
                'department'     => $employee->department?->name ?? '—',
            ],
            'suggestedEmail' => $suggestedEmail,
            'it_equipment'   => $employee->it_equipment ?? [],
        ]);
    }

    // ── Save IT configuration + trigger step 3 & 4 ────────────────
    public function saveConfiguration(Request $request, User $employee)
    {
        abort_if($employee->role !== 'employee', 404);

        $validated = $request->validate([
            'professional_email' => 'required|email|unique:users,email,' . $employee->id,
            'pc_type'            => 'nullable|string|max:100',
            'pc_name'            => 'nullable|string|max:100',
            'pc_username'        => 'nullable|string|max:100',
            'pc_password'        => 'nullable|string|max:100',
        ]);

        // Generate a plain-text password before hashing
        $plainPassword = Str::lower(Str::slug($employee->name)) . rand(100, 999);

        $employee->update([
            'email'        => $validated['professional_email'],
            'password'     => Hash::make($plainPassword),
            'it_equipment' => [
                'pc_type'     => $validated['pc_type'] ?? null,
                'pc_name'     => $validated['pc_name'] ?? null,
                'pc_username' => $validated['pc_username'] ?? null,
                'pc_password' => $validated['pc_password'] ?? null,
            ],
        ]);

        // Mark step 3 as completed
        $step3 = $employee->workflowSteps()->where('step_number', 3)->first();
        $step3->update(['status' => 'completed']);

        // Auto-complete step 4: send credentials email
        $employee->refresh(); // reload with new email & equipment
        Mail::to($employee->personal_email)->send(new CredentialsEmail($employee, $plainPassword));
        $this->onboarding->autoCompleteStep($employee, 4);

        return redirect()->route('it.dashboard')
            ->with('success', "Configuration IT de {$employee->name} sauvegardée. Email de credentials envoyé.");
    }
}
