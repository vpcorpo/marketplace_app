import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

function StarRating({ rating, max = 5 }) {
    return (
        <div className="flex items-center">
            {Array.from({ length: max }, (_, i) => (
                <svg
                    key={i}
                    className={`h-5 w-5 ${
                        i < rating ? 'text-yellow-400' : 'text-gray-300'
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

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav className="flex items-center justify-center border-t border-gray-200 px-4 py-3 sm:px-6">
            <div className="inline-flex -space-x-px rounded-md shadow-sm">
                {links.map((link, index) => {
                    const label = link.label
                        .replace('&laquo;', '\u00AB')
                        .replace('&raquo;', '\u00BB');

                    if (!link.url) {
                        return (
                            <span
                                key={index}
                                className="relative inline-flex items-center border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-300"
                                dangerouslySetInnerHTML={{ __html: label }}
                            />
                        );
                    }

                    return (
                        <Link
                            key={index}
                            href={link.url}
                            className={`relative inline-flex items-center border px-4 py-2 text-sm font-medium ${
                                link.active
                                    ? 'z-10 border-indigo-500 bg-indigo-50 text-indigo-600'
                                    : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'
                            }`}
                            dangerouslySetInnerHTML={{ __html: label }}
                        />
                    );
                })}
            </div>
        </nav>
    );
}

function ReviewCard({ review }) {
    const [showResponseForm, setShowResponseForm] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        seller_response: '',
    });

    const thumbnail =
        review.listing?.media && review.listing.media.length > 0
            ? `/storage/${review.listing.media[0].path}`
            : null;

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('seller.reviews.respond', review.id), {
            onSuccess: () => {
                setShowResponseForm(false);
                reset();
            },
        });
    };

    return (
        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
            <div className="p-6">
                {/* Listing Info */}
                <div className="flex items-start space-x-4">
                    {thumbnail ? (
                        <img
                            src={thumbnail}
                            alt={review.listing?.title}
                            className="h-16 w-16 flex-shrink-0 rounded-lg object-cover"
                        />
                    ) : (
                        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg bg-gray-200">
                            <svg
                                className="h-6 w-6 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                        </div>
                    )}
                    <div className="min-w-0 flex-1">
                        <h3 className="text-base font-medium text-gray-900">
                            {review.listing?.title}
                        </h3>
                        <div className="mt-1 flex items-center space-x-3">
                            <StarRating rating={review.rating} />
                            <span className="text-sm text-gray-500">
                                by {review.buyer?.name?.split(' ')[0]}
                            </span>
                            <span className="text-sm text-gray-400">
                                {formatDate(review.created_at)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Review Content */}
                <div className="mt-4">
                    {review.title && (
                        <h4 className="text-sm font-semibold text-gray-900">{review.title}</h4>
                    )}
                    <p className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">
                        {review.body}
                    </p>
                </div>

                {/* Existing Seller Response */}
                {review.seller_response && (
                    <div className="mt-4 rounded-lg border-l-4 border-indigo-400 bg-indigo-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                            Your Response
                        </p>
                        <p className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">
                            {review.seller_response}
                        </p>
                    </div>
                )}

                {/* Respond Button & Form */}
                {!review.seller_response && (
                    <div className="mt-4">
                        {!showResponseForm ? (
                            <button
                                onClick={() => setShowResponseForm(true)}
                                className="inline-flex items-center rounded-md border border-indigo-300 bg-white px-3 py-2 text-sm font-medium text-indigo-700 shadow-sm hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            >
                                Respond
                            </button>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div>
                                    <label
                                        htmlFor={`response-${review.id}`}
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Your Response
                                    </label>
                                    <textarea
                                        id={`response-${review.id}`}
                                        rows={3}
                                        maxLength={1000}
                                        value={data.seller_response}
                                        onChange={(e) =>
                                            setData('seller_response', e.target.value)
                                        }
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="Write your response to this review..."
                                    />
                                    <div className="mt-1 flex items-center justify-between">
                                        <div>
                                            {errors.seller_response && (
                                                <p className="text-sm text-red-600">
                                                    {errors.seller_response}
                                                </p>
                                            )}
                                        </div>
                                        <span className="text-xs text-gray-400">
                                            {data.seller_response.length}/1000
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-3 flex space-x-3">
                                    <button
                                        type="submit"
                                        disabled={processing || !data.seller_response.trim()}
                                        className="inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                                    >
                                        {processing ? 'Submitting...' : 'Submit Response'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowResponseForm(false);
                                            reset();
                                        }}
                                        className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function Index({ reviews }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Reviews
                </h2>
            }
        >
            <Head title="Reviews" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {reviews.data.length === 0 ? (
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="p-12 text-center">
                                <svg
                                    className="mx-auto h-12 w-12 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                    />
                                </svg>
                                <h3 className="mt-2 text-sm font-medium text-gray-900">
                                    No reviews yet
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Reviews from buyers will appear here once they start
                                    leaving feedback.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {reviews.data.map((review) => (
                                <ReviewCard key={review.id} review={review} />
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    <div className="mt-6">
                        <Pagination links={reviews.links} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
