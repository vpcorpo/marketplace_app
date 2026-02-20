import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

function AboutContent() {
    return (
        <div className="bg-gray-50 py-16">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
                    About Us
                </h1>

                <div className="mt-8 space-y-8 text-base leading-7 text-gray-700">
                    <p>
                        Marketplace is the leading platform for discovering, buying, and selling AI agents and automation workflows. We connect businesses with the tools they need to automate repetitive tasks, streamline operations, and unlock new levels of productivity.
                    </p>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
                        <p className="mt-3">
                            We believe that every business, regardless of size, should have access to powerful AI tools. Our mission is to democratize AI by creating a trusted marketplace where creators can share their innovations and buyers can find solutions that transform their workflows.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">What We Offer</h2>
                        <ul className="mt-3 list-disc space-y-2 pl-6">
                            <li><strong>AI Agents</strong> &mdash; Intelligent bots for customer support, sales, research, coding, and data analysis.</li>
                            <li><strong>Automation Workflows</strong> &mdash; Pre-built pipelines for email, data processing, document handling, and integrations.</li>
                            <li><strong>Marketing Tools</strong> &mdash; Content generation, SEO optimization, social media management, and ad optimization.</li>
                            <li><strong>Sales Tools</strong> &mdash; Lead scoring, CRM automation, proposal builders, and outreach personalization.</li>
                            <li><strong>Operations Tools</strong> &mdash; Project management, HR, finance, and inventory automation.</li>
                            <li><strong>Customer Support</strong> &mdash; Help desk bots, ticket routing, knowledge bases, and sentiment analysis.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Our Values</h2>
                        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {[
                                { title: 'Trust & Transparency', desc: 'Every listing is reviewed for quality. Sellers earn trust through verified reviews and ratings.' },
                                { title: 'Innovation First', desc: 'We stay at the cutting edge of AI, curating the best tools as the technology evolves.' },
                                { title: 'Community Driven', desc: 'Our marketplace thrives because of the creators and buyers who make it what it is.' },
                                { title: 'Simplicity', desc: 'Complex AI, made simple. Every tool on our platform is designed to be easy to deploy and use.' },
                            ].map((v) => (
                                <div key={v.title} className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-gray-200">
                                    <h3 className="font-semibold text-gray-900">{v.title}</h3>
                                    <p className="mt-1 text-sm text-gray-600">{v.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-lg bg-indigo-50 p-6">
                        <h2 className="text-xl font-bold text-indigo-900">Get in Touch</h2>
                        <p className="mt-2 text-indigo-800">
                            Have questions or want to partner with us? Reach out at{' '}
                            <a href="mailto:hello@marketplace.com" className="font-medium underline">hello@marketplace.com</a>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function About() {
    const { auth } = usePage().props;

    if (auth?.user) {
        return (
            <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">About Us</h2>}>
                <Head title="About Us" />
                <AboutContent />
            </AuthenticatedLayout>
        );
    }

    return (
        <>
            <Head title="About Us" />
            <div className="min-h-screen bg-gray-50">
                <nav className="bg-white shadow-sm">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                        <Link href="/" className="text-2xl font-bold text-gray-900">Marketplace</Link>
                        <div className="hidden items-center gap-8 sm:flex">
                            <Link href={route('home')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Home</Link>
                            <Link href={route('browse')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Explore</Link>
                            <Link href={route('resources')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Resources</Link>
                            <Link href={route('pricing')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Pricing</Link>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link href={route('login')} className="text-sm font-semibold text-gray-700 hover:text-gray-900">Log in</Link>
                            <Link href={route('register')} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">Register</Link>
                        </div>
                    </div>
                </nav>
                <AboutContent />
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
