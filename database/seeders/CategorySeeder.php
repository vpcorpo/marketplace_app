<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        // Remove old categories
        Category::query()->delete();

        $categories = [
            ['name' => 'AI Agents', 'slug' => 'ai-agents', 'icon' => 'cpu', 'children' => [
                ['name' => 'Chatbots', 'slug' => 'chatbots'],
                ['name' => 'Voice Agents', 'slug' => 'voice-agents'],
                ['name' => 'Research Agents', 'slug' => 'research-agents'],
                ['name' => 'Coding Assistants', 'slug' => 'coding-assistants'],
                ['name' => 'Data Analysis Agents', 'slug' => 'data-analysis-agents'],
            ]],
            ['name' => 'Automation Workflows', 'slug' => 'automation-workflows', 'icon' => 'zap', 'children' => [
                ['name' => 'Email Automation', 'slug' => 'email-automation'],
                ['name' => 'Data Pipelines', 'slug' => 'data-pipelines'],
                ['name' => 'Document Processing', 'slug' => 'document-processing'],
                ['name' => 'Integration Workflows', 'slug' => 'integration-workflows'],
            ]],
            ['name' => 'Marketing', 'slug' => 'marketing', 'icon' => 'megaphone', 'children' => [
                ['name' => 'Content Generation', 'slug' => 'content-generation'],
                ['name' => 'SEO Tools', 'slug' => 'seo-tools'],
                ['name' => 'Social Media', 'slug' => 'social-media'],
                ['name' => 'Ad Optimization', 'slug' => 'ad-optimization'],
                ['name' => 'Email Marketing', 'slug' => 'email-marketing'],
            ]],
            ['name' => 'Sales', 'slug' => 'sales', 'icon' => 'chart', 'children' => [
                ['name' => 'Lead Generation', 'slug' => 'lead-generation'],
                ['name' => 'CRM Automation', 'slug' => 'crm-automation'],
                ['name' => 'Proposal Builders', 'slug' => 'proposal-builders'],
                ['name' => 'Outreach Tools', 'slug' => 'outreach-tools'],
            ]],
            ['name' => 'Operations', 'slug' => 'operations', 'icon' => 'settings', 'children' => [
                ['name' => 'Project Management', 'slug' => 'project-management'],
                ['name' => 'HR & Recruiting', 'slug' => 'hr-recruiting'],
                ['name' => 'Finance & Accounting', 'slug' => 'finance-accounting'],
                ['name' => 'Inventory Management', 'slug' => 'inventory-management'],
            ]],
            ['name' => 'Customer Support', 'slug' => 'customer-support', 'icon' => 'headset', 'children' => [
                ['name' => 'Help Desk Bots', 'slug' => 'help-desk-bots'],
                ['name' => 'Ticket Routing', 'slug' => 'ticket-routing'],
                ['name' => 'Knowledge Base', 'slug' => 'knowledge-base'],
                ['name' => 'Sentiment Analysis', 'slug' => 'sentiment-analysis'],
            ]],
        ];

        foreach ($categories as $index => $cat) {
            $children = $cat['children'] ?? [];
            unset($cat['children']);

            $parent = Category::create([
                ...$cat,
                'sort_order' => $index,
            ]);

            foreach ($children as $childIndex => $child) {
                Category::create([
                    ...$child,
                    'parent_id' => $parent->id,
                    'sort_order' => $childIndex,
                ]);
            }
        }
    }
}
