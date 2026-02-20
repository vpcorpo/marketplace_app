import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        role: 'buyer',
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        business_name: '',
        country: '',
        agree_terms: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <form onSubmit={submit}>
                {/* Role Selection */}
                <div>
                    <InputLabel value="I want to" />

                    <div className="mt-2 flex gap-6">
                        <label className="flex cursor-pointer items-center">
                            <input
                                type="radio"
                                name="role"
                                value="buyer"
                                checked={data.role === 'buyer'}
                                onChange={(e) =>
                                    setData('role', e.target.value)
                                }
                                className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className="ml-2 text-sm font-medium text-gray-700">
                                Buy products
                            </span>
                        </label>

                        <label className="flex cursor-pointer items-center">
                            <input
                                type="radio"
                                name="role"
                                value="seller"
                                checked={data.role === 'seller'}
                                onChange={(e) =>
                                    setData('role', e.target.value)
                                }
                                className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className="ml-2 text-sm font-medium text-gray-700">
                                Sell products
                            </span>
                        </label>
                    </div>

                    <InputError message={errors.role} className="mt-2" />
                </div>

                {/* Name */}
                <div className="mt-4">
                    <InputLabel htmlFor="name" value="Name" />

                    <TextInput
                        id="name"
                        name="name"
                        value={data.name}
                        className="mt-1 block w-full"
                        autoComplete="name"
                        isFocused={true}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />

                    <InputError message={errors.name} className="mt-2" />
                </div>

                {/* Email */}
                <div className="mt-4">
                    <InputLabel htmlFor="email" value="Email" />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                {/* Seller-specific fields */}
                {data.role === 'seller' && (
                    <>
                        <div className="mt-4">
                            <InputLabel
                                htmlFor="business_name"
                                value="Business Name"
                            />

                            <TextInput
                                id="business_name"
                                name="business_name"
                                value={data.business_name}
                                className="mt-1 block w-full"
                                autoComplete="organization"
                                onChange={(e) =>
                                    setData('business_name', e.target.value)
                                }
                                required
                            />

                            <InputError
                                message={errors.business_name}
                                className="mt-2"
                            />
                        </div>

                        <div className="mt-4">
                            <InputLabel
                                htmlFor="country"
                                value="Country Code (e.g. US, GB, AU)"
                            />

                            <TextInput
                                id="country"
                                name="country"
                                value={data.country}
                                className="mt-1 block w-full"
                                maxLength={2}
                                placeholder="AU"
                                onChange={(e) =>
                                    setData(
                                        'country',
                                        e.target.value.toUpperCase(),
                                    )
                                }
                                required
                            />

                            <InputError
                                message={errors.country}
                                className="mt-2"
                            />
                        </div>
                    </>
                )}

                {/* Password */}
                <div className="mt-4">
                    <InputLabel htmlFor="password" value="Password" />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full"
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                {/* Confirm Password */}
                <div className="mt-4">
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Confirm Password"
                    />

                    <TextInput
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="mt-1 block w-full"
                        autoComplete="new-password"
                        onChange={(e) =>
                            setData('password_confirmation', e.target.value)
                        }
                        required
                    />

                    <InputError
                        message={errors.password_confirmation}
                        className="mt-2"
                    />
                </div>

                {/* Seller Terms Agreement */}
                {data.role === 'seller' && (
                    <div className="mt-4">
                        <label className="flex items-start">
                            <Checkbox
                                name="agree_terms"
                                checked={data.agree_terms}
                                onChange={(e) =>
                                    setData('agree_terms', e.target.checked)
                                }
                                className="mt-0.5"
                            />
                            <span className="ml-2 text-sm text-gray-600">
                                I agree to the{' '}
                                <Link
                                    href="/terms"
                                    className="text-indigo-600 underline hover:text-indigo-800"
                                >
                                    Seller Terms and Conditions
                                </Link>
                            </span>
                        </label>

                        <InputError
                            message={errors.agree_terms}
                            className="mt-2"
                        />
                    </div>
                )}

                <div className="mt-4 flex items-center justify-end">
                    <Link
                        href={route('login')}
                        className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Already registered?
                    </Link>

                    <PrimaryButton className="ms-4" disabled={processing}>
                        Register
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
