import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

const STATUS_COLORS = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    shipped: 'bg-indigo-100 text-indigo-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

function StatusBadge({ status }) {
    const colorClass = STATUS_COLORS[status] || 'bg-gray-100 text-gray-800';
    return (
        <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium capitalize ${colorClass}`}
        >
            {status}
        </span>
    );
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

function formatCurrency(amount) {
    return parseFloat(amount).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

function ShipForm({ orderItemId }) {
    const { data, setData, post, processing, errors } = useForm({
        tracking_number: '',
        carrier: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('seller.orders.ship', orderItemId));
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
                <label
                    htmlFor="tracking_number"
                    className="block text-sm font-medium text-gray-700"
                >
                    Tracking Number
                </label>
                <input
                    id="tracking_number"
                    type="text"
                    value={data.tracking_number}
                    onChange={(e) => setData('tracking_number', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    placeholder="Enter tracking number"
                />
                {errors.tracking_number && (
                    <p className="mt-1 text-sm text-red-600">{errors.tracking_number}</p>
                )}
            </div>
            <div>
                <label htmlFor="carrier" className="block text-sm font-medium text-gray-700">
                    Carrier
                </label>
                <input
                    id="carrier"
                    type="text"
                    value={data.carrier}
                    onChange={(e) => setData('carrier', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    placeholder="e.g., UPS, FedEx, USPS"
                />
                {errors.carrier && (
                    <p className="mt-1 text-sm text-red-600">{errors.carrier}</p>
                )}
            </div>
            <button
                type="submit"
                disabled={processing}
                className="inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
            >
                {processing ? 'Processing...' : 'Mark as Shipped'}
            </button>
        </form>
    );
}

function MessageForm({ orderItemId }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        body: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('seller.orders.message', orderItemId), {
            onSuccess: () => reset('body'),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4">
            <div>
                <label htmlFor="message_body" className="block text-sm font-medium text-gray-700">
                    New Message
                </label>
                <textarea
                    id="message_body"
                    rows={3}
                    value={data.body}
                    onChange={(e) => setData('body', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    placeholder="Type your message..."
                />
                {errors.body && (
                    <p className="mt-1 text-sm text-red-600">{errors.body}</p>
                )}
            </div>
            <div className="mt-3">
                <button
                    type="submit"
                    disabled={processing || !data.body.trim()}
                    className="inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                >
                    {processing ? 'Sending...' : 'Send'}
                </button>
            </div>
        </form>
    );
}

export default function Show({ orderItem }) {
    const { auth } = usePage().props;

    const order = orderItem.order;
    const listing = orderItem.listing;
    const shippingAddress = order.shipping_address;
    const messages = order.messages || [];

    const thumbnail =
        listing?.media && listing.media.length > 0
            ? `/storage/${listing.media[0].path}`
            : null;

    const confirmForm = useForm({});
    const deliverForm = useForm({});

    const handleConfirm = () => {
        confirmForm.post(route('seller.orders.confirm', orderItem.id));
    };

    const handleDeliver = () => {
        deliverForm.post(route('seller.orders.deliver', orderItem.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Order Details
                    </h2>
                    <Link
                        href={route('seller.orders.index')}
                        className="text-sm text-indigo-600 hover:text-indigo-900"
                    >
                        &larr; Back to Orders
                    </Link>
                </div>
            }
        >
            <Head title={`Order ${order.order_number}`} />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {/* Main Content */}
                        <div className="space-y-6 lg:col-span-2">
                            {/* Order Header */}
                            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <div className="border-b border-gray-200 p-6">
                                    <div className="flex flex-wrap items-start justify-between gap-4">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900">
                                                Order #{order.order_number}
                                            </h3>
                                            <p className="mt-1 text-sm text-gray-500">
                                                Placed on {formatDate(order.created_at)}
                                            </p>
                                            <p className="mt-1 text-sm text-gray-500">
                                                Buyer:{' '}
                                                <span className="font-medium text-gray-700">
                                                    {order.buyer.name}
                                                </span>
                                            </p>
                                        </div>
                                        <StatusBadge status={orderItem.status} />
                                    </div>
                                </div>

                                {/* Item Details */}
                                <div className="p-6">
                                    <div className="flex items-start space-x-4">
                                        {thumbnail ? (
                                            <img
                                                src={thumbnail}
                                                alt={listing?.title}
                                                className="h-24 w-24 flex-shrink-0 rounded-lg object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-lg bg-gray-200">
                                                <svg
                                                    className="h-8 w-8 text-gray-400"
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
                                            <h4 className="text-base font-medium text-gray-900">
                                                {listing?.title}
                                            </h4>
                                            <div className="mt-2 grid grid-cols-3 gap-4 text-sm">
                                                <div>
                                                    <span className="text-gray-500">Quantity:</span>{' '}
                                                    <span className="font-medium">
                                                        {orderItem.quantity}
                                                    </span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-500">Unit Price:</span>{' '}
                                                    <span className="font-medium">
                                                        ${formatCurrency(orderItem.unit_price)}
                                                    </span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-500">Subtotal:</span>{' '}
                                                    <span className="font-medium text-gray-900">
                                                        ${formatCurrency(orderItem.subtotal)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Status Actions */}
                            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Order Actions
                                    </h3>

                                    {orderItem.status === 'pending' && (
                                        <div className="mt-4">
                                            <p className="mb-3 text-sm text-gray-600">
                                                This order is awaiting your confirmation.
                                            </p>
                                            <button
                                                onClick={handleConfirm}
                                                disabled={confirmForm.processing}
                                                className="inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                                            >
                                                {confirmForm.processing
                                                    ? 'Processing...'
                                                    : 'Confirm Order'}
                                            </button>
                                        </div>
                                    )}

                                    {orderItem.status === 'confirmed' && (
                                        <div className="mt-4">
                                            <p className="mb-3 text-sm text-gray-600">
                                                Order confirmed. Enter shipping details to mark as
                                                shipped.
                                            </p>
                                            <ShipForm orderItemId={orderItem.id} />
                                        </div>
                                    )}

                                    {orderItem.status === 'shipped' && (
                                        <div className="mt-4">
                                            <p className="mb-3 text-sm text-gray-600">
                                                Order has been shipped. Mark as delivered once the
                                                buyer has received it.
                                            </p>
                                            {orderItem.tracking_number && (
                                                <p className="mb-3 text-sm text-gray-600">
                                                    Tracking:{' '}
                                                    <span className="font-medium">
                                                        {orderItem.tracking_number}
                                                    </span>
                                                    {orderItem.carrier && (
                                                        <span>
                                                            {' '}
                                                            ({orderItem.carrier})
                                                        </span>
                                                    )}
                                                </p>
                                            )}
                                            <button
                                                onClick={handleDeliver}
                                                disabled={deliverForm.processing}
                                                className="inline-flex items-center rounded-md border border-transparent bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50"
                                            >
                                                {deliverForm.processing
                                                    ? 'Processing...'
                                                    : 'Mark as Delivered'}
                                            </button>
                                        </div>
                                    )}

                                    {orderItem.status === 'delivered' && (
                                        <p className="mt-4 text-sm text-green-600">
                                            This order has been delivered successfully.
                                        </p>
                                    )}

                                    {orderItem.status === 'cancelled' && (
                                        <p className="mt-4 text-sm text-red-600">
                                            This order has been cancelled.
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Messages Thread */}
                            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Messages
                                    </h3>

                                    {messages.length === 0 ? (
                                        <p className="mt-4 text-sm text-gray-500">
                                            No messages yet.
                                        </p>
                                    ) : (
                                        <div className="mt-4 space-y-4">
                                            {messages.map((message) => (
                                                <div
                                                    key={message.id}
                                                    className="rounded-lg border border-gray-200 p-4"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm font-medium text-gray-900">
                                                            {message.sender?.name}
                                                        </span>
                                                        <span className="text-xs text-gray-500">
                                                            {formatDate(message.created_at)}
                                                        </span>
                                                    </div>
                                                    <p className="mt-2 text-sm text-gray-700 whitespace-pre-wrap">
                                                        {message.body}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <MessageForm orderItemId={orderItem.id} />
                                </div>
                            </div>
                        </div>

                        {/* Sidebar - Shipping Address */}
                        <div className="lg:col-span-1">
                            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Shipping Address
                                    </h3>
                                    {shippingAddress ? (
                                        <div className="mt-4 text-sm text-gray-700">
                                            <p className="font-medium">{shippingAddress.name}</p>
                                            <p className="mt-1">{shippingAddress.address_line_1}</p>
                                            {shippingAddress.address_line_2 && (
                                                <p>{shippingAddress.address_line_2}</p>
                                            )}
                                            <p>
                                                {shippingAddress.city}
                                                {shippingAddress.state &&
                                                    `, ${shippingAddress.state}`}{' '}
                                                {shippingAddress.postal_code}
                                            </p>
                                            <p>{shippingAddress.country}</p>
                                            {shippingAddress.phone && (
                                                <p className="mt-2 text-gray-500">
                                                    Phone: {shippingAddress.phone}
                                                </p>
                                            )}
                                        </div>
                                    ) : (
                                        <p className="mt-4 text-sm text-gray-500">
                                            No shipping address provided.
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Buyer Info Card */}
                            <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Buyer Information
                                    </h3>
                                    <div className="mt-4 text-sm text-gray-700">
                                        <p className="font-medium">{order.buyer.name}</p>
                                        {order.buyer.email && (
                                            <p className="mt-1 text-gray-500">
                                                {order.buyer.email}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
