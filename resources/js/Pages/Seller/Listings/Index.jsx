import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

const statusTabs = [
    { label: 'All', value: '' },
    { label: 'Active', value: 'active' },
    { label: 'Draft', value: 'draft' },
    { label: 'Paused', value: 'paused' },
    { label: 'Sold Out', value: 'sold_out' },
    { label: 'Archived', value: 'archived' },
];

const statusBadge = (status) => {
    const map = {
        active: 'bg-green-100 text-green-800',
        draft: 'bg-gray-100 text-gray-800',
        paused: 'bg-yellow-100 text-yellow-800',
        sold_out: 'bg-red-100 text-red-800',
        archived: 'bg-slate-100 text-slate-800',
    };
    return map[status] || 'bg-gray-100 text-gray-800';
};

const statusLabel = (status) => {
    const map = {
        active: 'Active',
        draft: 'Draft',
        paused: 'Paused',
        sold_out: 'Sold Out',
        archived: 'Archived',
    };
    return map[status] || status;
};

export default function Index({ listings, currentStatus }) {
    const [openDropdown, setOpenDropdown] = useState(null);

    const handleTabClick = (value) => {
        router.get(route('seller.listings.index'), { status: value }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleStatusToggle = (listing) => {
        const newStatus = listing.status === 'active' ? 'paused' : 'active';
        router.patch(route('seller.listings.status', listing.slug), {
            status: newStatus,
        }, {
            preserveScroll: true,
        });
    };

    const handleDuplicate = (listing) => {
        router.post(route('seller.listings.duplicate', listing.slug), {}, {
            preserveScroll: true,
        });
    };

    const handleDelete = (listing) => {
        if (confirm(`Are you sure you want to delete "${listing.title}"? This action cannot be undone.`)) {
            router.delete(route('seller.listings.destroy', listing.slug), {
                preserveScroll: true,
            });
        }
    };

    const toggleDropdown = (id) => {
        setOpenDropdown(openDropdown === id ? null : id);
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        My Listings
                    </h2>
                    <Link
                        href={route('seller.listings.create')}
                        className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                        <svg className="-ml-0.5 mr-1.5 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Create New Listing
                    </Link>
                </div>
            }
        >
            <Head title="My Listings" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Status Filter Tabs */}
                    <div className="mb-6 border-b border-gray-200">
                        <nav className="-mb-px flex space-x-8 overflow-x-auto" aria-label="Tabs">
                            {statusTabs.map((tab) => (
                                <button
                                    key={tab.value}
                                    onClick={() => handleTabClick(tab.value)}
                                    className={`whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium ${
                                        (currentStatus || '') === tab.value
                                            ? 'border-indigo-500 text-indigo-600'
                                            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Listings Table */}
                    <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                            Listing
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                            Category
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                            Price
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                            Stock
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                            Status
                                        </th>
                                        <th scope="col" className="relative px-6 py-3">
                                            <span className="sr-only">Actions</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {listings.data && listings.data.length > 0 ? (
                                        listings.data.map((listing) => (
                                            <tr key={listing.id} className="hover:bg-gray-50">
                                                <td className="whitespace-nowrap px-6 py-4">
                                                    <div className="flex items-center">
                                                        <div className="h-12 w-12 flex-shrink-0">
                                                            {listing.media && listing.media.length > 0 ? (
                                                                <img
                                                                    className="h-12 w-12 rounded-lg object-cover"
                                                                    src={`/storage/${listing.media[0].file_path}`}
                                                                    alt={listing.title}
                                                                />
                                                            ) : (
                                                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                                                                    <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v13.5A1.5 1.5 0 003.75 21z" />
                                                                    </svg>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {listing.title}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                                    {listing.category?.name}
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                                                    {formatCurrency(listing.price)}
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                                    {listing.quantity}
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm">
                                                    <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold leading-5 ${statusBadge(listing.status)}`}>
                                                        {statusLabel(listing.status)}
                                                    </span>
                                                </td>
                                                <td className="relative whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                                                    <div className="relative inline-block text-left">
                                                        <button
                                                            onClick={() => toggleDropdown(listing.id)}
                                                            className="inline-flex items-center rounded-md p-2 text-gray-400 hover:text-gray-600 focus:outline-none"
                                                        >
                                                            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                                                            </svg>
                                                        </button>

                                                        {openDropdown === listing.id && (
                                                            <>
                                                                <div
                                                                    className="fixed inset-0 z-10"
                                                                    onClick={() => setOpenDropdown(null)}
                                                                ></div>
                                                                <div className="absolute right-0 z-20 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5">
                                                                    <div className="py-1">
                                                                        <Link
                                                                            href={route('seller.listings.edit', listing.slug)}
                                                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                                        >
                                                                            Edit
                                                                        </Link>
                                                                        <button
                                                                            onClick={() => {
                                                                                setOpenDropdown(null);
                                                                                handleStatusToggle(listing);
                                                                            }}
                                                                            className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                                                                        >
                                                                            {listing.status === 'active' ? 'Pause' : 'Activate'}
                                                                        </button>
                                                                        <button
                                                                            onClick={() => {
                                                                                setOpenDropdown(null);
                                                                                handleDuplicate(listing);
                                                                            }}
                                                                            className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                                                                        >
                                                                            Duplicate
                                                                        </button>
                                                                        <button
                                                                            onClick={() => {
                                                                                setOpenDropdown(null);
                                                                                handleDelete(listing);
                                                                            }}
                                                                            className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                                                                        >
                                                                            Delete
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="px-6 py-12 text-center">
                                                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                                                </svg>
                                                <h3 className="mt-2 text-sm font-semibold text-gray-900">No listings found</h3>
                                                <p className="mt-1 text-sm text-gray-500">
                                                    Get started by creating a new listing.
                                                </p>
                                                <div className="mt-6">
                                                    <Link
                                                        href={route('seller.listings.create')}
                                                        className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                                                    >
                                                        <svg className="-ml-0.5 mr-1.5 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                                        </svg>
                                                        Create New Listing
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {listings.links && listings.links.length > 3 && (
                            <div className="border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
                                <nav className="flex items-center justify-between">
                                    <div className="hidden sm:block">
                                        <p className="text-sm text-gray-700">
                                            Showing <span className="font-medium">{listings.from}</span> to{' '}
                                            <span className="font-medium">{listings.to}</span> of{' '}
                                            <span className="font-medium">{listings.total}</span> results
                                        </p>
                                    </div>
                                    <div className="flex flex-1 justify-between sm:justify-end">
                                        {listings.links.map((link, index) => {
                                            if (index === 0) {
                                                return (
                                                    <Link
                                                        key={index}
                                                        href={link.url || '#'}
                                                        className={`relative inline-flex items-center rounded-l-md px-3 py-2 text-sm font-medium ${
                                                            link.url
                                                                ? 'text-gray-700 hover:bg-gray-50'
                                                                : 'pointer-events-none text-gray-300'
                                                        } ring-1 ring-inset ring-gray-300`}
                                                        preserveScroll
                                                    >
                                                        Previous
                                                    </Link>
                                                );
                                            }
                                            if (index === listings.links.length - 1) {
                                                return (
                                                    <Link
                                                        key={index}
                                                        href={link.url || '#'}
                                                        className={`relative -ml-px inline-flex items-center rounded-r-md px-3 py-2 text-sm font-medium ${
                                                            link.url
                                                                ? 'text-gray-700 hover:bg-gray-50'
                                                                : 'pointer-events-none text-gray-300'
                                                        } ring-1 ring-inset ring-gray-300`}
                                                        preserveScroll
                                                    >
                                                        Next
                                                    </Link>
                                                );
                                            }
                                            return (
                                                <Link
                                                    key={index}
                                                    href={link.url || '#'}
                                                    className={`relative -ml-px hidden items-center px-4 py-2 text-sm font-medium sm:inline-flex ${
                                                        link.active
                                                            ? 'z-10 bg-indigo-600 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'
                                                            : 'text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50'
                                                    }`}
                                                    preserveScroll
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            );
                                        })}
                                    </div>
                                </nav>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
