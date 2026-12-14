<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

class CreateAdminCommand extends Command
{
    protected $signature = 'himswad:admin {email} {--name=HimSwad Admin}';

    protected $description = 'Create the first HimSwad admin without changing an existing password';

    public function handle(): int
    {
        $email = (string) $this->argument('email');
        $password = (string) env('HIMSWAD_ADMIN_PASSWORD', '');

        if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->error('A valid admin email is required.');

            return self::FAILURE;
        }

        $existing = User::query()->where('email', $email)->first();

        if ($existing) {
            if (! $existing->isAdmin()) {
                $existing->update(['role' => 'admin']);
            }

            $this->info('Admin account already exists. The password was not changed.');

            return self::SUCCESS;
        }

        if ($password === '') {
            $this->error('HIMSWAD_ADMIN_PASSWORD is empty, so the admin account was not created.');

            return self::FAILURE;
        }

        User::query()->create([
            'name' => (string) $this->option('name'),
            'email' => $email,
            'password' => $password,
            'role' => 'admin',
            'email_verified_at' => now(),
        ]);

        $this->info('Admin account created.');

        return self::SUCCESS;
    }
}
