<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = (string) env('ADMIN_SEED_EMAIL', 'admin@tlmc.local');
        $firstName = (string) env('ADMIN_SEED_FIRST_NAME', 'Admin');
        $lastName = (string) env('ADMIN_SEED_LAST_NAME', 'User');
        $country = env('ADMIN_SEED_COUNTRY');

        $existing = User::query()->where('email', $email)->first();

        $password = env('ADMIN_SEED_PASSWORD');
        if (!is_string($password) || trim($password) === '') {
            if (app()->environment('production')) {
                throw new \RuntimeException('ADMIN_SEED_PASSWORD is required in production when running the seeder.');
            }

            $password = Str::random(20);
            $this->command?->warn('ADMIN_SEED_PASSWORD not set; generated a random password for the seeded admin.');
        }

        $overwritePassword = filter_var(env('ADMIN_SEED_OVERWRITE_PASSWORD', false), FILTER_VALIDATE_BOOL);

        $payload = [
            'role' => 'admin',
            'first_name' => $firstName,
            'last_name' => $lastName,
            'country' => is_string($country) ? $country : '',
            'programs_chosen' => [],
        ];

        if (!$existing || $overwritePassword) {
            $payload['password'] = $password;
        }

        $user = User::query()->updateOrCreate(
            ['email' => $email],
            $payload
        );

        $this->command?->info("Seeded admin user: {$user->email}");

        if (!$existing || $overwritePassword) {
            $this->command?->info("Admin password: {$password}");
        } else {
            $this->command?->info('Admin password unchanged (set ADMIN_SEED_OVERWRITE_PASSWORD=true to force reset).');
        }
    }
}
