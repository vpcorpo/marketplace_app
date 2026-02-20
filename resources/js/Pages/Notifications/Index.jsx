import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

export default function NotificationsIndex({ notifications }) {
    const markAsRead = (id) => {
        router.post(route('notifications.read', id));
    };

    const markAllRead = () => {
        router.post(route('notifications.readAll'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Notifications</h2>}
        >
            <Head title="Notifications" />

            <div className="py-12">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="flex items-center justify-between border-b p-6">
                            <h3 className="text-lg font-medium">All Notifications</h3>
                            {notifications.data.some(n => !n.read_at) && (
                                <button
                                    onClick={markAllRead}
                                    className="text-sm text-indigo-600 hover:text-indigo-800"
                                >
                                    Mark all as read
                                </button>
                            )}
                        </div>

                        {notifications.data.length === 0 ? (
                            <div className="p-12 text-center text-gray-500">
                                No notifications yet.
                            </div>
                        ) : (
                            <div className="divide-y">
                                {notifications.data.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={`flex items-start gap-4 p-4 ${
                                            !notification.read_at ? 'bg-indigo-50' : ''
                                        }`}
                                    >
                                        <div className={`mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-full ${
                                            !notification.read_at ? 'bg-indigo-500' : 'bg-transparent'
                                        }`} />
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm text-gray-900">
                                                {notification.data?.message || 'New notification'}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {new Date(notification.created_at).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'short',
                                                    day: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })}
                                            </p>
                                        </div>
                                        {!notification.read_at && (
                                            <button
                                                onClick={() => markAsRead(notification.id)}
                                                className="flex-shrink-0 text-xs text-gray-400 hover:text-gray-600"
                                            >
                                                Mark read
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        {notifications.last_page > 1 && (
                            <div className="flex justify-center gap-2 border-t p-4">
                                {notifications.links.map((link, i) => (
                                    <button
                                        key={i}
                                        disabled={!link.url}
                                        onClick={() => link.url && router.get(link.url)}
                                        className={`rounded px-3 py-1 text-sm ${
                                            link.active
                                                ? 'bg-indigo-600 text-white'
                                                : link.url
                                                ? 'text-gray-600 hover:bg-gray-100'
                                                : 'text-gray-300'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
