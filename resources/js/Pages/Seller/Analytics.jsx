import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';

const STATUS_COLORS = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    shipped: 'bg-indigo-100 text-indigo-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
};

function formatCurrency(amount) {
    return parseFloat(amount || 0).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

function formatShortDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
    });
}

function StatCard({ title, value, subtitle }) {
    return (
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
            <div className="p-6">
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
                {subtitle && (
                    <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
                )}
            </div>
        </div>
    );
}

function RevenueChart({ revenueByDay }) {
    if (!revenueByDay || revenueByDay.length === 0) {
        return (
            <div className="flex h-64 items-center justify-center text-sm text-gray-500">
                No revenue data available for this period.
            </div>
        );
    }

    const maxRevenue = Math.max(...revenueByDay.map((d) => parseFloat(d.revenue) || 0));
    const chartHeight = 200;

    return (
        <div>
            <div className="flex items-end space-x-1" style={{ height: `${chartHeight}px` }}>
                {revenueByDay.map((day, index) => {
                    const revenue = parseFloat(day.revenue) || 0;
                    const barHeight =
                        maxRevenue > 0 ? (revenue / maxRevenue) * chartHeight : 0;
                    const minBarHeight = revenue > 0 ? 4 : 0;
                    const finalHeight = Math.max(barHeight, minBarHeight);

                    return (
                        <div
                            key={index}
                            className="group relative flex flex-1 flex-col items-center justify-end"
                            style={{ height: `${chartHeight}px` }}
                        >
                            {/* Tooltip */}
                            <div className="pointer-events-none absolute bottom-full mb-2 hidden rounded bg-gray-800 px-2 py-1 text-xs text-white shadow-lg group-hover:block">
                                <div className="font-medium">{formatShortDate(day.date)}</div>
                                <div>${formatCurrency(revenue)}</div>
                            </div>
                            {/* Bar */}
                            <div
                                className="w-full rounded-t bg-indigo-500 transition-all duration-200 hover:bg-indigo-600"
                                style={{
                                    height: `${finalHeight}px`,
                                    minWidth: '4px',
                                }}
                            />
                        </div>
                    );
                })}
            </div>
            {/* X-axis labels - show a subset */}
            <div className="mt-2 flex justify-between text-xs text-gray-500">
                {revenueByDay.length > 0 && (
                    <span>{formatShortDate(revenueByDay[0].date)}</span>
                )}
                {revenueByDay.length > 2 && (
                    <span>
                        {formatShortDate(
                            revenueByDay[Math.floor(revenueByDay.length / 2)].date
                        )}
                    </span>
                )}
                {revenueByDay.length > 1 && (
                    <span>
                        {formatShortDate(revenueByDay[revenueByDay.length - 1].date)}
                    </span>
                )}
            </div>
            {/* Y-axis info */}
            <div className="mt-1 flex justify-between text-xs text-gray-400">
                <span>$0</span>
                <span>${formatCurrency(maxRevenue)}</span>
            </div>
        </div>
    );
}

function StarDisplay({ rating }) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.5;

    return (
        <div className="flex items-center">
            {Array.from({ length: 5 }, (_, i) => (
                <svg
                    key={i}
                    className={`h-5 w-5 ${
                        i < fullStars
                            ? 'text-yellow-400'
                            : i === fullStars && hasHalfStar
                              ? 'text-yellow-300'
                              : 'text-gray-300'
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

export default function Analytics({
    revenueByDay,
    totalRevenue,
    totalOrders,
    ordersByStatus,
    topListings,
    ratingAvg,
    ratingCount,
    days,
}) {
    const DAY_OPTIONS = [
        { label: '7 Days', value: 7 },
        { label: '30 Days', value: 30 },
        { label: '90 Days', value: 90 },
    ];

    const handleDayChange = (value) => {
        router.get(
            route('seller.analytics'),
            { days: value },
            { preserveState: true, preserveScroll: true }
        );
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Analytics
                </h2>
            }
        >
            <Head title="Seller Analytics" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Date Range Selector */}
                    <div className="mb-6 flex items-center justify-between">
                        <h3 className="text-lg font-medium text-gray-900">
                            Performance Overview
                        </h3>
                        <div className="inline-flex rounded-md shadow-sm">
                            {DAY_OPTIONS.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => handleDayChange(option.value)}
                                    className={`relative inline-flex items-center border px-4 py-2 text-sm font-medium first:rounded-l-md last:rounded-r-md ${
                                        (days || 30) === option.value
                                            ? 'z-10 border-indigo-500 bg-indigo-50 text-indigo-600'
                                            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                                    }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                        <StatCard
                            title="Total Revenue"
                            value={`$${formatCurrency(totalRevenue)}`}
                            subtitle={`Last ${days || 30} days`}
                        />
                        <StatCard
                            title="Total Orders"
                            value={totalOrders}
                            subtitle={`Last ${days || 30} days`}
                        />
                        <StatCard
                            title="Average Rating"
                            value={
                                ratingAvg
                                    ? `${parseFloat(ratingAvg).toFixed(1)} / 5`
                                    : 'N/A'
                            }
                            subtitle={
                                ratingCount
                                    ? `Based on ${ratingCount} review${ratingCount !== 1 ? 's' : ''}`
                                    : 'No reviews yet'
                            }
                        />
                    </div>

                    {/* Revenue Chart */}
                    <div className="mb-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="mb-4 text-lg font-semibold text-gray-900">
                                Revenue Over Time
                            </h3>
                            <RevenueChart revenueByDay={revenueByDay} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {/* Orders by Status */}
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="p-6">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                                    Orders by Status
                                </h3>
                                {ordersByStatus &&
                                Object.keys(ordersByStatus).length > 0 ? (
                                    <div className="space-y-3">
                                        {Object.entries(ordersByStatus).map(
                                            ([status, count]) => (
                                                <div
                                                    key={status}
                                                    className="flex items-center justify-between"
                                                >
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                                                            STATUS_COLORS[status] ||
                                                            'bg-gray-100 text-gray-800'
                                                        }`}
                                                    >
                                                        {status}
                                                    </span>
                                                    <span className="text-sm font-semibold text-gray-900">
                                                        {count}
                                                    </span>
                                                </div>
                                            )
                                        )}
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500">
                                        No orders in this period.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Rating Summary */}
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="p-6">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                                    Rating Summary
                                </h3>
                                {ratingAvg ? (
                                    <div className="flex items-center space-x-4">
                                        <div className="text-center">
                                            <p className="text-4xl font-bold text-gray-900">
                                                {parseFloat(ratingAvg).toFixed(1)}
                                            </p>
                                            <StarDisplay
                                                rating={parseFloat(ratingAvg)}
                                            />
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            <p>
                                                Based on{' '}
                                                <span className="font-medium text-gray-900">
                                                    {ratingCount}
                                                </span>{' '}
                                                review
                                                {ratingCount !== 1 ? 's' : ''}
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500">
                                        No ratings yet. Ratings will appear here once
                                        buyers start leaving reviews.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Top Performing Listings */}
                    <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="mb-4 text-lg font-semibold text-gray-900">
                                Top Performing Listings
                            </h3>
                            {topListings && topListings.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                                    Listing
                                                </th>
                                                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                                                    Revenue
                                                </th>
                                                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                                                    Qty Sold
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200 bg-white">
                                            {topListings.map((item, index) => (
                                                <tr
                                                    key={item.listing?.id || index}
                                                    className="hover:bg-gray-50"
                                                >
                                                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                                                        {item.listing?.title || 'Unknown Listing'}
                                                    </td>
                                                    <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-gray-900">
                                                        ${formatCurrency(item.revenue)}
                                                    </td>
                                                    <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-gray-500">
                                                        {item.quantity_sold}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="text-sm text-gray-500">
                                    No sales data available for this period.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
