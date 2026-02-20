import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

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

function QuickActionCard({ title, description, href, icon }) {
    return (
        <Link
            href={href}
            className="group block rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
        >
            <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100">
                    {icon}
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600">
                        {title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">{description}</p>
                </div>
            </div>
        </Link>
    );
}

export default function Dashboard({ recentOrders = [] }) {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Buyer Dashboard
                </h2>
            }
        >
            <Head title="Buyer Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Welcome Section */}
                    <div className="mb-8 overflow-hidden bg-white px-6 py-8 shadow-sm sm:rounded-lg">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Welcome back, {auth.user.name}
                        </h1>
                        <p className="mt-1 text-gray-500">
                            Here's what's happening with your account.
                        </p>
                    </div>

                    {/* Quick Actions */}
                    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <QuickActionCard
                            title="Browse"
                            description="Discover products and services"
                            href={route('browse')}
                            icon={
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                                    />
                                </svg>
                            }
                        />
                        <QuickActionCard
                            title="Cart"
                            description="View items in your cart"
                            href={route('buyer.cart.index')}
                            icon={
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-5.98.572m5.98-.572h9m-9 0a3 3 0 01-5.98.572M17.25 14.25a3 3 0 005.98.572m-5.98-.572h-9m9 0a3 3 0 015.98.572M3.75 6.75h16.5M3.75 6.75L5.625 14.25m0 0h12.75"
                                    />
                                </svg>
                            }
                        />
                        <QuickActionCard
                            title="Orders"
                            description="View your order history"
                            href={route('buyer.orders.index')}
                            icon={
                                <svg
                                    className="h-6 w-6"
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
                            }
                        />
                    </div>

                    {/* Recent Orders */}
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="border-b border-gray-200 px-6 py-4">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    Recent Orders
                                </h2>
                                {recentOrders.length > 0 && (
                                    <Link
                                        href={route('buyer.orders.index')}
                                        className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                                    >
                                        View all orders
                                    </Link>
                                )}
                            </div>
                        </div>

                        {recentOrders.length > 0 ? (
                            <div className="divide-y divide-gray-200">
                                {recentOrders.slice(0, 5).map((order) => (
                                    <Link
                                        key={order.id}
                                        href={route('buyer.orders.show', order.id)}
                                        className="block transition hover:bg-gray-50"
                                    >
                                        <div className="px-6 py-4">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-4">
                                                    {/* Item thumbnails */}
                                                    <div className="flex -space-x-2">
                                                        {order.items
                                                            .slice(0, 3)
                                                            .map((item, idx) => (
                                                                <img
                                                                    key={idx}
                                                                    src={
                                                                        item.listing?.media?.[0]
                                                                            ?.file_path
                                                                            ? `/storage/${item.listing.media[0].file_path}`
                                                                            : '/images/placeholder.png'
                                                                    }
                                                                    alt=""
                                                                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                                                                />
                                                            ))}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-gray-900">
                                                            {order.order_number}
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            {new Date(
                                                                order.created_at
                                                            ).toLocaleDateString('en-US', {
                                                                year: 'numeric',
                                                                month: 'short',
                                                                day: 'numeric',
                                                            })}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-4">
                                                    <StatusBadge status={order.status} />
                                                    <span className="font-semibold text-gray-900">
                                                        ${parseFloat(order.total).toFixed(2)}
                                                    </span>
                                                    <svg
                                                        className="h-5 w-5 text-gray-400"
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
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="px-6 py-12 text-center">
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
                                        d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                                    />
                                </svg>
                                <h3 className="mt-4 text-lg font-medium text-gray-900">
                                    No orders yet
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Start shopping!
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
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
