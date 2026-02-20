import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

function AddressCard({ address, selected, onSelect }) {
    return (
        <label
            className={`block cursor-pointer rounded-lg border-2 p-4 transition ${
                selected
                    ? 'border-indigo-500 bg-indigo-50 ring-1 ring-indigo-500'
                    : 'border-gray-200 hover:border-gray-300'
            }`}
        >
            <div className="flex items-start">
                <input
                    type="radio"
                    name="address"
                    checked={selected}
                    onChange={() => onSelect(address.id)}
                    className="mt-1 h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <div className="ml-3">
                    <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900">
                            {address.name}
                        </span>
                        {address.label && (
                            <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                                {address.label}
                            </span>
                        )}
                    </div>
                    <p className="mt-1 text-sm text-gray-600">
                        {address.address_line_1}
                        {address.address_line_2 && `, ${address.address_line_2}`}
                    </p>
                    <p className="text-sm text-gray-600">
                        {address.city}, {address.state} {address.postal_code}
                    </p>
                    <p className="text-sm text-gray-600">{address.country}</p>
                    {address.phone && (
                        <p className="mt-1 text-xs text-gray-500">{address.phone}</p>
                    )}
                </div>
            </div>
        </label>
    );
}

function NewAddressForm({ onSuccess }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        label: '',
        name: '',
        address_line_1: '',
        address_line_2: '',
        city: '',
        state: '',
        postal_code: '',
        country: '',
        phone: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(route('buyer.addresses.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                if (onSuccess) onSuccess();
            },
        });
    }

    return (
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="label" className="block text-sm font-medium text-gray-700">
                        Label
                    </label>
                    <input
                        id="label"
                        type="text"
                        placeholder="e.g. Home, Work"
                        value={data.label}
                        onChange={(e) => setData('label', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    />
                    {errors.label && (
                        <p className="mt-1 text-xs text-red-600">{errors.label}</p>
                    )}
                </div>
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="name"
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    />
                    {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                </div>
            </div>

            <div>
                <label htmlFor="address_line_1" className="block text-sm font-medium text-gray-700">
                    Address Line 1 <span className="text-red-500">*</span>
                </label>
                <input
                    id="address_line_1"
                    type="text"
                    value={data.address_line_1}
                    onChange={(e) => setData('address_line_1', e.target.value)}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
                {errors.address_line_1 && (
                    <p className="mt-1 text-xs text-red-600">{errors.address_line_1}</p>
                )}
            </div>

            <div>
                <label htmlFor="address_line_2" className="block text-sm font-medium text-gray-700">
                    Address Line 2
                </label>
                <input
                    id="address_line_2"
                    type="text"
                    value={data.address_line_2}
                    onChange={(e) => setData('address_line_2', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
                {errors.address_line_2 && (
                    <p className="mt-1 text-xs text-red-600">{errors.address_line_2}</p>
                )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                        City <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="city"
                        type="text"
                        value={data.city}
                        onChange={(e) => setData('city', e.target.value)}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    />
                    {errors.city && (
                        <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                    )}
                </div>
                <div>
                    <label htmlFor="state" className="block text-sm font-medium text-gray-700">
                        State/Province <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="state"
                        type="text"
                        value={data.state}
                        onChange={(e) => setData('state', e.target.value)}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    />
                    {errors.state && (
                        <p className="mt-1 text-xs text-red-600">{errors.state}</p>
                    )}
                </div>
                <div>
                    <label htmlFor="postal_code" className="block text-sm font-medium text-gray-700">
                        Postal Code <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="postal_code"
                        type="text"
                        value={data.postal_code}
                        onChange={(e) => setData('postal_code', e.target.value)}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    />
                    {errors.postal_code && (
                        <p className="mt-1 text-xs text-red-600">{errors.postal_code}</p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                        Country <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="country"
                        type="text"
                        value={data.country}
                        onChange={(e) => setData('country', e.target.value)}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    />
                    {errors.country && (
                        <p className="mt-1 text-xs text-red-600">{errors.country}</p>
                    )}
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                        Phone
                    </label>
                    <input
                        id="phone"
                        type="tel"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    />
                    {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
                >
                    {processing ? 'Saving...' : 'Save Address'}
                </button>
            </div>
        </form>
    );
}

export default function Checkout({ cart, items = [], addresses = [], defaultAddress, subtotal: propSubtotal, stripeKey }) {
    const [showNewAddress, setShowNewAddress] = useState(false);

    const subtotal = propSubtotal
        ? parseFloat(propSubtotal)
        : items.reduce((sum, item) => sum + parseFloat(item.listing?.price || 0) * item.quantity, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    const { data, setData, post, processing, errors } = useForm({
        address_id: defaultAddress?.id || addresses[0]?.id || '',
        notes: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(route('buyer.checkout.store'));
    }

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Checkout
                </h2>
            }
        >
            <Head title="Checkout" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit}>
                        <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
                            {/* Left Column - Shipping & Notes */}
                            <div className="lg:col-span-7">
                                {/* Shipping Address */}
                                <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                    <div className="border-b border-gray-200 px-6 py-4">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            Shipping Address
                                        </h3>
                                    </div>
                                    <div className="px-6 py-4">
                                        {addresses.length > 0 ? (
                                            <div className="space-y-3">
                                                {addresses.map((address) => (
                                                    <AddressCard
                                                        key={address.id}
                                                        address={address}
                                                        selected={data.address_id === address.id}
                                                        onSelect={(id) => setData('address_id', id)}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-gray-500">
                                                No saved addresses. Please add a shipping address below.
                                            </p>
                                        )}
                                        {errors.address_id && (
                                            <p className="mt-2 text-sm text-red-600">
                                                {errors.address_id}
                                            </p>
                                        )}

                                        {/* Add New Address Toggle */}
                                        <div className="mt-4">
                                            <button
                                                type="button"
                                                onClick={() => setShowNewAddress(!showNewAddress)}
                                                className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
                                            >
                                                <svg
                                                    className={`mr-1.5 h-4 w-4 transition-transform ${showNewAddress ? 'rotate-45' : ''}`}
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="2"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M12 4.5v15m7.5-7.5h-15"
                                                    />
                                                </svg>
                                                {showNewAddress ? 'Cancel' : 'Add New Address'}
                                            </button>

                                            {showNewAddress && (
                                                <NewAddressForm
                                                    onSuccess={() => setShowNewAddress(false)}
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Order Notes */}
                                <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                    <div className="border-b border-gray-200 px-6 py-4">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            Order Notes
                                        </h3>
                                    </div>
                                    <div className="px-6 py-4">
                                        <textarea
                                            id="notes"
                                            rows={3}
                                            placeholder="Any special instructions for your order? (optional)"
                                            value={data.notes}
                                            onChange={(e) => setData('notes', e.target.value)}
                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        />
                                        {errors.notes && (
                                            <p className="mt-1 text-xs text-red-600">{errors.notes}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Order Summary */}
                            <div className="mt-8 lg:col-span-5 lg:mt-0">
                                <div className="sticky top-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                    <div className="border-b border-gray-200 px-6 py-4">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            Order Summary
                                        </h3>
                                    </div>

                                    {/* Item List */}
                                    <div className="divide-y divide-gray-200">
                                        {items.map((item) => {
                                            const imageSrc = item.listing?.media?.[0]?.file_path
                                                ? `/storage/${item.listing.media[0].file_path}`
                                                : '/images/placeholder.png';

                                            return (
                                                <div
                                                    key={item.id}
                                                    className="flex items-center space-x-3 px-6 py-3"
                                                >
                                                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded border border-gray-200">
                                                        <img
                                                            src={imageSrc}
                                                            alt={item.listing?.title || 'Product'}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate text-sm font-medium text-gray-900">
                                                            {item.listing?.title || 'Product'}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            Qty: {item.quantity}
                                                        </p>
                                                    </div>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        $
                                                        {(
                                                            parseFloat(item.listing?.price || 0) *
                                                            item.quantity
                                                        ).toFixed(2)}
                                                    </p>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Cost Breakdown */}
                                    <div className="border-t border-gray-200 px-6 py-4">
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-600">Subtotal</span>
                                                <span className="text-gray-900">
                                                    ${subtotal.toFixed(2)}
                                                </span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-600">Tax (10%)</span>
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

                                    {/* Place Order Button */}
                                    <div className="border-t border-gray-200 px-6 py-4">
                                        <button
                                            type="submit"
                                            disabled={processing || !data.address_id}
                                            className="w-full rounded-md bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {processing ? 'Placing Order...' : 'Place Order'}
                                        </button>
                                        <Link
                                            href={route('buyer.cart.index')}
                                            className="mt-3 block text-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
                                        >
                                            Return to Cart
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
