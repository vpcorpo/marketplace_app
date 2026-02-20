import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

function ResourcesContent() {
    const guides = [
        {
            title: 'Getting Started with AI Agents',
            description: 'Learn how to evaluate, purchase, and deploy AI agents from the marketplace into your business workflows.',
            category: 'Guide',
            readTime: '8 min read',
        },
        {
            title: 'How to Build Automation Workflows',
            description: 'A step-by-step guide to combining multiple AI tools and automation workflows for maximum efficiency.',
            category: 'Tutorial',
            readTime: '12 min read',
        },
        {
            title: 'Selling on the Marketplace: Best Practices',
            description: 'Tips for listing your AI agents and automation workflows to attract buyers and generate revenue.',
            category: 'Guide',
            readTime: '10 min read',
        },
        {
            title: 'AI Agent Security & Compliance',
            description: 'Understanding data privacy, security best practices, and compliance when using third-party AI agents.',
            category: 'Whitepaper',
            readTime: '15 min read',
        },
        {
            title: 'ROI Calculator for AI Automation',
            description: 'Calculate the potential return on investment from implementing AI agents and automation in your organization.',
            category: 'Tool',
            readTime: '5 min read',
        },
        {
            title: 'Integration Patterns for AI Workflows',
            description: 'Common patterns for integrating AI agents with popular tools like Slack, Salesforce, HubSpot, and Zapier.',
            category: 'Tutorial',
            readTime: '10 min read',
        },
    ];

    return (
        <div className="bg-gray-50 py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                        Resources
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                        Guides, tutorials, and tools to help you get the most out of AI agents and automation.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {guides.map((guide) => (
                        <div
                            key={guide.title}
                            className="flex flex-col rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition hover:shadow-md"
                        >
                            <div className="flex items-center gap-2">
                                <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                                    {guide.category}
                                </span>
                                <span className="text-xs text-gray-400">
                                    {guide.readTime}
                                </span>
                            </div>
                            <h3 className="mt-4 text-lg font-semibold text-gray-900">
                                {guide.title}
                            </h3>
                            <p className="mt-2 flex-1 text-sm text-gray-600">
                                {guide.description}
                            </p>
                            <div className="mt-4">
                                <span className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500 cursor-pointer">
                                    Read more
                                    <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function Resources() {
    const { auth } = usePage().props;

    if (auth?.user) {
        return (
            <AuthenticatedLayout
                header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Resources</h2>}
            >
                <Head title="Resources" />
                <ResourcesContent />
            </AuthenticatedLayout>
        );
    }

    return (
        <>
            <Head title="Resources" />
            <div className="min-h-screen bg-gray-50">
                <nav className="bg-white shadow-sm">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                        <Link href="/" className="text-2xl font-bold text-gray-900">Marketplace</Link>
                        <div className="hidden items-center gap-8 sm:flex">
                            <Link href={route('home')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Home</Link>
                            <Link href={route('browse')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Explore</Link>
                            <Link href={route('resources')} className="text-sm font-medium text-indigo-600">Resources</Link>
                            <Link href={route('pricing')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Pricing</Link>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link href={route('login')} className="text-sm font-semibold text-gray-700 hover:text-gray-900">Log in</Link>
                            <Link href={route('register')} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">Register</Link>
                        </div>
                    </div>
                </nav>
                <ResourcesContent />
                <footer className="bg-white py-12 border-t border-gray-200">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Marketplace. All rights reserved.</p>
                            <div className="flex gap-6">
                                <Link href={route('about')} className="text-sm text-gray-500 hover:text-gray-700">About Us</Link>
                                <Link href={route('terms')} className="text-sm text-gray-500 hover:text-gray-700">Terms & Conditions</Link>
                                <Link href={route('privacy')} className="text-sm text-gray-500 hover:text-gray-700">Privacy Policy</Link>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
