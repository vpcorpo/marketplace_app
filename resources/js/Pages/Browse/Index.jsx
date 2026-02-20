import { useState, useCallback } from 'react';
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
                        <Link
                            href={route('listings.index')}
                            className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
                        >
                            Browse
                        </Link>
                        <Link
                            href={route('login')}
                            className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
                        >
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
                {listing.seller && (
                    <p className="mt-1 text-xs text-gray-500">
                        by {listing.seller.business_name || listing.seller.user?.name || 'Unknown Seller'}
                    </p>
                )}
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

function BrowseContent({ listings, categories, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [selectedCategory, setSelectedCategory] = useState(filters?.category || '');
    const [minPrice, setMinPrice] = useState(filters?.min_price || '');
    const [maxPrice, setMaxPrice] = useState(filters?.max_price || '');
    const [selectedCondition, setSelectedCondition] = useState(filters?.condition || '');
    const [sortBy, setSortBy] = useState(filters?.sort || 'newest');
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    const applyFilters = useCallback((overrides = {}) => {
        const params = {
            search: overrides.search !== undefined ? overrides.search : search,
            category: overrides.category !== undefined ? overrides.category : selectedCategory,
            min_price: overrides.min_price !== undefined ? overrides.min_price : minPrice,
            max_price: overrides.max_price !== undefined ? overrides.max_price : maxPrice,
            condition: overrides.condition !== undefined ? overrides.condition : selectedCondition,
            sort: overrides.sort !== undefined ? overrides.sort : sortBy,
        };

        // Remove empty params
        const cleanParams = Object.fromEntries(
            Object.entries(params).filter(([_, v]) => v !== '' && v !== null && v !== undefined)
        );

        router.get(route('listings.index'), cleanParams, {
            preserveState: true,
            preserveScroll: false,
        });
    }, [search, selectedCategory, minPrice, maxPrice, selectedCondition, sortBy]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        applyFilters();
    };

    const handleCategoryChange = (value) => {
        setSelectedCategory(value);
        applyFilters({ category: value });
    };

    const handleConditionChange = (value) => {
        setSelectedCondition(value);
        applyFilters({ condition: value });
    };

    const handleSortChange = (value) => {
        setSortBy(value);
        applyFilters({ sort: value });
    };

    const handlePriceApply = () => {
        applyFilters();
    };

    const clearFilters = () => {
        setSearch('');
        setSelectedCategory('');
        setMinPrice('');
        setMaxPrice('');
        setSelectedCondition('');
        setSortBy('newest');
        router.get(route('listings.index'), {}, { preserveState: true });
    };

    const hasActiveFilters = search || selectedCategory || minPrice || maxPrice || selectedCondition || sortBy !== 'newest';

    const FilterSidebar = ({ className = '' }) => (
        <div className={className}>
            {/* Categories */}
            <div className="mb-6">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">Category</h3>
                <select
                    value={selectedCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                >
                    <option value="">All Categories</option>
                    {categories && categories.map((category) => (
                        <option key={category.id} value={category.slug}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Price Range */}
            <div className="mb-6">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">Price Range</h3>
                <div className="flex items-center space-x-2">
                    <div className="relative flex-1">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 text-sm">$</span>
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Min"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            className="w-full rounded-lg border-gray-300 pl-7 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <span className="text-gray-400">-</span>
                    <div className="relative flex-1">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 text-sm">$</span>
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Max"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            className="w-full rounded-lg border-gray-300 pl-7 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                </div>
                <button
                    onClick={handlePriceApply}
                    className="mt-2 w-full rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-100 transition-colors"
                >
                    Apply Price
                </button>
            </div>

            {/* Condition */}
            <div className="mb-6">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">Condition</h3>
                <div className="space-y-2">
                    {[
                        { value: '', label: 'All Conditions' },
                        { value: 'new', label: 'New' },
                        { value: 'used', label: 'Used' },
                        { value: 'refurbished', label: 'Refurbished' },
                    ].map((option) => (
                        <label
                            key={option.value}
                            className={`flex cursor-pointer items-center rounded-lg border px-3 py-2 text-sm transition-colors ${
                                selectedCondition === option.value
                                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                            }`}
                        >
                            <input
                                type="radio"
                                name="condition"
                                value={option.value}
                                checked={selectedCondition === option.value}
                                onChange={(e) => handleConditionChange(e.target.value)}
                                className="sr-only"
                            />
                            {option.label}
                        </label>
                    ))}
                </div>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
                <button
                    onClick={clearFilters}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                    Clear All Filters
                </button>
            )}
        </div>
    );

    return (
        <>
            <Head title="Browse Listings" />

            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                {/* Search Bar */}
                <form onSubmit={handleSearchSubmit} className="mb-6">
                    <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search listings..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="block w-full rounded-xl border-gray-300 py-3 pl-11 pr-20 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                            <button
                                type="submit"
                                className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </form>

                {/* Sort & Mobile Filter Toggle */}
                <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        {/* Mobile filter button */}
                        <button
                            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                            className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 lg:hidden"
                        >
                            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
                            </svg>
                            Filters
                        </button>

                        <p className="text-sm text-gray-600">
                            {listings?.total !== undefined && (
                                <span>{listings.total} {listings.total === 1 ? 'listing' : 'listings'} found</span>
                            )}
                        </p>
                    </div>

                    {/* Sort Dropdown */}
                    <div className="flex items-center space-x-2">
                        <label htmlFor="sort" className="text-sm font-medium text-gray-500 hidden sm:inline">
                            Sort by:
                        </label>
                        <select
                            id="sort"
                            value={sortBy}
                            onChange={(e) => handleSortChange(e.target.value)}
                            className="rounded-lg border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        >
                            <option value="newest">Newest First</option>
                            <option value="price_asc">Price: Low to High</option>
                            <option value="price_desc">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                        </select>
                    </div>
                </div>

                {/* Mobile Filters Drawer */}
                {mobileFiltersOpen && (
                    <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm lg:hidden">
                        <div className="mb-3 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                            <button
                                onClick={() => setMobileFiltersOpen(false)}
                                className="text-gray-400 hover:text-gray-500"
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <FilterSidebar />
                    </div>
                )}

                <div className="flex gap-8">
                    {/* Desktop Sidebar Filters */}
                    <aside className="hidden w-64 flex-shrink-0 lg:block">
                        <div className="sticky top-6 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                            <h2 className="mb-4 text-lg font-semibold text-gray-900">Filters</h2>
                            <FilterSidebar />
                        </div>
                    </aside>

                    {/* Listings Grid */}
                    <div className="flex-1">
                        {listings?.data && listings.data.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                                    {listings.data.map((listing) => (
                                        <ListingCard key={listing.id} listing={listing} />
                                    ))}
                                </div>
                                <Pagination links={listings.links} />
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-white py-16 px-6 text-center">
                                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                                </svg>
                                <h3 className="mt-4 text-lg font-semibold text-gray-900">No listings found</h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Try adjusting your search or filter criteria.
                                </p>
                                {hasActiveFilters && (
                                    <button
                                        onClick={clearFilters}
                                        className="mt-4 inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors"
                                    >
                                        Clear All Filters
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export default function Index({ listings, categories, filters }) {
    const { auth } = usePage().props;

    if (auth?.user) {
        return (
            <AuthenticatedLayout
                header={
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Browse Listings
                    </h2>
                }
            >
                <BrowseContent listings={listings} categories={categories} filters={filters} />
            </AuthenticatedLayout>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <GuestNav />
            <div className="bg-white shadow">
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Browse Listings
                    </h2>
                </div>
            </div>
            <BrowseContent listings={listings} categories={categories} filters={filters} />
        </div>
    );
}
