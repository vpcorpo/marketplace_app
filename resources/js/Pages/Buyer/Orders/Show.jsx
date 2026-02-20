import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

const paymentStatusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    paid: 'bg-green-100 text-green-800',
    failed: 'bg-red-100 text-red-800',
    refunded: 'bg-gray-100 text-gray-800',
};

function StatusBadge({ status, type = 'order' }) {
    const colors = type === 'payment' ? paymentStatusColors : statusColors;
    const colorClass = colors[status] || 'bg-gray-100 text-gray-800';

    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${colorClass}`}
        >
            {status}
        </span>
    );
}

function StarRating({ rating, onRate, interactive = false }) {
    const [hovered, setHovered] = useState(0);

    return (
        <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    disabled={!interactive}
                    onClick={() => interactive && onRate(star)}
                    onMouseEnter={() => interactive && setHovered(star)}
                    onMouseLeave={() => interactive && setHovered(0)}
                    className={`${interactive ? 'cursor-pointer' : 'cursor-default'}`}
                >
                    <svg
                        className={`h-6 w-6 ${
                            star <= (hovered || rating)
                                ? 'text-yellow-400'
                                : 'text-gray-300'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                </button>
            ))}
        </div>
    );
}

function ReviewForm({ orderItemId }) {
    const [isOpen, setIsOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        order_item_id: orderItemId,
        rating: 0,
        title: '',
        body: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(route('buyer.reviews.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setIsOpen(false);
            },
        });
    }

    if (!isOpen) {
        return (
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="mt-2 inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
            >
                <svg
                    className="mr-1.5 h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                    />
                </svg>
                Write Review
            </button>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <h4 className="text-sm font-semibold text-gray-900">Write a Review</h4>

            <div className="mt-3">
                <label className="block text-sm font-medium text-gray-700">
                    Rating <span className="text-red-500">*</span>
                </label>
                <div className="mt-1">
                    <StarRating
                        rating={data.rating}
                        onRate={(rating) => setData('rating', rating)}
                        interactive
                    />
                </div>
                {errors.rating && (
                    <p className="mt-1 text-xs text-red-600">{errors.rating}</p>
                )}
            </div>

            <div className="mt-3">
                <label htmlFor={`review-title-${orderItemId}`} className="block text-sm font-medium text-gray-700">
                    Title
                </label>
                <input
                    id={`review-title-${orderItemId}`}
                    type="text"
                    placeholder="Summarize your experience"
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
                {errors.title && (
                    <p className="mt-1 text-xs text-red-600">{errors.title}</p>
                )}
            </div>

            <div className="mt-3">
                <label htmlFor={`review-body-${orderItemId}`} className="block text-sm font-medium text-gray-700">
                    Review
                </label>
                <textarea
                    id={`review-body-${orderItemId}`}
                    rows={3}
                    placeholder="Tell others about your experience"
                    value={data.body}
                    onChange={(e) => setData('body', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
                {errors.body && (
                    <p className="mt-1 text-xs text-red-600">{errors.body}</p>
                )}
            </div>

            <div className="mt-4 flex items-center space-x-3">
                <button
                    type="submit"
                    disabled={processing || data.rating === 0}
                    className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
                >
                    {processing ? 'Submitting...' : 'Submit Review'}
                </button>
                <button
                    type="button"
                    onClick={() => {
                        reset();
                        setIsOpen(false);
                    }}
                    className="text-sm font-medium text-gray-600 hover:text-gray-500"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

function MessageThread({ messages = [], orderId }) {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors, reset } = useForm({
        body: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(route('buyer.orders.message', orderId), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    }

    return (
        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
            <div className="border-b border-gray-200 px-6 py-4">
                <h3 className="text-lg font-semibold text-gray-900">Order Messages</h3>
            </div>

            {/* Messages List */}
            <div className="divide-y divide-gray-100">
                {messages.length > 0 ? (
                    messages.map((message) => {
                        const isCurrentUser = message.sender?.id === auth.user.id;

                        return (
                            <div key={message.id} className="px-6 py-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center space-x-2">
                                        <span
                                            className={`text-sm font-medium ${
                                                isCurrentUser ? 'text-indigo-600' : 'text-gray-900'
                                            }`}
                                        >
                                            {message.sender?.name || 'Unknown'}
                                        </span>
                                        {isCurrentUser && (
                                            <span className="text-xs text-gray-400">(You)</span>
                                        )}
                                    </div>
                                    <span className="text-xs text-gray-500">
                                        {new Date(message.created_at).toLocaleString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric',
                                            hour: 'numeric',
                                            minute: '2-digit',
                                        })}
                                    </span>
                                </div>
                                <p className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">
                                    {message.body}
                                </p>
                            </div>
                        );
                    })
                ) : (
                    <div className="px-6 py-8 text-center">
                        <p className="text-sm text-gray-500">
                            No messages yet. Send a message to the seller below.
                        </p>
                    </div>
                )}
            </div>

            {/* New Message Form */}
            <div className="border-t border-gray-200 px-6 py-4">
                <form onSubmit={handleSubmit}>
                    <label htmlFor="message-body" className="sr-only">
                        Message
                    </label>
                    <textarea
                        id="message-body"
                        rows={3}
                        placeholder="Type your message..."
                        value={data.body}
                        onChange={(e) => setData('body', e.target.value)}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    />
                    {errors.body && (
                        <p className="mt-1 text-xs text-red-600">{errors.body}</p>
                    )}
                    <div className="mt-3 flex justify-end">
                        <button
                            type="submit"
                            disabled={processing || !data.body.trim()}
                            className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
                        >
                            {processing ? 'Sending...' : 'Send Message'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function Show({ order }) {
    const subtotal = parseFloat(order.subtotal || 0);
    const tax = parseFloat(order.tax || 0);
    const total = parseFloat(order.total || 0);

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center space-x-3">
                    <Link
                        href={route('buyer.orders.index')}
                        className="text-gray-400 hover:text-gray-600"
                    >
                        <svg
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.75 19.5L8.25 12l7.5-7.5"
                            />
                        </svg>
                    </Link>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Order {order.order_number}
                    </h2>
                </div>
            }
        >
            <Head title={`Order ${order.order_number}`} />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
                        {/* Left Column */}
                        <div className="lg:col-span-8">
                            {/* Order Header */}
                            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <div className="px-6 py-4">
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900">
                                                {order.order_number}
                                            </h3>
                                            <p className="text-sm text-gray-500">
                                                Placed on{' '}
                                                {new Date(order.created_at).toLocaleDateString(
                                                    'en-US',
                                                    {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric',
                                                    }
                                                )}
                                            </p>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <StatusBadge status={order.status} />
                                            {order.payment_status && (
                                                <StatusBadge
                                                    status={order.payment_status}
                                                    type="payment"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <div className="border-b border-gray-200 px-6 py-4">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Order Items
                                    </h3>
                                </div>
                                <div className="divide-y divide-gray-200">
                                    {(order.items || []).map((item) => {
                                        const imageSrc = item.listing?.media?.[0]?.file_path
                                            ? `/storage/${item.listing.media[0].file_path}`
                                            : '/images/placeholder.png';

                                        return (
                                            <div key={item.id} className="px-6 py-4">
                                                <div className="flex items-start space-x-4">
                                                    {/* Image */}
                                                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-gray-200">
                                                        <img
                                                            src={imageSrc}
                                                            alt={item.listing?.title || 'Product'}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    </div>

                                                    {/* Details */}
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-start justify-between">
                                                            <div>
                                                                <Link
                                                                    href={route(
                                                                        'listings.show',
                                                                        item.listing?.slug ||
                                                                            item.listing_id
                                                                    )}
                                                                    className="text-sm font-medium text-gray-900 hover:text-indigo-600"
                                                                >
                                                                    {item.listing?.title ||
                                                                        'Product'}
                                                                </Link>
                                                                {item.seller?.sellerProfile
                                                                    ?.business_name && (
                                                                    <p className="mt-0.5 text-xs text-gray-500">
                                                                        Sold by{' '}
                                                                        {
                                                                            item.seller
                                                                                .sellerProfile
                                                                                .business_name
                                                                        }
                                                                    </p>
                                                                )}
                                                            </div>
                                                            <p className="ml-4 text-sm font-medium text-gray-900">
                                                                $
                                                                {(
                                                                    parseFloat(
                                                                        item.unit_price || 0
                                                                    ) * item.quantity
                                                                ).toFixed(2)}
                                                            </p>
                                                        </div>

                                                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                                                            <span>
                                                                Qty: {item.quantity} x $
                                                                {parseFloat(
                                                                    item.unit_price || 0
                                                                ).toFixed(2)}
                                                            </span>
                                                            {item.status && (
                                                                <StatusBadge status={item.status} />
                                                            )}
                                                            {item.tracking_number && (
                                                                <span className="inline-flex items-center text-xs text-gray-500">
                                                                    <svg
                                                                        className="mr-1 h-3.5 w-3.5"
                                                                        fill="none"
                                                                        viewBox="0 0 24 24"
                                                                        strokeWidth="1.5"
                                                                        stroke="currentColor"
                                                                    >
                                                                        <path
                                                                            strokeLinecap="round"
                                                                            strokeLinejoin="round"
                                                                            d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
                                                                        />
                                                                    </svg>
                                                                    Tracking: {item.tracking_number}
                                                                </span>
                                                            )}
                                                        </div>

                                                        {/* Existing Review */}
                                                        {item.review && (
                                                            <div className="mt-3 rounded-lg bg-gray-50 p-3">
                                                                <div className="flex items-center space-x-2">
                                                                    <StarRating
                                                                        rating={item.review.rating}
                                                                    />
                                                                    {item.review.title && (
                                                                        <span className="text-sm font-medium text-gray-900">
                                                                            {item.review.title}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                {item.review.body && (
                                                                    <p className="mt-1 text-sm text-gray-600">
                                                                        {item.review.body}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        )}

                                                        {/* Review Form for delivered items without review */}
                                                        {item.status === 'delivered' &&
                                                            !item.review && (
                                                                <ReviewForm
                                                                    orderItemId={item.id}
                                                                />
                                                            )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Messages Thread */}
                            <div className="mt-6">
                                <MessageThread
                                    messages={order.messages || []}
                                    orderId={order.id}
                                />
                            </div>
                        </div>

                        {/* Right Column - Summary */}
                        <div className="mt-8 lg:col-span-4 lg:mt-0">
                            {/* Cost Breakdown */}
                            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <div className="border-b border-gray-200 px-6 py-4">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Order Summary
                                    </h3>
                                </div>
                                <div className="px-6 py-4">
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Subtotal</span>
                                            <span className="text-gray-900">
                                                ${subtotal.toFixed(2)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Tax</span>
                                            <span className="text-gray-900">
                                                ${tax.toFixed(2)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-semibold">
                                            <span className="text-gray-900">Total</span>
                                            <span className="text-gray-900">
                                                ${total.toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Shipping Address */}
                            {order.shipping_address && (
                                <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                    <div className="border-b border-gray-200 px-6 py-4">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            Shipping Address
                                        </h3>
                                    </div>
                                    <div className="px-6 py-4">
                                        <p className="text-sm font-medium text-gray-900">
                                            {order.shipping_address.name}
                                        </p>
                                        <p className="mt-1 text-sm text-gray-600">
                                            {order.shipping_address.address_line_1}
                                        </p>
                                        {order.shipping_address.address_line_2 && (
                                            <p className="text-sm text-gray-600">
                                                {order.shipping_address.address_line_2}
                                            </p>
                                        )}
                                        <p className="text-sm text-gray-600">
                                            {order.shipping_address.city},{' '}
                                            {order.shipping_address.state}{' '}
                                            {order.shipping_address.postal_code}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {order.shipping_address.country}
                                        </p>
                                        {order.shipping_address.phone && (
                                            <p className="mt-1 text-sm text-gray-500">
                                                {order.shipping_address.phone}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Order Notes */}
                            {order.notes && (
                                <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                    <div className="border-b border-gray-200 px-6 py-4">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            Order Notes
                                        </h3>
                                    </div>
                                    <div className="px-6 py-4">
                                        <p className="text-sm text-gray-600 whitespace-pre-wrap">
                                            {order.notes}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
