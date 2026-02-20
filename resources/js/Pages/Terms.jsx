import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

function TermsContent() {
    return (
        <div className="bg-gray-50 py-16">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
                    Terms & Conditions
                </h1>
                <p className="mt-2 text-sm text-gray-500">Last updated: February 20, 2026</p>

                <div className="mt-8 space-y-8 text-base leading-7 text-gray-700">
                    <section>
                        <h2 className="text-xl font-bold text-gray-900">1. Acceptance of Terms</h2>
                        <p className="mt-2">By accessing or using Marketplace, you agree to be bound by these Terms and Conditions. If you do not agree, you may not use the platform.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">2. Account Registration</h2>
                        <p className="mt-2">You must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your credentials and for all activity under your account. You must be at least 18 years old to register.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">3. Buyer Terms</h2>
                        <p className="mt-2">Buyers may browse, purchase, and review products listed on the platform. All purchases are subject to the seller's terms and the platform's refund policy. Reviews must be honest and based on genuine purchase experiences.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">4. Seller Terms</h2>
                        <p className="mt-2">Sellers may list AI agents, automation workflows, and digital products for sale. Sellers are responsible for the accuracy of their listings, the quality of their products, and compliance with all applicable laws. The platform charges a commission on completed sales.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">5. Prohibited Conduct</h2>
                        <ul className="mt-2 list-disc space-y-1 pl-6">
                            <li>Listing fraudulent, misleading, or illegal products</li>
                            <li>Manipulating reviews or ratings</li>
                            <li>Attempting to circumvent the platform's payment system</li>
                            <li>Violating intellectual property rights</li>
                            <li>Using the platform for unauthorized data collection</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">6. Payments & Refunds</h2>
                        <p className="mt-2">All payments are processed through our secure payment provider. Refund requests must be submitted within 14 days of purchase. Digital products may have different refund terms as specified by the seller.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">7. Intellectual Property</h2>
                        <p className="mt-2">Sellers retain ownership of their listed products. Buyers receive a license to use purchased products as described in the listing. The Marketplace brand, logo, and platform code are owned by Marketplace Pty Ltd.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">8. Limitation of Liability</h2>
                        <p className="mt-2">Marketplace acts as an intermediary between buyers and sellers. We are not liable for the quality, functionality, or fitness for purpose of products sold through the platform. Our total liability is limited to the fees paid to us in the preceding 12 months.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">9. Changes to Terms</h2>
                        <p className="mt-2">We may update these terms from time to time. Continued use of the platform after changes constitutes acceptance of the updated terms.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900">10. Contact</h2>
                        <p className="mt-2">For questions about these terms, contact us at <a href="mailto:legal@marketplace.com" className="text-indigo-600 underline">legal@marketplace.com</a>.</p>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default function Terms() {
    const { auth } = usePage().props;

    if (auth?.user) {
        return (
            <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Terms & Conditions</h2>}>
                <Head title="Terms & Conditions" />
                <TermsContent />
            </AuthenticatedLayout>
        );
    }

    return (
        <>
            <Head title="Terms & Conditions" />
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
                <TermsContent />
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
