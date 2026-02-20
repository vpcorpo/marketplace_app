import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';

function CartItem({ item }) {
    const { data, setData, patch, processing } = useForm({
        quantity: item.quantity,
    });

    const imageSrc = item.listing?.media?.[0]?.file_path
        ? `/storage/${item.listing.media[0].file_path}`
        : '/images/placeholder.png';

    const unitPrice = parseFloat(item.listing?.price || 0);
    const subtotal = unitPrice * data.quantity;

    function handleQuantityChange(e) {
        const newQuantity = parseInt(e.target.value, 10);
        setData('quantity', newQuantity);
        patch(route('buyer.cart.update', item.id), {
            data: { quantity: newQuantity },
            preserveScroll: true,
        });
    }

    function handleRemove() {
        router.delete(route('buyer.cart.remove', item.id), {
            preserveScroll: true,
        });
    }

    return (
        <div className="flex items-start space-x-4 border-b border-gray-200 px-6 py-4 last:border-b-0">
            {/* Product Image */}
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-gray-200">
                <img
                    src={imageSrc}
                    alt={item.listing?.title || 'Product'}
                    className="h-full w-full object-cover"
                />
            </div>

            {/* Product Details */}
            <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between">
                    <div>
                        <Link
                            href={route('listings.show', item.listing?.slug || item.listing_id)}
                            className="text-sm font-medium text-gray-900 hover:text-indigo-600"
                        >
                            {item.listing?.title || 'Product'}
                        </Link>
                        {item.listing?.seller?.sellerProfile?.business_name && (
                            <p className="mt-0.5 text-xs text-gray-500">
                                Sold by {item.listing.seller.sellerProfile.business_name}
                            </p>
                        )}
                    </div>
                    <p className="ml-4 text-sm font-medium text-gray-900">
                        ${subtotal.toFixed(2)}
                    </p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <label htmlFor={`quantity-${item.id}`} className="text-xs text-gray-500">
                            Qty:
                        </label>
                        <select
                            id={`quantity-${item.id}`}
                            value={data.quantity}
                            onChange={handleQuantityChange}
                            disabled={processing}
                            className="rounded-md border-gray-300 py-1 pl-2 pr-8 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                        >
                            {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
                                <option key={num} value={num}>
                                    {num}
                                </option>
                            ))}
                        </select>
                        <span className="text-xs text-gray-400">
                            x ${unitPrice.toFixed(2)}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={handleRemove}
                        className="text-sm font-medium text-red-600 hover:text-red-500"
                    >
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function Cart({ cart, items = [] }) {
    const subtotal = items.reduce((sum, item) => {
        return sum + parseFloat(item.listing?.price || 0) * item.quantity;
    }, 0);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Shopping Cart
                </h2>
            }
        >
            <Head title="Shopping Cart" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {items.length > 0 ? (
                        <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
                            {/* Cart Items */}
                            <div className="lg:col-span-8">
                                <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                    <div className="border-b border-gray-200 px-6 py-4">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            Cart Items ({items.length})
                                        </h3>
                                    </div>
                                    <div>
                                        {items.map((item) => (
                                            <CartItem key={item.id} item={item} />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Cart Summary */}
                            <div className="mt-8 lg:col-span-4 lg:mt-0">
                                <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                    <div className="border-b border-gray-200 px-6 py-4">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            Order Summary
                                        </h3>
                                    </div>
                                    <div className="px-6 py-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600">
                                                Subtotal ({items.length}{' '}
                                                {items.length === 1 ? 'item' : 'items'})
                                            </span>
                                            <span className="text-sm font-medium text-gray-900">
                                                ${subtotal.toFixed(2)}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-xs text-gray-500">
                                            Taxes and shipping calculated at checkout.
                                        </p>
                                    </div>
                                    <div className="border-t border-gray-200 px-6 py-4">
                                        <Link
                                            href={route('buyer.checkout')}
                                            className="block w-full rounded-md bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                        >
                                            Proceed to Checkout
                                        </Link>
                                        <Link
                                            href={route('browse')}
                                            className="mt-3 block text-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
                                        >
                                            Continue Shopping
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="px-6 py-16 text-center">
                                <svg
                                    className="mx-auto h-16 w-16 text-gray-400"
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
                                <h3 className="mt-4 text-lg font-medium text-gray-900">
                                    Your cart is empty
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Looks like you haven't added any items to your cart yet.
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
