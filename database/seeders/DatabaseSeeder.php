<?php

namespace Database\Seeders;

use App\Models\Listing;
use App\Models\SellerProfile;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(CategorySeeder::class);

        // Create demo buyer
        $buyer = User::firstOrCreate(
            ['email' => 'buyer@example.com'],
            [
                'name' => 'Demo Buyer',
                'password' => bcrypt('Password1!'),
                'email_verified_at' => now(),
                'role' => 'buyer',
            ]
        );

        if ($buyer->addresses()->count() === 0) {
            $buyer->addresses()->create([
                'label' => 'home',
                'name' => 'Demo Buyer',
                'address_line_1' => '123 Main Street',
                'city' => 'Sydney',
                'state' => 'NSW',
                'postal_code' => '2000',
                'country' => 'AU',
                'is_default' => true,
            ]);
        }

        // Create demo sellers
        $seller = User::firstOrCreate(
            ['email' => 'seller@example.com'],
            [
                'name' => 'AI Solutions Co',
                'password' => bcrypt('Password1!'),
                'email_verified_at' => now(),
                'role' => 'seller',
            ]
        );

        SellerProfile::firstOrCreate(
            ['user_id' => $seller->id],
            [
                'business_name' => 'AI Solutions Co',
                'slug' => 'ai-solutions-co',
                'description' => 'We build cutting-edge AI agents and automation workflows that help businesses scale.',
                'country' => 'AU',
                'contact_email' => 'seller@example.com',
            ]
        );

        $seller2 = User::firstOrCreate(
            ['email' => 'seller2@example.com'],
            [
                'name' => 'AutomateHub',
                'password' => bcrypt('Password1!'),
                'email_verified_at' => now(),
                'role' => 'seller',
            ]
        );

        SellerProfile::firstOrCreate(
            ['user_id' => $seller2->id],
            [
                'business_name' => 'AutomateHub',
                'slug' => 'automatehub',
                'description' => 'Premium automation workflows and integrations for modern teams.',
                'country' => 'US',
                'contact_email' => 'seller2@example.com',
            ]
        );

        // Delete old listings
        Listing::query()->forceDelete();

        // Map category slugs to IDs
        $catMap = \App\Models\Category::pluck('id', 'slug')->toArray();

        $sampleListings = [
            // AI Agents
            ['title' => 'GPT-4 Customer Service Chatbot', 'price' => 299.00, 'category' => 'chatbots', 'seller' => $seller->id, 'tags' => ['chatbot', 'gpt-4', 'customer-service'], 'description' => 'A production-ready customer service chatbot powered by GPT-4. Handles FAQs, order inquiries, returns, and escalations. Includes a customizable knowledge base, multi-language support, and seamless handoff to human agents. Deploys to your website in under 10 minutes.'],
            ['title' => 'AI Voice Agent for Inbound Calls', 'price' => 499.00, 'category' => 'voice-agents', 'seller' => $seller->id, 'tags' => ['voice', 'phone', 'ai-agent'], 'description' => 'Intelligent voice agent that answers inbound phone calls, qualifies leads, books appointments, and routes calls. Built with natural-sounding speech synthesis and real-time transcription. Integrates with Twilio and major VoIP providers.'],
            ['title' => 'Deep Research Agent', 'price' => 199.00, 'category' => 'research-agents', 'seller' => $seller2->id, 'tags' => ['research', 'analysis', 'web-scraping'], 'description' => 'Autonomous research agent that gathers, synthesizes, and summarizes information from multiple sources. Generates comprehensive reports with citations. Perfect for market research, competitive analysis, and due diligence.'],
            ['title' => 'AI Code Review Assistant', 'price' => 149.00, 'category' => 'coding-assistants', 'seller' => $seller->id, 'tags' => ['code-review', 'github', 'developer'], 'description' => 'Automated code review agent that integrates with GitHub PRs. Catches bugs, security vulnerabilities, performance issues, and style violations. Learns from your codebase conventions over time.'],
            ['title' => 'Data Analyst Agent', 'price' => 349.00, 'category' => 'data-analysis-agents', 'seller' => $seller2->id, 'tags' => ['data', 'analytics', 'sql'], 'description' => 'Ask questions about your data in plain English. This agent connects to your database, writes SQL queries, generates visualizations, and delivers insights. Supports PostgreSQL, MySQL, and BigQuery.'],

            // Automation Workflows
            ['title' => 'Smart Email Responder Workflow', 'price' => 79.00, 'category' => 'email-automation', 'seller' => $seller2->id, 'tags' => ['email', 'automation', 'ai-reply'], 'description' => 'Automated email triage and response workflow. Categorizes incoming emails, drafts context-aware replies, and routes urgent items to the right team member. Connects to Gmail and Outlook via API.'],
            ['title' => 'ETL Data Pipeline Builder', 'price' => 249.00, 'category' => 'data-pipelines', 'seller' => $seller->id, 'tags' => ['etl', 'data-pipeline', 'automation'], 'description' => 'Visual drag-and-drop data pipeline builder with 50+ pre-built connectors. Automate data extraction, transformation, and loading across your entire tech stack. Includes scheduling, error handling, and monitoring.'],
            ['title' => 'Invoice Processing Automation', 'price' => 189.00, 'category' => 'document-processing', 'seller' => $seller2->id, 'tags' => ['invoice', 'ocr', 'automation'], 'description' => 'End-to-end invoice processing workflow using AI-powered OCR. Extracts line items, validates against POs, and pushes to your accounting software. Handles 50+ invoice formats out of the box.'],
            ['title' => 'Zapier + AI Mega Workflow Pack', 'price' => 129.00, 'category' => 'integration-workflows', 'seller' => $seller->id, 'tags' => ['zapier', 'integration', 'no-code'], 'description' => 'Collection of 25 ready-to-use Zapier workflows enhanced with AI steps. Includes lead enrichment, content repurposing, social media posting, CRM updates, and notification routing.'],

            // Marketing
            ['title' => 'AI Blog & Social Content Generator', 'price' => 99.00, 'category' => 'content-generation', 'seller' => $seller->id, 'tags' => ['content', 'blog', 'social-media'], 'description' => 'Generate SEO-optimized blog posts, LinkedIn articles, Twitter threads, and Instagram captions from a single brief. Maintains your brand voice with fine-tunable style settings. Includes a content calendar and publishing scheduler.'],
            ['title' => 'Automated SEO Audit & Fix Agent', 'price' => 199.00, 'category' => 'seo-tools', 'seller' => $seller2->id, 'tags' => ['seo', 'audit', 'optimization'], 'description' => 'Comprehensive SEO audit agent that crawls your site, identifies technical issues, suggests content improvements, and auto-generates meta descriptions and alt tags. Provides a prioritized action plan with estimated traffic impact.'],
            ['title' => 'Social Media Scheduler with AI Captions', 'price' => 59.00, 'category' => 'social-media', 'seller' => $seller->id, 'tags' => ['social-media', 'scheduling', 'captions'], 'description' => 'Schedule posts across Instagram, Twitter, LinkedIn, and TikTok with AI-generated captions and hashtags. Includes best-time-to-post recommendations and engagement analytics.'],
            ['title' => 'Google Ads AI Optimizer', 'price' => 349.00, 'category' => 'ad-optimization', 'seller' => $seller2->id, 'tags' => ['google-ads', 'ppc', 'optimization'], 'description' => 'AI agent that continuously optimizes your Google Ads campaigns. Adjusts bids, pauses underperforming keywords, suggests new ad copy variations, and manages budget allocation for maximum ROAS.'],

            // Sales
            ['title' => 'AI Lead Scoring & Enrichment Engine', 'price' => 279.00, 'category' => 'lead-generation', 'seller' => $seller->id, 'tags' => ['leads', 'scoring', 'enrichment'], 'description' => 'Automatically score and enrich leads from any source. Uses AI to predict conversion likelihood, appends firmographic and technographic data, and syncs enriched profiles to your CRM in real time.'],
            ['title' => 'CRM Auto-Pilot Workflow', 'price' => 199.00, 'category' => 'crm-automation', 'seller' => $seller2->id, 'tags' => ['crm', 'salesforce', 'hubspot'], 'description' => 'Automate CRM data entry, follow-up reminders, deal stage updates, and activity logging. Integrates with Salesforce, HubSpot, and Pipedrive. Saves sales reps 5+ hours per week.'],
            ['title' => 'AI Proposal & Quote Builder', 'price' => 159.00, 'category' => 'proposal-builders', 'seller' => $seller->id, 'tags' => ['proposal', 'quote', 'document'], 'description' => 'Generate professional proposals and quotes in minutes. AI fills in project scope, pricing tables, case studies, and terms based on your templates and CRM data. Includes e-signature and tracking.'],
            ['title' => 'Cold Outreach Personalization Agent', 'price' => 129.00, 'category' => 'outreach-tools', 'seller' => $seller2->id, 'tags' => ['outreach', 'cold-email', 'personalization'], 'description' => 'AI agent that researches prospects, crafts hyper-personalized cold emails, and manages multi-step sequences. Achieves 3x higher reply rates compared to generic templates.'],

            // Operations
            ['title' => 'AI Project Manager Bot', 'price' => 229.00, 'category' => 'project-management', 'seller' => $seller->id, 'tags' => ['project-management', 'jira', 'asana'], 'description' => 'Automated project management assistant that creates tasks from meeting notes, tracks blockers, sends daily standups, and generates progress reports. Integrates with Jira, Asana, and Linear.'],
            ['title' => 'AI Resume Screener & Shortlister', 'price' => 179.00, 'category' => 'hr-recruiting', 'seller' => $seller2->id, 'tags' => ['hr', 'recruiting', 'resume-screening'], 'description' => 'Upload a job description and get AI-ranked candidate shortlists in minutes. Screens resumes for skills, experience, and culture fit. Reduces time-to-shortlist by 80%.'],
            ['title' => 'Automated Bookkeeping Workflow', 'price' => 149.00, 'category' => 'finance-accounting', 'seller' => $seller->id, 'tags' => ['bookkeeping', 'finance', 'xero'], 'description' => 'AI-powered bookkeeping that categorizes transactions, reconciles accounts, and generates financial reports. Connects to Xero, QuickBooks, and major banks. Includes monthly close automation.'],

            // Customer Support
            ['title' => 'Multi-Channel Support Bot', 'price' => 249.00, 'category' => 'help-desk-bots', 'seller' => $seller->id, 'tags' => ['support', 'chatbot', 'multi-channel'], 'description' => 'Deploy a single AI support agent across your website, Slack, WhatsApp, and email. Resolves 70%+ of Tier-1 tickets automatically. Includes CSAT surveys and handoff to human agents.'],
            ['title' => 'Intelligent Ticket Router', 'price' => 119.00, 'category' => 'ticket-routing', 'seller' => $seller2->id, 'tags' => ['ticketing', 'routing', 'zendesk'], 'description' => 'AI-powered ticket routing that classifies incoming support requests by urgency, topic, and customer tier, then assigns to the right agent or team. Integrates with Zendesk, Freshdesk, and Intercom.'],
            ['title' => 'AI Knowledge Base Builder', 'price' => 179.00, 'category' => 'knowledge-base', 'seller' => $seller->id, 'tags' => ['knowledge-base', 'documentation', 'self-service'], 'description' => 'Automatically generate and maintain a customer-facing knowledge base from your support tickets, internal docs, and product changelog. Keeps articles fresh and suggests gaps in coverage.'],
            ['title' => 'Real-Time Sentiment Dashboard', 'price' => 199.00, 'category' => 'sentiment-analysis', 'seller' => $seller2->id, 'tags' => ['sentiment', 'analytics', 'nps'], 'description' => 'Monitor customer sentiment in real time across support tickets, reviews, social mentions, and NPS surveys. AI highlights emerging issues, tracks sentiment trends, and triggers alerts on negative spikes.'],
        ];

        foreach ($sampleListings as $item) {
            $categoryId = $catMap[$item['category']] ?? null;
            if (!$categoryId) continue;

            Listing::create([
                'seller_id' => $item['seller'],
                'category_id' => $categoryId,
                'title' => $item['title'],
                'slug' => Str::slug($item['title']),
                'description' => $item['description'],
                'price' => $item['price'],
                'compare_at_price' => null,
                'status' => 'active',
                'condition' => 'new',
                'quantity' => rand(10, 100),
                'low_stock_threshold' => 5,
                'tags' => $item['tags'],
                'shipping_info' => 'Instant digital delivery',
                'estimated_delivery' => 'Immediate access after purchase',
            ]);
        }
    }
}
