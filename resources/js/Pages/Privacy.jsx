import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

function PrivacyContent() {
    return (
        <div className="bg-gray-50 py-16">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
                    Privacy Policy
                </h1>
                <p className="mt-2 text-sm text-gray-500">Last updated: February 20, 2026</p>

                <div className="mt-8 space-y-8 text-base leading-7 text-gray-700">
                    <section>
                        <h2 className="text-xl font-bold text-gray-900">1. Information We Collect</h2>
                        <p className="mt-2">We collect information you provide directly, including name, email address, phone number, business details (for sellers), and payment information. We also collect usage data such as pages visited, features used, and interaction patterns.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">2. How We Use Your Information</h2>
                        <ul className="mt-2 list-disc space-y-1 pl-6">
                            <li>To provide and maintain the marketplace platform</li>
                            <li>To process transactions and send related notifications</li>
                            <li>To verify seller identities and listing quality</li>
                            <li>To improve our services and develop new features</li>
                            <li>To communicate about updates, promotions, and support</li>
                            <li>To detect and prevent fraud and abuse</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">3. Data Sharing</h2>
                        <p className="mt-2">We do not sell your personal data. We share data only with payment processors (to complete transactions), service providers (hosting, email, analytics), and when required by law.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">4. Data Security</h2>
                        <p className="mt-2">We use industry-standard security measures including TLS 1.2+ encryption in transit, AES-256 encryption at rest, and PCI-DSS compliant payment processing. We never store card numbers directly on our servers.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">5. Your Rights</h2>
                        <p className="mt-2">Under GDPR and CCPA, you have the right to:</p>
                        <ul className="mt-2 list-disc space-y-1 pl-6">
                            <li><strong>Access</strong> your personal data</li>
                            <li><strong>Correct</strong> inaccurate data</li>
                            <li><strong>Delete</strong> your account and associated data</li>
                            <li><strong>Export</strong> your data in a portable format</li>
                            <li><strong>Opt out</strong> of marketing communications</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">6. Cookies</h2>
                        <p className="mt-2">We use essential cookies for authentication and session management, and optional analytics cookies to understand how our platform is used. You can manage cookie preferences in your browser settings.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">7. Data Retention</h2>
                        <p className="mt-2">We retain account data for as long as your account is active. Transaction records are kept for 7 years for legal and accounting purposes. Deleted accounts are anonymized within 30 days.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">8. Changes to This Policy</h2>
                        <p className="mt-2">We may update this policy from time to time. We will notify you of material changes via email or an in-app notification.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">9. Contact</h2>
                        <p className="mt-2">For privacy-related inquiries, contact our Data Protection Officer at <a href="mailto:privacy@marketplace.com" className="text-indigo-600 underline">privacy@marketplace.com</a>.</p>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default function Privacy() {
    const { auth } = usePage().props;

    if (auth?.user) {
        return (
            <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Privacy Policy</h2>}>
                <Head title="Privacy Policy" />
                <PrivacyContent />
            </AuthenticatedLayout>
        );
    }

    return (
        <>
            <Head title="Privacy Policy" />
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
                <PrivacyContent />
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
