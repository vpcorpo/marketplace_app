import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

function PricingContent() {
    const plans = [
        {
            name: 'Starter',
            price: 'Free',
            period: '',
            description: 'Perfect for individuals exploring the marketplace.',
            features: [
                'Browse all listings',
                'Purchase up to 5 items/month',
                'Basic buyer dashboard',
                'Email support',
                'Community forum access',
            ],
            cta: 'Get Started',
            highlighted: false,
        },
        {
            name: 'Pro',
            price: '$49',
            period: '/month',
            description: 'For power buyers and growing sellers.',
            features: [
                'Unlimited purchases',
                'Seller account with storefront',
                'List up to 50 products',
                'Analytics dashboard',
                'Priority email support',
                'Custom branding',
                'API access',
            ],
            cta: 'Start Free Trial',
            highlighted: true,
        },
        {
            name: 'Enterprise',
            price: '$199',
            period: '/month',
            description: 'For teams and high-volume sellers.',
            features: [
                'Everything in Pro',
                'Unlimited listings',
                'Team accounts (up to 10)',
                'Advanced analytics & reporting',
                'Dedicated account manager',
                'Custom integrations',
                'SLA guarantee (99.9%)',
                'White-label options',
            ],
            cta: 'Contact Sales',
            highlighted: false,
        },
    ];

    return (
        <div className="bg-gray-50 py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                        Simple, transparent pricing
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                        Choose the plan that fits your needs. Upgrade or downgrade anytime.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`relative rounded-2xl bg-white p-8 shadow-sm ring-1 ${
                                plan.highlighted
                                    ? 'ring-2 ring-indigo-600 shadow-lg scale-105'
                                    : 'ring-gray-200'
                            }`}
                        >
                            {plan.highlighted && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                    <span className="inline-flex rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                                        Most Popular
                                    </span>
                                </div>
                            )}
                            <h3 className="text-lg font-semibold text-gray-900">
                                {plan.name}
                            </h3>
                            <p className="mt-2 text-sm text-gray-500">
                                {plan.description}
                            </p>
                            <div className="mt-6">
                                <span className="text-4xl font-extrabold text-gray-900">
                                    {plan.price}
                                </span>
                                {plan.period && (
                                    <span className="text-base text-gray-500">
                                        {plan.period}
                                    </span>
                                )}
                            </div>
                            <ul className="mt-8 space-y-3">
                                {plan.features.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-start gap-3"
                                    >
                                        <svg
                                            className="mt-0.5 h-5 w-5 flex-shrink-0 text-indigo-600"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <span className="text-sm text-gray-700">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-8">
                                <Link
                                    href={route('register')}
                                    className={`block w-full rounded-lg px-4 py-3 text-center text-sm font-semibold ${
                                        plan.highlighted
                                            ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                                            : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                                    }`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* FAQ Section */}
                <div className="mt-24">
                    <h2 className="text-center text-2xl font-bold text-gray-900">
                        Frequently asked questions
                    </h2>
                    <div className="mx-auto mt-10 max-w-3xl divide-y divide-gray-200">
                        {[
                            {
                                q: 'Can I switch plans at any time?',
                                a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.',
                            },
                            {
                                q: 'Is there a free trial for paid plans?',
                                a: 'Yes, both the Pro and Enterprise plans come with a 14-day free trial. No credit card required.',
                            },
                            {
                                q: 'What payment methods do you accept?',
                                a: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and bank transfers for Enterprise plans.',
                            },
                            {
                                q: 'What happens to my listings if I downgrade?',
                                a: 'Your existing listings remain active, but you will not be able to create new ones beyond your plan limit until you upgrade again.',
                            },
                        ].map((faq) => (
                            <div key={faq.q} className="py-6">
                                <h3 className="text-base font-semibold text-gray-900">
                                    {faq.q}
                                </h3>
                                <p className="mt-2 text-sm text-gray-600">
                                    {faq.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Pricing() {
    const { auth } = usePage().props;

    if (auth?.user) {
        return (
            <AuthenticatedLayout
                header={
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Pricing
                    </h2>
                }
            >
                <Head title="Pricing" />
                <PricingContent />
            </AuthenticatedLayout>
        );
    }

    return (
        <>
            <Head title="Pricing" />
            <div className="min-h-screen bg-gray-50">
                <nav className="bg-white shadow-sm">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                        <Link href="/" className="text-2xl font-bold text-gray-900">
                            Marketplace
                        </Link>
                        <div className="hidden items-center gap-8 sm:flex">
                            <Link href={route('home')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Home</Link>
                            <Link href={route('browse')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Explore</Link>
                            <Link href={route('resources')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Resources</Link>
                            <Link href={route('pricing')} className="text-sm font-medium text-indigo-600">Pricing</Link>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link href={route('login')} className="text-sm font-semibold text-gray-700 hover:text-gray-900">Log in</Link>
                            <Link href={route('register')} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">Register</Link>
                        </div>
                    </div>
                </nav>
                <PricingContent />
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
