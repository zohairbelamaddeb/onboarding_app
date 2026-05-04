<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends Factory<User>
 */
class UserFactory extends Factory
{
    protected static ?string $password;

    public function definition(): array
    {
        $name = fake()->name();
        return [
            'name'             => $name,
            'personal_email'   => fake()->unique()->safeEmail(),
            'email'            => null,  // Set by IT at step 3
            'email_verified_at' => now(),
            'password'         => null,  // Set by IT at step 3
            'role'             => 'employee',
            'employment_type'  => fake()->randomElement(['cdi', 'cdd', 'stagiaire']),
            'department'       => fake()->randomElement(['Développement', 'Marketing', 'Finance', 'RH', 'Commercial']),
            'start_date'       => fake()->dateTimeBetween('now', '+1 month')->format('Y-m-d'),
            'remember_token'   => Str::random(10),
        ];
    }

    public function unverified(): static
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
        ]);
    }
}
