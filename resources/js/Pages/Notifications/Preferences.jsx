import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

const NOTIFICATION_TYPES = [
    { key: 'order_updates', label: 'Order Updates', description: 'Order confirmations, shipping updates, and delivery notifications' },
    { key: 'review_notifications', label: 'Reviews', description: 'New reviews and review reminders' },
    { key: 'low_stock_alerts', label: 'Low Stock Alerts', description: 'Alerts when your inventory is running low' },
    { key: 'promotional', label: 'Promotions & Tips', description: 'Platform tips and promotional opportunities' },
];

export default function NotificationPreferences({ preferences }) {
    const existingPrefs = {};
    (preferences || []).forEach(p => {
        existingPrefs[p.notification_type] = p;
    });

    const { data, setData, post, processing } = useForm({
        preferences: NOTIFICATION_TYPES.map(type => ({
            notification_type: type.key,
            email_enabled: existingPrefs[type.key]?.email_enabled ?? true,
            in_app_enabled: existingPrefs[type.key]?.in_app_enabled ?? true,
        })),
    });

    const updatePref = (index, field, value) => {
        const updated = [...data.preferences];
        updated[index] = { ...updated[index], [field]: value };
        setData('preferences', updated);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('notifications.preferences.update'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Notification Preferences</h2>}
        >
            <Head title="Notification Preferences" />

            <div className="py-12">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <form onSubmit={submit}>
                            <div className="divide-y">
                                <div className="grid grid-cols-[1fr,80px,80px] gap-4 px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-500">
                                    <div>Notification Type</div>
                                    <div className="text-center">Email</div>
                                    <div className="text-center">In-App</div>
                                </div>
                                {NOTIFICATION_TYPES.map((type, index) => (
                                    <div key={type.key} className="grid grid-cols-[1fr,80px,80px] items-center gap-4 px-6 py-4">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">{type.label}</p>
                                            <p className="text-xs text-gray-500">{type.description}</p>
                                        </div>
                                        <div className="flex justify-center">
                                            <input
                                                type="checkbox"
                                                checked={data.preferences[index]?.email_enabled}
                                                onChange={(e) => updatePref(index, 'email_enabled', e.target.checked)}
                                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                            />
                                        </div>
                                        <div className="flex justify-center">
                                            <input
                                                type="checkbox"
                                                checked={data.preferences[index]?.in_app_enabled}
                                                onChange={(e) => updatePref(index, 'in_app_enabled', e.target.checked)}
                                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t px-6 py-4">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:opacity-50"
                                >
                                    Save Preferences
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
