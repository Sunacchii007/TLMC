<?php

namespace Database\Seeders;

use App\Models\Result;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ResultSeeder extends Seeder
{
    public function run(): void
    {
        $adminId = User::query()->where('role', 'admin')->value('id');

        $items = [
            [
                'title' => 'Board performance uplift',
                'description' => "Improved board cadence, decision quality, and strategic alignment across key committees.\n\nDelivered clearer governance rhythms and faster execution.",
            ],
            [
                'title' => 'Executive team alignment',
                'description' => "Aligned leadership priorities and operating model to reduce friction and accelerate delivery.\n\nEstablished shared KPIs and decision rights.",
            ],
            [
                'title' => 'Strategy-to-execution reset',
                'description' => "Turned a stalled strategy into an actionable execution plan with measurable milestones.\n\nCreated a delivery roadmap and accountability structure.",
            ],
            [
                'title' => 'Leadership capability build',
                'description' => "Developed leadership capabilities through targeted programs and coaching.\n\nImproved management depth and succession readiness.",
            ],
            [
                'title' => 'Operating model simplification',
                'description' => "Simplified the operating model to reduce complexity and improve cross-functional throughput.\n\nClarified roles, interfaces, and governance.",
            ],
            [
                'title' => 'Stakeholder confidence restore',
                'description' => "Rebuilt stakeholder confidence through transparent performance reporting and governance improvements.\n\nStrengthened leadership communication and follow-through.",
            ],
        ];

        foreach ($items as $item) {
            $slug = Str::slug($item['title']);

            Result::query()->updateOrCreate(
                ['slug' => $slug],
                [
                    'title' => $item['title'],
                    'description' => $item['description'],
                    'image' => null,
                    'created_by' => $adminId,
                ]
            );
        }
    }
}
