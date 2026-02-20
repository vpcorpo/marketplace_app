import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage, router } from '@inertiajs/react';
import { useRef } from 'react';

export default function Edit({ profile }) {
    const { data, setData, processing, errors, reset } = useForm({
        business_name: profile?.business_name || '',
        description: profile?.description || '',
        country: profile?.country || '',
        contact_email: profile?.contact_email || '',
        contact_phone: profile?.contact_phone || '',
        return_policy: profile?.return_policy || '',
        shipping_policy: profile?.shipping_policy || '',
        logo: null,
        banner: null,
    });

    const logoInputRef = useRef(null);
    const bannerInputRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('_method', 'PATCH');
        formData.append('business_name', data.business_name);
        formData.append('description', data.description);
        formData.append('country', data.country);
        formData.append('contact_email', data.contact_email);
        formData.append('contact_phone', data.contact_phone);
        formData.append('return_policy', data.return_policy);
        formData.append('shipping_policy', data.shipping_policy);

        if (data.logo) {
            formData.append('logo', data.logo);
        }
        if (data.banner) {
            formData.append('banner', data.banner);
        }

        router.post(route('seller.profile.update'), formData, {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Seller Profile
                </h2>
            }
        >
            <Head title="Edit Seller Profile" />

            <div className="py-12">
                <div className="mx-auto max-w-3xl sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit}>
                        {/* Business Information */}
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="border-b border-gray-200 p-6">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Business Information
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    This information will be displayed on your seller profile
                                    page.
                                </p>
                            </div>

                            <div className="space-y-6 p-6">
                                {/* Business Name */}
                                <div>
                                    <label
                                        htmlFor="business_name"
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Business Name
                                    </label>
                                    <input
                                        id="business_name"
                                        type="text"
                                        value={data.business_name}
                                        onChange={(e) =>
                                            setData('business_name', e.target.value)
                                        }
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                    />
                                    {errors.business_name && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.business_name}
                                        </p>
                                    )}
                                </div>

                                {/* Description */}
                                <div>
                                    <label
                                        htmlFor="description"
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        rows={4}
                                        maxLength={500}
                                        value={data.description}
                                        onChange={(e) =>
                                            setData('description', e.target.value)
                                        }
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="Tell buyers about your business..."
                                    />
                                    <div className="mt-1 flex items-center justify-between">
                                        <div>
                                            {errors.description && (
                                                <p className="text-sm text-red-600">
                                                    {errors.description}
                                                </p>
                                            )}
                                        </div>
                                        <span className="text-xs text-gray-400">
                                            {data.description.length}/500
                                        </span>
                                    </div>
                                </div>

                                {/* Country */}
                                <div>
                                    <label
                                        htmlFor="country"
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Country Code
                                    </label>
                                    <input
                                        id="country"
                                        type="text"
                                        maxLength={2}
                                        value={data.country}
                                        onChange={(e) =>
                                            setData(
                                                'country',
                                                e.target.value.toUpperCase()
                                            )
                                        }
                                        className="mt-1 block w-24 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="US"
                                    />
                                    <p className="mt-1 text-xs text-gray-500">
                                        2-character ISO country code (e.g., US, GB, AU)
                                    </p>
                                    {errors.country && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.country}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="border-b border-gray-200 p-6">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Contact Information
                                </h3>
                            </div>

                            <div className="space-y-6 p-6">
                                {/* Contact Email */}
                                <div>
                                    <label
                                        htmlFor="contact_email"
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Contact Email
                                    </label>
                                    <input
                                        id="contact_email"
                                        type="email"
                                        value={data.contact_email}
                                        onChange={(e) =>
                                            setData('contact_email', e.target.value)
                                        }
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="business@example.com"
                                    />
                                    {errors.contact_email && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.contact_email}
                                        </p>
                                    )}
                                </div>

                                {/* Contact Phone */}
                                <div>
                                    <label
                                        htmlFor="contact_phone"
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Contact Phone
                                    </label>
                                    <input
                                        id="contact_phone"
                                        type="tel"
                                        value={data.contact_phone}
                                        onChange={(e) =>
                                            setData('contact_phone', e.target.value)
                                        }
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                    {errors.contact_phone && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.contact_phone}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Policies */}
                        <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="border-b border-gray-200 p-6">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Policies
                                </h3>
                            </div>

                            <div className="space-y-6 p-6">
                                {/* Return Policy */}
                                <div>
                                    <label
                                        htmlFor="return_policy"
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Return Policy
                                    </label>
                                    <textarea
                                        id="return_policy"
                                        rows={4}
                                        value={data.return_policy}
                                        onChange={(e) =>
                                            setData('return_policy', e.target.value)
                                        }
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="Describe your return and refund policy..."
                                    />
                                    {errors.return_policy && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.return_policy}
                                        </p>
                                    )}
                                </div>

                                {/* Shipping Policy */}
                                <div>
                                    <label
                                        htmlFor="shipping_policy"
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Shipping Policy
                                    </label>
                                    <textarea
                                        id="shipping_policy"
                                        rows={4}
                                        value={data.shipping_policy}
                                        onChange={(e) =>
                                            setData('shipping_policy', e.target.value)
                                        }
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="Describe your shipping methods and timelines..."
                                    />
                                    {errors.shipping_policy && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.shipping_policy}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Branding */}
                        <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="border-b border-gray-200 p-6">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Branding
                                </h3>
                            </div>

                            <div className="space-y-6 p-6">
                                {/* Logo Upload */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Logo
                                    </label>
                                    {profile?.logo_path && !data.logo && (
                                        <div className="mt-2 mb-3">
                                            <img
                                                src={`/storage/${profile.logo_path}`}
                                                alt="Current logo"
                                                className="h-20 w-20 rounded-lg object-cover"
                                            />
                                            <p className="mt-1 text-xs text-gray-500">
                                                Current logo
                                            </p>
                                        </div>
                                    )}
                                    {data.logo && (
                                        <div className="mt-2 mb-3">
                                            <img
                                                src={URL.createObjectURL(data.logo)}
                                                alt="Logo preview"
                                                className="h-20 w-20 rounded-lg object-cover"
                                            />
                                            <p className="mt-1 text-xs text-gray-500">
                                                New logo preview
                                            </p>
                                        </div>
                                    )}
                                    <input
                                        ref={logoInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) =>
                                            setData('logo', e.target.files[0] || null)
                                        }
                                        className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-indigo-700 hover:file:bg-indigo-100"
                                    />
                                    {errors.logo && (
                                        <p className="mt-1 text-sm text-red-600">{errors.logo}</p>
                                    )}
                                </div>

                                {/* Banner Upload */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Banner
                                    </label>
                                    {profile?.banner_path && !data.banner && (
                                        <div className="mt-2 mb-3">
                                            <img
                                                src={`/storage/${profile.banner_path}`}
                                                alt="Current banner"
                                                className="h-32 w-full rounded-lg object-cover"
                                            />
                                            <p className="mt-1 text-xs text-gray-500">
                                                Current banner
                                            </p>
                                        </div>
                                    )}
                                    {data.banner && (
                                        <div className="mt-2 mb-3">
                                            <img
                                                src={URL.createObjectURL(data.banner)}
                                                alt="Banner preview"
                                                className="h-32 w-full rounded-lg object-cover"
                                            />
                                            <p className="mt-1 text-xs text-gray-500">
                                                New banner preview
                                            </p>
                                        </div>
                                    )}
                                    <input
                                        ref={bannerInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) =>
                                            setData('banner', e.target.files[0] || null)
                                        }
                                        className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-indigo-700 hover:file:bg-indigo-100"
                                    />
                                    {errors.banner && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.banner}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="mt-6 flex items-center justify-end">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : 'Save Profile'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
