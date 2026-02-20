import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

const statusTabs = [
    { label: 'All', value: '' },
    { label: 'Pending', value: 'pending' },
    { label: 'Confirmed', value: 'confirmed' },
    { label: 'Shipped', value: 'shipped' },
    { label: 'Delivered', value: 'delivered' },
    { label: 'Cancelled', value: 'cancelled' },
];

function StatusBadge({ status }) {
    const colorClass = statusColors[status] || 'bg-gray-100 text-gray-800';

    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${colorClass}`}
        >
            {status}
        </span>
    );
}

function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav className="mt-6 flex items-center justify-between border-t border-gray-200 px-4 sm:px-0">
            <div className="flex w-0 flex-1">
                {links[0]?.url && (
                    <Link
                        href={links[0].url}
                        className="inline-flex items-center border-t-2 border-transparent pr-1 pt-4 text-sm font-medium text-gray-500 hover:border-indigo-300 hover:text-indigo-600"
                    >
                        <svg
                            className="mr-3 h-5 w-5 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19.5 12h-15m0 0l6.75 6.75M4.5 12l6.75-6.75"
                            />
                        </svg>
                        Previous
                    </Link>
                )}
            </div>
            <div className="hidden md:flex">
                {links.slice(1, -1).map((link, index) => (
                    <Link
                        key={index}
                        href={link.url || '#'}
                        className={`inline-flex items-center border-t-2 px-4 pt-4 text-sm font-medium ${
                            link.active
                                ? 'border-indigo-500 text-indigo-600'
                                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                        }`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ))}
            </div>
            <div className="flex w-0 flex-1 justify-end">
                {links[links.length - 1]?.url && (
                    <Link
                        href={links[links.length - 1].url}
                        className="inline-flex items-center border-t-2 border-transparent pl-1 pt-4 text-sm font-medium text-gray-500 hover:border-indigo-300 hover:text-indigo-600"
                    >
                        Next
                        <svg
                            className="ml-3 h-5 w-5 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4.5 12h15m0 0l-6.75 6.75M19.5 12l-6.75-6.75"
                            />
                        </svg>
                    </Link>
                )}
            </div>
        </nav>
    );
}

function OrderCard({ order }) {
    return (
        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
            <div className="px-6 py-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    {/* Order Info */}
                    <div className="flex items-center space-x-4">
                        {/* Item Thumbnails */}
                        <div className="flex -space-x-2">
                            {order.items
                                .slice(0, 3)
                                .map((item, idx) => (
                                    <img
                                        key={idx}
                                        src={
                                            item.listing?.media?.[0]?.file_path
                                                ? `/storage/${item.listing.media[0].file_path}`
                                                : '/images/placeholder.png'
                                        }
                                        alt=""
                                        className="h-12 w-12 rounded-full border-2 border-white object-cover"
                                    />
                                ))}
                            {order.items.length > 3 && (
                                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gray-100 text-xs font-medium text-gray-500">
                                    +{order.items.length - 3}
                                </div>
                            )}
                        </div>

                        <div>
                            <p className="font-medium text-gray-900">{order.order_number}</p>
                            <p className="text-sm text-gray-500">
                                {new Date(order.created_at).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric',
                                })}
                            </p>
                        </div>
                    </div>

                    {/* Status & Total */}
                    <div className="flex items-center space-x-4 sm:flex-col sm:items-end sm:space-x-0 sm:space-y-2">
                        <StatusBadge status={order.status} />
                        <span className="text-lg font-semibold text-gray-900">
                            ${parseFloat(order.total).toFixed(2)}
                        </span>
                    </div>
                </div>

                {/* Item summary */}
                <div className="mt-3 text-sm text-gray-500">
                    {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                    {order.items.length > 0 && (
                        <span>
                            {' - '}
                            {order.items
                                .slice(0, 2)
                                .map((item) => item.listing?.title || 'Item')
                                .join(', ')}
                            {order.items.length > 2 && ` and ${order.items.length - 2} more`}
                        </span>
                    )}
                </div>

                {/* Actions */}
                <div className="mt-4 flex justify-end">
                    <Link
                        href={route('buyer.orders.show', order.id)}
                        className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-indigo-600 shadow-sm ring-1 ring-inset ring-indigo-200 hover:bg-indigo-50"
                    >
                        View Details
                        <svg
                            className="ml-1.5 h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M8.25 4.5l7.5 7.5-7.5 7.5"
                            />
                        </svg>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function Index({ orders, currentStatus = '' }) {
    const orderData = orders?.data || [];
    const paginationLinks = orders?.links || [];

    function handleTabClick(value) {
        router.get(
            route('buyer.orders.index'),
            value ? { status: value } : {},
            { preserveState: true, preserveScroll: true }
        );
    }

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    My Orders
                </h2>
            }
        >
            <Head title="My Orders" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Status Tabs */}
                    <div className="mb-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="border-b border-gray-200">
                            <nav className="-mb-px flex space-x-1 overflow-x-auto px-6" aria-label="Tabs">
                                {statusTabs.map((tab) => (
                                    <button
                                        key={tab.value}
                                        type="button"
                                        onClick={() => handleTabClick(tab.value)}
                                        className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition ${
                                            currentStatus === tab.value
                                                ? 'border-indigo-500 text-indigo-600'
                                                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Orders List */}
                    {orderData.length > 0 ? (
                        <div className="space-y-4">
                            {orderData.map((order) => (
                                <OrderCard key={order.id} order={order} />
                            ))}

                            <Pagination links={paginationLinks} />
                        </div>
                    ) : (
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="px-6 py-16 text-center">
                                <svg
                                    className="mx-auto h-12 w-12 text-gray-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z"
                                    />
                                </svg>
                                <h3 className="mt-4 text-lg font-medium text-gray-900">
                                    No orders found
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    {currentStatus
                                        ? `You don't have any ${currentStatus} orders.`
                                        : "You haven't placed any orders yet."}
                                </p>
                                <div className="mt-6">
                                    <Link
                                        href={route('browse')}
                                        className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                    >
                                        Browse Listings
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
