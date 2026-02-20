import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

function GuestNav() {
    return (
        <nav className="border-b border-gray-200 bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2">
                        <svg className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
                        </svg>
                        <span className="text-xl font-bold text-gray-900">Marketplace</span>
                    </Link>
                    <div className="flex items-center space-x-4">
                        <Link href={route('listings.index')} className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                            Browse
                        </Link>
                        <Link href={route('login')} className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                            Log in
                        </Link>
                        <Link
                            href={route('register')}
                            className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
                        >
                            Register
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

function StarRating({ rating, size = 'md' }) {
    const sizeClasses = {
        sm: 'h-4 w-4',
        md: 'h-5 w-5',
        lg: 'h-6 w-6',
    };

    return (
        <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={`${sizeClasses[size]} ${
                        star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

function ConditionBadge({ condition }) {
    const styles = {
        new: 'bg-green-100 text-green-800',
        used: 'bg-yellow-100 text-yellow-800',
        refurbished: 'bg-blue-100 text-blue-800',
    };

    return (
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${styles[condition] || 'bg-gray-100 text-gray-800'}`}>
            {condition}
        </span>
    );
}

function ListingCard({ listing }) {
    const imageSrc = listing.media && listing.media.length > 0 && listing.media[0]?.file_path
        ? `/storage/${listing.media[0].file_path}`
        : null;

    return (
        <Link
            href={route('listings.show', listing.slug)}
            className="group block overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md hover:border-indigo-200"
        >
            <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                {imageSrc ? (
                    <img
                        src={imageSrc}
                        alt={listing.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-200">
                        <svg className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
                        </svg>
                    </div>
                )}
            </div>
            <div className="p-4">
                <div className="mb-2 flex items-center justify-between">
                    <ConditionBadge condition={listing.condition} />
                    <span className="text-lg font-bold text-indigo-600">
                        ${parseFloat(listing.price).toFixed(2)}
                    </span>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {listing.title}
                </h3>
            </div>
        </Link>
    );
}

function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav className="mt-8 flex items-center justify-center" aria-label="Pagination">
            <div className="flex items-center space-x-1">
                {links.map((link, index) => {
                    if (!link.url && !link.active) {
                        return (
                            <span
                                key={index}
                                className="inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-gray-400"
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        );
                    }

                    return (
                        <Link
                            key={index}
                            href={link.url || '#'}
                            className={`inline-flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                                link.active
                                    ? 'bg-indigo-600 text-white'
                                    : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600'
                            } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            preserveScroll
                        />
                    );
                })}
            </div>
        </nav>
    );
}

function SellerContent({ seller, listings }) {
    const memberSince = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
        });
    };

    const bannerSrc = seller.banner_image
        ? `/storage/${seller.banner_image}`
        : null;

    const logoSrc = seller.logo
        ? `/storage/${seller.logo}`
        : null;

    return (
        <>
            <Head title={seller.business_name || 'Seller Storefront'} />

            <div className="mx-auto max-w-7xl">
                {/* Banner */}
                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-r from-indigo-600 to-indigo-800 sm:h-56 lg:h-64">
                    {bannerSrc ? (
                        <img
                            src={bannerSrc}
                            alt={`${seller.business_name} banner`}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="absolute inset-0">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-700" />
                            <div className="absolute inset-0 opacity-10">
                                <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                                        </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill="url(#grid)" />
                                </svg>
                            </div>
                        </div>
                    )}
                </div>

                {/* Seller Info */}
                <div className="relative px-4 sm:px-6 lg:px-8">
                    <div className="-mt-12 flex flex-col items-start sm:-mt-16 sm:flex-row sm:items-end sm:space-x-5">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            {logoSrc ? (
                                <img
                                    src={logoSrc}
                                    alt={`${seller.business_name} logo`}
                                    className="h-24 w-24 rounded-xl border-4 border-white bg-white object-cover shadow-lg sm:h-32 sm:w-32"
                                />
                            ) : (
                                <div className="flex h-24 w-24 items-center justify-center rounded-xl border-4 border-white bg-indigo-100 shadow-lg sm:h-32 sm:w-32">
                                    <span className="text-3xl font-bold text-indigo-700 sm:text-4xl">
                                        {(seller.business_name || 'S').charAt(0).toUpperCase()}
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Seller Details */}
                        <div className="mt-4 flex-1 sm:mt-0 sm:pb-1">
                            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                                {seller.business_name || 'Seller Store'}
                            </h1>
                            <div className="mt-2 flex flex-wrap items-center gap-4">
                                {seller.avg_rating !== undefined && seller.avg_rating !== null && (
                                    <div className="flex items-center space-x-2">
                                        <StarRating rating={seller.avg_rating} size="sm" />
                                        <span className="text-sm font-medium text-gray-700">
                                            {parseFloat(seller.avg_rating).toFixed(1)}
                                        </span>
                                        {seller.review_count !== undefined && (
                                            <span className="text-sm text-gray-500">
                                                ({seller.review_count} {seller.review_count === 1 ? 'review' : 'reviews'})
                                            </span>
                                        )}
                                    </div>
                                )}
                                {seller.created_at && (
                                    <div className="flex items-center text-sm text-gray-500">
                                        <svg className="mr-1.5 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                                        </svg>
                                        Member since {memberSince(seller.created_at)}
                                    </div>
                                )}
                                {listings?.total !== undefined && (
                                    <div className="flex items-center text-sm text-gray-500">
                                        <svg className="mr-1.5 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                                        </svg>
                                        {listings.total} {listings.total === 1 ? 'listing' : 'listings'}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    {seller.description && (
                        <div className="mt-6 rounded-lg border border-gray-200 bg-white p-5">
                            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">About This Seller</h2>
                            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                                {seller.description}
                            </p>
                        </div>
                    )}
                </div>

                {/* Listings Grid */}
                <div className="mt-8 px-4 pb-12 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900">
                            Active Listings
                        </h2>
                        {listings?.total !== undefined && (
                            <p className="text-sm text-gray-500">
                                Showing {listings.data?.length || 0} of {listings.total}
                            </p>
                        )}
                    </div>

                    {listings?.data && listings.data.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {listings.data.map((listing) => (
                                    <ListingCard key={listing.id} listing={listing} />
                                ))}
                            </div>
                            <Pagination links={listings.links} />
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-white py-16 px-6 text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                            </svg>
                            <h3 className="mt-4 text-lg font-semibold text-gray-900">No listings yet</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                This seller does not have any active listings at the moment.
                            </p>
                            <Link
                                href={route('listings.index')}
                                className="mt-4 inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors"
                            >
                                Browse All Listings
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default function Seller({ seller, listings }) {
    const { auth } = usePage().props;

    if (auth?.user) {
        return (
            <AuthenticatedLayout
                header={
                    <div className="flex items-center space-x-3">
                        <Link
                            href={route('listings.index')}
                            className="text-gray-400 hover:text-indigo-600 transition-colors"
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                            </svg>
                        </Link>
                        <h2 className="text-xl font-semibold leading-tight text-gray-800">
                            {seller.business_name || 'Seller Store'}
                        </h2>
                    </div>
                }
            >
                <SellerContent seller={seller} listings={listings} />
            </AuthenticatedLayout>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <GuestNav />
            <SellerContent seller={seller} listings={listings} />
        </div>
    );
}
