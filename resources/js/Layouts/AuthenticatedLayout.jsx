import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const { auth, cart_count, unread_notifications, flash } = usePage().props;
    const user = auth.user;

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    const [showFlash, setShowFlash] = useState(false);

    useEffect(() => {
        if (flash?.success || flash?.error) {
            setShowFlash(true);
            const timer = setTimeout(() => setShowFlash(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [flash?.success, flash?.error]);

    const isBuyer = user.role === 'buyer';
    const isSeller = user.role === 'seller';

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="border-b border-gray-100 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            <div className="flex shrink-0 items-center">
                                <Link href="/">
                                    <ApplicationLogo className="block h-9 w-auto fill-current text-gray-800" />
                                </Link>
                                <Link
                                    href="/"
                                    className="ml-2 text-lg font-bold text-gray-800"
                                >
                                    Marketplace
                                </Link>
                            </div>

                            <div className="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex">
                                <NavLink
                                    href={route('home')}
                                    active={route().current('home')}
                                >
                                    Home
                                </NavLink>
                                <NavLink
                                    href={route('browse')}
                                    active={route().current('browse')}
                                >
                                    Explore
                                </NavLink>
                                <NavLink
                                    href={route('resources')}
                                    active={route().current('resources')}
                                >
                                    Resources
                                </NavLink>
                                <NavLink
                                    href={route('pricing')}
                                    active={route().current('pricing')}
                                >
                                    Pricing
                                </NavLink>

                                {isBuyer && (
                                    <>
                                        <NavLink
                                            href={route('buyer.cart.index')}
                                            active={route().current('cart.index')}
                                        >
                                            <span className="relative inline-flex items-center">
                                                Cart
                                                {cart_count > 0 && (
                                                    <span className="ml-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                                                        {cart_count}
                                                    </span>
                                                )}
                                            </span>
                                        </NavLink>
                                        <NavLink
                                            href={route('buyer.orders.index')}
                                            active={route().current('buyer.orders.index')}
                                        >
                                            Orders
                                        </NavLink>
                                    </>
                                )}

                                {isSeller && (
                                    <>
                                        <NavLink
                                            href={route('seller.dashboard')}
                                            active={route().current('seller.dashboard')}
                                        >
                                            Dashboard
                                        </NavLink>
                                        <NavLink
                                            href={route('seller.listings.index')}
                                            active={route().current('seller.listings.index')}
                                        >
                                            Listings
                                        </NavLink>
                                        <NavLink
                                            href={route('seller.orders.index')}
                                            active={route().current('seller.orders.index')}
                                        >
                                            Orders
                                        </NavLink>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="hidden sm:ms-6 sm:flex sm:items-center">
                            {/* Notification Bell */}
                            <Link
                                href={route('notifications.index')}
                                className="relative mr-4 rounded-full p-1 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            >
                                <svg
                                    className="h-6 w-6"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                                    />
                                </svg>
                                {unread_notifications > 0 && (
                                    <span className="absolute -right-1 -top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                                        {unread_notifications > 99
                                            ? '99+'
                                            : unread_notifications}
                                    </span>
                                )}
                            </Link>

                            {/* User Dropdown */}
                            <div className="relative ms-3">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="inline-flex rounded-md">
                                            <button
                                                type="button"
                                                className="inline-flex items-center rounded-md border border-transparent bg-white px-3 py-2 text-sm font-medium leading-4 text-gray-500 transition duration-150 ease-in-out hover:text-gray-700 focus:outline-none"
                                            >
                                                {user.name}

                                                <svg
                                                    className="-me-0.5 ms-2 h-4 w-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content>
                                        <Dropdown.Link
                                            href={route('profile.edit')}
                                        >
                                            Profile
                                        </Dropdown.Link>
                                        <Dropdown.Link
                                            href={route('notifications.index')}
                                        >
                                            Notifications
                                        </Dropdown.Link>
                                        <Dropdown.Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                        >
                                            Log Out
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        {/* Mobile Hamburger */}
                        <div className="-me-2 flex items-center sm:hidden">
                            {/* Mobile Notification Bell */}
                            <Link
                                href={route('notifications.index')}
                                className="relative mr-2 rounded-full p-1 text-gray-400 hover:text-gray-500"
                            >
                                <svg
                                    className="h-6 w-6"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                                    />
                                </svg>
                                {unread_notifications > 0 && (
                                    <span className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                                        {unread_notifications > 99
                                            ? '99+'
                                            : unread_notifications}
                                    </span>
                                )}
                            </Link>

                            <button
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        (previousState) => !previousState,
                                    )
                                }
                                className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 transition duration-150 ease-in-out hover:bg-gray-100 hover:text-gray-500 focus:bg-gray-100 focus:text-gray-500 focus:outline-none"
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        className={
                                            !showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={
                                            showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Responsive Navigation Menu */}
                <div
                    className={
                        (showingNavigationDropdown ? 'block' : 'hidden') +
                        ' sm:hidden'
                    }
                >
                    <div className="space-y-1 pb-3 pt-2">
                        <ResponsiveNavLink
                            href={route('home')}
                            active={route().current('home')}
                        >
                            Home
                        </ResponsiveNavLink>
                        <ResponsiveNavLink
                            href={route('browse')}
                            active={route().current('browse')}
                        >
                            Explore
                        </ResponsiveNavLink>
                        <ResponsiveNavLink
                            href={route('resources')}
                            active={route().current('resources')}
                        >
                            Resources
                        </ResponsiveNavLink>
                        <ResponsiveNavLink
                            href={route('pricing')}
                            active={route().current('pricing')}
                        >
                            Pricing
                        </ResponsiveNavLink>

                        {isBuyer && (
                            <>
                                <ResponsiveNavLink
                                    href={route('buyer.cart.index')}
                                    active={route().current('cart.index')}
                                >
                                    Cart
                                    {cart_count > 0 && (
                                        <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                                            {cart_count}
                                        </span>
                                    )}
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    href={route('buyer.orders.index')}
                                    active={route().current('buyer.orders.index')}
                                >
                                    Orders
                                </ResponsiveNavLink>
                            </>
                        )}

                        {isSeller && (
                            <>
                                <ResponsiveNavLink
                                    href={route('seller.dashboard')}
                                    active={route().current('seller.dashboard')}
                                >
                                    Dashboard
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    href={route('seller.listings.index')}
                                    active={route().current('seller.listings.index')}
                                >
                                    Listings
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    href={route('seller.orders.index')}
                                    active={route().current('seller.orders.index')}
                                >
                                    Orders
                                </ResponsiveNavLink>
                            </>
                        )}
                    </div>

                    <div className="border-t border-gray-200 pb-1 pt-4">
                        <div className="px-4">
                            <div className="text-base font-medium text-gray-800">
                                {user.name}
                            </div>
                            <div className="text-sm font-medium text-gray-500">
                                {user.email}
                            </div>
                        </div>

                        <div className="mt-3 space-y-1">
                            <ResponsiveNavLink href={route('profile.edit')}>
                                Profile
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                href={route('notifications.index')}
                            >
                                Notifications
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                method="post"
                                href={route('logout')}
                                as="button"
                            >
                                Log Out
                            </ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Flash Messages */}
            {showFlash && (flash?.success || flash?.error) && (
                <div
                    className={`border-l-4 px-4 py-3 shadow-md ${
                        flash?.success
                            ? 'border-green-500 bg-green-50 text-green-800'
                            : 'border-red-500 bg-red-50 text-red-800'
                    }`}
                >
                    <div className="mx-auto flex max-w-7xl items-center justify-between">
                        <p className="text-sm font-medium">
                            {flash?.success || flash?.error}
                        </p>
                        <button
                            onClick={() => setShowFlash(false)}
                            className="ml-4 text-lg font-bold leading-none opacity-50 hover:opacity-75"
                        >
                            &times;
                        </button>
                    </div>
                </div>
            )}

            {header && (
                <header className="bg-white shadow">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>

            <footer className="bg-white py-8 border-t border-gray-200 mt-auto">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                        <p className="text-sm text-gray-500">
                            &copy; {new Date().getFullYear()} Marketplace. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <Link href={route('about')} className="text-sm text-gray-500 hover:text-gray-700">About Us</Link>
                            <Link href={route('terms')} className="text-sm text-gray-500 hover:text-gray-700">Terms & Conditions</Link>
                            <Link href={route('privacy')} className="text-sm text-gray-500 hover:text-gray-700">Privacy Policy</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
