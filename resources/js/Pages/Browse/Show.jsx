import { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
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
                        <Link href={route('browse')} className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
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
        new: 'bg-green-100 text-green-800 border-green-200',
        used: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        refurbished: 'bg-blue-100 text-blue-800 border-blue-200',
    };

    return (
        <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium capitalize ${styles[condition] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
            {condition}
        </span>
    );
}

function ImageGallery({ media }) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);

    const images = media && media.length > 0
        ? media.map((m) => `/storage/${m.file_path}`)
        : [];

    if (images.length === 0) {
        return (
            <div className="aspect-square w-full rounded-lg bg-gray-200 flex items-center justify-center">
                <svg className="h-20 w-20 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
                </svg>
            </div>
        );
    }

    return (
        <>
            {/* Main Image */}
            <div
                className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100 cursor-pointer"
                onClick={() => setLightboxOpen(true)}
            >
                <img
                    src={images[selectedIndex]}
                    alt={`Image ${selectedIndex + 1}`}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
                <div className="mt-3 grid grid-cols-5 gap-2">
                    {images.map((src, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedIndex(index)}
                            className={`aspect-square overflow-hidden rounded-md border-2 transition-all ${
                                index === selectedIndex
                                    ? 'border-indigo-500 ring-2 ring-indigo-200'
                                    : 'border-transparent hover:border-gray-300'
                            }`}
                        >
                            <img
                                src={src}
                                alt={`Thumbnail ${index + 1}`}
                                className="h-full w-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}

            {/* Lightbox */}
            {lightboxOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                    onClick={() => setLightboxOpen(false)}
                >
                    <button
                        onClick={() => setLightboxOpen(false)}
                        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {/* Previous button */}
                    {images.length > 1 && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
                            }}
                            className="absolute left-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                            </svg>
                        </button>
                    )}

                    <img
                        src={images[selectedIndex]}
                        alt={`Full size ${selectedIndex + 1}`}
                        className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
                        onClick={(e) => e.stopPropagation()}
                    />

                    {/* Next button */}
                    {images.length > 1 && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
                            }}
                            className="absolute right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                            </svg>
                        </button>
                    )}

                    {/* Image counter */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white">
                        {selectedIndex + 1} / {images.length}
                    </div>
                </div>
            )}
        </>
    );
}

function RatingDistribution({ ratingDistribution, reviewCount }) {
    if (!ratingDistribution) return null;

    return (
        <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star) => {
                const count = ratingDistribution[star] || 0;
                const percentage = reviewCount > 0 ? (count / reviewCount) * 100 : 0;

                return (
                    <div key={star} className="flex items-center space-x-3">
                        <span className="w-8 text-right text-sm font-medium text-gray-600">{star}</span>
                        <svg className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <div className="flex-1">
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
                                <div
                                    className="h-full rounded-full bg-yellow-400 transition-all duration-500"
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>
                        </div>
                        <span className="w-10 text-right text-sm text-gray-500">{count}</span>
                    </div>
                );
            })}
        </div>
    );
}

function ReviewCard({ review }) {
    const [showReportForm, setShowReportForm] = useState(false);

    const formatDate = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <div className="border-b border-gray-200 py-6 last:border-0">
            <div className="flex items-start justify-between">
                <div>
                    <div className="flex items-center space-x-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                            {review.buyer?.name ? review.buyer.name.charAt(0).toUpperCase() : '?'}
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-900">
                                {review.buyer?.name || 'Anonymous'}
                            </p>
                            <p className="text-xs text-gray-500">{formatDate(review.created_at)}</p>
                        </div>
                    </div>
                    <div className="mt-2">
                        <StarRating rating={review.rating} size="sm" />
                    </div>
                </div>
                <button
                    onClick={() => setShowReportForm(!showReportForm)}
                    className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                    title="Report this review"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5" />
                    </svg>
                </button>
            </div>

            {review.title && (
                <h4 className="mt-3 text-sm font-semibold text-gray-900">{review.title}</h4>
            )}
            {review.body && (
                <p className="mt-1 text-sm text-gray-700 leading-relaxed">{review.body}</p>
            )}

            {/* Seller Response */}
            {review.seller_response && (
                <div className="mt-4 rounded-lg bg-indigo-50 border border-indigo-100 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">
                        Seller Response
                    </p>
                    <p className="text-sm text-gray-700">{review.seller_response}</p>
                </div>
            )}

            {/* Report Form */}
            {showReportForm && (
                <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3">
                    <p className="text-xs font-medium text-red-800 mb-2">Report this review</p>
                    <select
                        className="w-full rounded-md border-red-300 text-sm focus:border-red-500 focus:ring-red-500 mb-2"
                        defaultValue=""
                    >
                        <option value="" disabled>Select a reason...</option>
                        <option value="spam">Spam or fake review</option>
                        <option value="inappropriate">Inappropriate content</option>
                        <option value="misleading">Misleading information</option>
                        <option value="other">Other</option>
                    </select>
                    <div className="flex space-x-2">
                        <button
                            onClick={() => setShowReportForm(false)}
                            className="rounded-md bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700 transition-colors"
                        >
                            Submit Report
                        </button>
                        <button
                            onClick={() => setShowReportForm(false)}
                            className="rounded-md border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

function ReviewPagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav className="mt-6 flex items-center justify-center" aria-label="Review pagination">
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

function RelatedListingCard({ listing }) {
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
                    <img src={imageSrc} alt={listing.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-200">
                        <svg className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
                        </svg>
                    </div>
                )}
            </div>
            <div className="p-3">
                <h4 className="text-sm font-semibold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                    {listing.title}
                </h4>
                <p className="mt-1 text-sm font-bold text-indigo-600">
                    ${parseFloat(listing.price).toFixed(2)}
                </p>
            </div>
        </Link>
    );
}

function ShowContent({ listing, reviews, ratingDistribution, avgRating, reviewCount, related }) {
    const { auth } = usePage().props;
    const [addingToCart, setAddingToCart] = useState(false);
    const [cartMessage, setCartMessage] = useState('');

    const isBuyer = auth?.user?.role === 'buyer';
    const inStock = listing.quantity > 0;

    const handleAddToCart = () => {
        setAddingToCart(true);
        setCartMessage('');

        router.post(route('buyer.cart.add'), {
            listing_id: listing.id,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setCartMessage('Added to cart!');
                setTimeout(() => setCartMessage(''), 3000);
            },
            onError: () => {
                setCartMessage('Failed to add to cart.');
                setTimeout(() => setCartMessage(''), 3000);
            },
            onFinish: () => {
                setAddingToCart(false);
            },
        });
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const memberSince = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
        });
    };

    return (
        <>
            <Head title={listing.title} />

            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                {/* Breadcrumbs */}
                <nav className="mb-6" aria-label="Breadcrumb">
                    <ol className="flex items-center space-x-2 text-sm">
                        <li>
                            <Link href="/" className="text-gray-500 hover:text-indigo-600 transition-colors">
                                Home
                            </Link>
                        </li>
                        <li>
                            <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                            </svg>
                        </li>
                        {listing.category && (
                            <>
                                <li>
                                    <Link
                                        href={route('listings.index', { category: listing.category.slug })}
                                        className="text-gray-500 hover:text-indigo-600 transition-colors"
                                    >
                                        {listing.category.name}
                                    </Link>
                                </li>
                                <li>
                                    <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                    </svg>
                                </li>
                            </>
                        )}
                        <li>
                            <span className="font-medium text-gray-900 line-clamp-1">{listing.title}</span>
                        </li>
                    </ol>
                </nav>

                {/* Main Product Section */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {/* Image Gallery */}
                    <div>
                        <ImageGallery media={listing.media} />
                    </div>

                    {/* Product Details */}
                    <div>
                        <div className="flex items-start justify-between">
                            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                                {listing.title}
                            </h1>
                        </div>

                        {/* Price */}
                        <div className="mt-4 flex items-baseline space-x-3">
                            <span className="text-3xl font-bold text-indigo-600">
                                ${parseFloat(listing.price).toFixed(2)}
                            </span>
                            {listing.compare_at_price && parseFloat(listing.compare_at_price) > parseFloat(listing.price) && (
                                <span className="text-lg text-gray-400 line-through">
                                    ${parseFloat(listing.compare_at_price).toFixed(2)}
                                </span>
                            )}
                            {listing.compare_at_price && parseFloat(listing.compare_at_price) > parseFloat(listing.price) && (
                                <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800">
                                    {Math.round(((parseFloat(listing.compare_at_price) - parseFloat(listing.price)) / parseFloat(listing.compare_at_price)) * 100)}% OFF
                                </span>
                            )}
                        </div>

                        {/* Condition & Stock */}
                        <div className="mt-4 flex items-center space-x-4">
                            <ConditionBadge condition={listing.condition} />
                            {inStock ? (
                                <span className="inline-flex items-center text-sm font-medium text-green-700">
                                    <svg className="mr-1.5 h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                                    </svg>
                                    In Stock
                                </span>
                            ) : (
                                <span className="inline-flex items-center text-sm font-medium text-red-700">
                                    <svg className="mr-1.5 h-4 w-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                                    </svg>
                                    Out of Stock
                                </span>
                            )}
                        </div>

                        {/* Rating Summary */}
                        {avgRating !== undefined && avgRating !== null && (
                            <div className="mt-4 flex items-center space-x-2">
                                <StarRating rating={avgRating} size="sm" />
                                <span className="text-sm font-medium text-gray-700">
                                    {parseFloat(avgRating).toFixed(1)}
                                </span>
                                <span className="text-sm text-gray-500">
                                    ({reviewCount || 0} {reviewCount === 1 ? 'review' : 'reviews'})
                                </span>
                            </div>
                        )}

                        {/* Description */}
                        <div className="mt-6">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Description</h3>
                            <div className="mt-2 prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                                {listing.description}
                            </div>
                        </div>

                        {/* Tags */}
                        {listing.tags && listing.tags.length > 0 && (
                            <div className="mt-6">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">Tags</h3>
                                <div className="flex flex-wrap gap-2">
                                    {listing.tags.map((tag, index) => {
                                        const tagName = typeof tag === 'string' ? tag : tag.name;
                                        return (
                                            <span
                                                key={index}
                                                className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                                            >
                                                #{tagName}
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Add to Cart */}
                        {isBuyer && (
                            <div className="mt-8">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={addingToCart || !inStock}
                                    className={`w-full rounded-lg px-6 py-3 text-base font-semibold text-white shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                                        inStock
                                            ? 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800'
                                            : 'cursor-not-allowed bg-gray-400'
                                    } ${addingToCart ? 'opacity-75 cursor-wait' : ''}`}
                                >
                                    {addingToCart ? (
                                        <span className="flex items-center justify-center">
                                            <svg className="mr-2 h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            Adding...
                                        </span>
                                    ) : inStock ? (
                                        <span className="flex items-center justify-center">
                                            <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                                            </svg>
                                            Add to Cart
                                        </span>
                                    ) : (
                                        'Out of Stock'
                                    )}
                                </button>
                                {cartMessage && (
                                    <p className={`mt-2 text-center text-sm font-medium ${
                                        cartMessage.includes('Added') ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                        {cartMessage}
                                    </p>
                                )}
                            </div>
                        )}

                        {!auth?.user && (
                            <div className="mt-8">
                                <Link
                                    href={route('login')}
                                    className="block w-full rounded-lg bg-indigo-600 px-6 py-3 text-center text-base font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                >
                                    Log in to Purchase
                                </Link>
                            </div>
                        )}

                        {/* Seller Info Card */}
                        {listing.seller && (
                            <div className="mt-8 rounded-lg border border-gray-200 bg-gray-50 p-5">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">
                                    Sold By
                                </h3>
                                <div className="flex items-center space-x-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                                        {(listing.seller.seller_profile?.business_name || listing.seller.name || 'S').charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1">
                                        {listing.seller.seller_profile?.slug ? (
                                            <Link
                                                href={route('sellers.show', listing.seller.seller_profile.slug)}
                                                className="text-base font-semibold text-gray-900 hover:text-indigo-600 transition-colors"
                                            >
                                                {listing.seller.seller_profile?.business_name || listing.seller.name || 'Unknown Seller'}
                                            </Link>
                                        ) : (
                                            <span className="text-base font-semibold text-gray-900">
                                                {listing.seller.seller_profile?.business_name || listing.seller.name || 'Unknown Seller'}
                                            </span>
                                        )}
                                        {listing.seller.seller_profile?.rating_avg > 0 && (
                                            <div className="flex items-center space-x-1 mt-0.5">
                                                <StarRating rating={parseFloat(listing.seller.seller_profile.rating_avg)} size="sm" />
                                                <span className="text-xs text-gray-500">
                                                    ({parseFloat(listing.seller.seller_profile.rating_avg).toFixed(1)})
                                                </span>
                                            </div>
                                        )}
                                        {listing.seller.created_at && (
                                            <p className="text-xs text-gray-500 mt-0.5">
                                                Member since {memberSince(listing.seller.created_at)}
                                            </p>
                                        )}
                                    </div>
                                    {listing.seller.seller_profile?.slug && (
                                        <Link
                                            href={route('sellers.show', listing.seller.seller_profile.slug)}
                                            className="rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50 transition-colors"
                                        >
                                            View Store
                                        </Link>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="mt-12 border-t border-gray-200 pt-8">
                    <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>

                    <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Rating Overview */}
                        <div className="lg:col-span-1">
                            <div className="rounded-lg border border-gray-200 bg-white p-6">
                                <div className="text-center">
                                    <p className="text-5xl font-bold text-gray-900">
                                        {avgRating !== undefined && avgRating !== null ? parseFloat(avgRating).toFixed(1) : '0.0'}
                                    </p>
                                    <div className="mt-2 flex justify-center">
                                        <StarRating rating={avgRating || 0} size="lg" />
                                    </div>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Based on {reviewCount || 0} {reviewCount === 1 ? 'review' : 'reviews'}
                                    </p>
                                </div>
                                <div className="mt-6">
                                    <RatingDistribution
                                        ratingDistribution={ratingDistribution}
                                        reviewCount={reviewCount || 0}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Individual Reviews */}
                        <div className="lg:col-span-2">
                            {reviews?.data && reviews.data.length > 0 ? (
                                <>
                                    <div className="rounded-lg border border-gray-200 bg-white divide-y divide-gray-200">
                                        <div className="px-6">
                                            {reviews.data.map((review) => (
                                                <ReviewCard key={review.id} review={review} />
                                            ))}
                                        </div>
                                    </div>
                                    <ReviewPagination links={reviews.links} />
                                </>
                            ) : (
                                <div className="rounded-lg border-2 border-dashed border-gray-300 bg-white p-8 text-center">
                                    <svg className="mx-auto h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 0 1 1.037-.443 48.282 48.282 0 0 0 5.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                                    </svg>
                                    <h3 className="mt-3 text-sm font-semibold text-gray-900">No reviews yet</h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Be the first to review this product after purchasing.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Related Listings */}
                {related && related.length > 0 && (
                    <div className="mt-12 border-t border-gray-200 pt-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Listings</h2>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {related.map((item) => (
                                <RelatedListingCard key={item.id} listing={item} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default function Show({ listing, reviews, ratingDistribution, avgRating, reviewCount, related }) {
    const { auth } = usePage().props;

    if (auth?.user) {
        return (
            <AuthenticatedLayout
                header={
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 line-clamp-1">
                        {listing.title}
                    </h2>
                }
            >
                <ShowContent
                    listing={listing}
                    reviews={reviews}
                    ratingDistribution={ratingDistribution}
                    avgRating={avgRating}
                    reviewCount={reviewCount}
                    related={related}
                />
            </AuthenticatedLayout>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <GuestNav />
            <div className="bg-white shadow">
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 line-clamp-1">
                        {listing.title}
                    </h2>
                </div>
            </div>
            <ShowContent
                listing={listing}
                reviews={reviews}
                ratingDistribution={ratingDistribution}
                avgRating={avgRating}
                reviewCount={reviewCount}
                related={related}
            />
        </div>
    );
}
