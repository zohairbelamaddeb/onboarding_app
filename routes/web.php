<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\HRController;
use App\Http\Controllers\ITController;
use Illuminate\Support\Facades\Route;

// ── Racine → Login ──────────────────────────────────────────────
Route::get('/', fn () => redirect()->route('login'));

// ── Dashboard générique (Redirection dynamique selon le rôle, fallback Breeze) ──────────
Route::get('/dashboard', function () {
    return match (auth()->user()->role) {
        'rh'       => redirect()->route('hr.dashboard'),
        'it'       => redirect()->route('it.dashboard'),
        default    => redirect()->route('employee.dashboard'),
    };
})->middleware(['auth', 'verified'])->name('dashboard');

// ── Profil ──────────────────────────────────────────────────────
Route::middleware('auth')->group(function () {
    Route::get('/profile',    [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile',  [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// ── Employee routes ─────────────────────────────────────────────
Route::middleware('auth')->prefix('employee')->name('employee.')->group(function () {
    Route::get('/dashboard', [EmployeeController::class, 'dashboard'])->name('dashboard');
    Route::get('/trainings', [EmployeeController::class, 'trainings'])->name('trainings');
    Route::get('/workflow',  [EmployeeController::class, 'workflow'])->name('workflow');
    Route::post('/trainings/{training}/complete', [EmployeeController::class, 'completeTraining'])->name('trainings.complete');
});

// ── HR routes (auth + role:rh) ──────────────────────────────────
Route::middleware(['auth', 'role:rh'])->prefix('hr')->name('hr.')->group(function () {
    Route::get('/dashboard',             [HRController::class, 'dashboard'])->name('dashboard');
    Route::get('/employees',             [HRController::class, 'index'])->name('employees');
    Route::get('/workflows',             [HRController::class, 'workflows'])->name('workflows');
    Route::get('/trainings',             [HRController::class, 'trainings'])->name('trainings');
    Route::post('/trainings',            [HRController::class, 'storeTraining'])->name('trainings.store');
    Route::get('/archives',              [HRController::class, 'archives'])->name('archives');
    Route::get('/employees/create',      [HRController::class, 'create'])->name('profile.create');
    Route::post('/employees',            [HRController::class, 'store'])->name('employees.store');
    Route::get('/employees/{employee}',  [HRController::class, 'show'])->name('employees.show');
    Route::get('/employees/{employee}/edit', [HRController::class, 'edit'])->name('employees.edit');
    Route::put('/employees/{employee}',  [HRController::class, 'update'])->name('employees.update');
    Route::delete('/employees/{employee}', [HRController::class, 'destroy'])->name('employees.destroy');
    Route::post('/employees/{id}/restore', [HRController::class, 'restore'])->name('employees.restore');
    Route::patch('/steps/{step}/validate', [HRController::class, 'validateStep'])->name('steps.validate');
});

// ── IT routes (auth + role:it) ──────────────────────────────────
Route::middleware(['auth', 'role:it'])->prefix('it')->name('it.')->group(function () {
    Route::get('/dashboard',                       [ITController::class, 'index'])->name('dashboard');
    Route::get('/tasks',                           [ITController::class, 'tasks'])->name('tasks.index');
    Route::get('/assets',                          [ITController::class, 'assets'])->name('assets.index');
    Route::get('/settings',                        [ITController::class, 'settings'])->name('settings.index');
    Route::get('/employees/{employee}/configure',  [ITController::class, 'configure'])->name('employees.configure');
    Route::post('/employees/{employee}/configure', [ITController::class, 'saveConfiguration'])->name('employees.save');
});

require __DIR__.'/auth.php';
