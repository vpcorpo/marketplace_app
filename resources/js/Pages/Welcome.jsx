import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome({ categories = [], featuredListings = [] }) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Welcome to Marketplace" />

            <div className="min-h-screen bg-gray-50">
                {/* Navigation */}
                <nav className="bg-white shadow-sm">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                        <Link
                            href="/"
                            className="text-2xl font-bold text-gray-900"
                        >
                            Marketplace
                        </Link>

                        <div className="hidden items-center gap-8 sm:flex">
                            <Link href={route('home')} className="text-sm font-medium text-indigo-600">Home</Link>
                            <Link href={route('browse')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Explore</Link>
                            <Link href={route('resources')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Resources</Link>
                            <Link href={route('pricing')} className="text-sm font-medium text-gray-700 hover:text-indigo-600">Pricing</Link>
                        </div>

                        <div className="flex items-center gap-4">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="text-sm font-semibold text-gray-700 hover:text-gray-900"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="bg-gradient-to-br from-indigo-600 to-purple-700 py-20 sm:py-28">
                    <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            The AI Marketplace
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-lg text-indigo-100">
                            Discover powerful AI agents and automation workflows
                            to supercharge your business. From marketing to sales
                            to customer support — find the perfect AI solution.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-4">
                            <Link
                                href={route('browse')}
                                className="rounded-md bg-white px-6 py-3 text-base font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50"
                            >
                                Explore Marketplace
                            </Link>
                            {!auth.user && (
                                <Link
                                    href={route('register')}
                                    className="rounded-md border-2 border-white bg-transparent px-6 py-3 text-base font-semibold text-white hover:bg-white/10"
                                >
                                    Start Selling
                                </Link>
                            )}
                        </div>
                    </div>
                </section>

                {/* Categories Section */}
                {categories.length > 0 && (
                    <section className="py-16">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
                                Browse by Category
                            </h2>
                            <p className="mt-2 text-center text-gray-600">
                                Find the right AI tool for your use case
                            </p>

                            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                                {categories.map((category) => (
                                    <Link
                                        key={category.id || category.name}
                                        href={route('browse', {
                                            category: category.slug,
                                        })}
                                        className="group flex flex-col items-center rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition duration-200 hover:shadow-md hover:ring-indigo-300"
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100">
                                            <svg
                                                className="h-6 w-6"
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth="1.5"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
                                                />
                                            </svg>
                                        </div>
                                        <span className="mt-3 text-center text-sm font-medium text-gray-900">
                                            {category.name}
                                        </span>
                                        <span className="mt-1 text-xs text-gray-500">
                                            {category.listings_count}{' '}
                                            {category.listings_count === 1
                                                ? 'listing'
                                                : 'listings'}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Featured Listings Section */}
                {featuredListings.length > 0 && (
                    <section className="bg-white py-16">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
                                Featured AI Agents & Workflows
                            </h2>
                            <p className="mt-2 text-center text-gray-600">
                                Top-rated tools trusted by businesses worldwide
                            </p>

                            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                                {featuredListings.map((listing) => (
                                    <Link
                                        key={listing.id}
                                        href={route(
                                            'listings.show',
                                            listing.slug,
                                        )}
                                        className="group overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-200 transition duration-200 hover:shadow-lg hover:ring-indigo-300"
                                    >
                                        <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-indigo-50 to-purple-50">
                                            {listing.media &&
                                            listing.media.length > 0 ? (
                                                <img
                                                    src={`/storage/${listing.media[0].file_path}`}
                                                    alt={listing.title}
                                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center">
                                                    <svg
                                                        className="h-16 w-16 text-indigo-200"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="1"
                                                        stroke="currentColor"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-4">
                                            <h3 className="truncate text-sm font-semibold text-gray-900 group-hover:text-indigo-600">
                                                {listing.title}
                                            </h3>
                                            <p className="mt-1 text-lg font-bold text-indigo-600">
                                                $
                                                {parseFloat(
                                                    listing.price,
                                                ).toFixed(2)}
                                            </p>
                                            {listing.seller?.seller_profile
                                                ?.business_name && (
                                                <p className="mt-1 truncate text-xs text-gray-500">
                                                    by{' '}
                                                    {
                                                        listing.seller
                                                            .seller_profile
                                                            .business_name
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            <div className="mt-12 text-center">
                                <Link
                                    href={route('browse')}
                                    className="inline-flex items-center rounded-md bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                                >
                                    View All Listings
                                    <svg
                                        className="ml-2 h-4 w-4"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="2"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                                        />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </section>
                )}

                {/* Call to Action for Sellers */}
                {!auth.user && (
                    <section className="bg-gray-900 py-16">
                        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                            <h2 className="text-3xl font-bold tracking-tight text-white">
                                Ready to sell your AI agents?
                            </h2>
                            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
                                Join our growing community of AI creators. List
                                your agents, workflows, and tools — and start
                                earning today.
                            </p>
                            <div className="mt-8">
                                <Link
                                    href={route('register')}
                                    className="inline-flex items-center rounded-md bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-indigo-500"
                                >
                                    Get Started
                                </Link>
                            </div>
                        </div>
                    </section>
                )}

                {/* Footer */}
                <footer className="bg-white py-12 border-t border-gray-200">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <p className="text-sm text-gray-500">
                                &copy; {new Date().getFullYear()} Marketplace. All rights reserved.
                            </p>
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
