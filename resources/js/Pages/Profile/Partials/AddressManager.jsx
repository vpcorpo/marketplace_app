import { useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import DangerButton from '@/Components/DangerButton';

export default function AddressManager({ addresses }) {
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const { data, setData, post, patch, processing, errors, reset } = useForm({
        label: 'home',
        name: '',
        address_line_1: '',
        address_line_2: '',
        city: '',
        state: '',
        postal_code: '',
        country: '',
        phone: '',
        is_default: false,
    });

    const startEdit = (address) => {
        setEditingId(address.id);
        setData({
            label: address.label,
            name: address.name,
            address_line_1: address.address_line_1,
            address_line_2: address.address_line_2 || '',
            city: address.city,
            state: address.state || '',
            postal_code: address.postal_code,
            country: address.country,
            phone: address.phone || '',
            is_default: address.is_default,
        });
        setShowForm(true);
    };

    const cancelForm = () => {
        setShowForm(false);
        setEditingId(null);
        reset();
    };

    const submit = (e) => {
        e.preventDefault();
        if (editingId) {
            patch(route('buyer.addresses.update', editingId), {
                onSuccess: () => cancelForm(),
            });
        } else {
            post(route('buyer.addresses.store'), {
                onSuccess: () => cancelForm(),
            });
        }
    };

    const deleteAddress = (id) => {
        if (confirm('Remove this address?')) {
            router.delete(route('buyer.addresses.destroy', id));
        }
    };

    return (
        <section>
            <header className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-medium text-gray-900">Addresses</h2>
                    <p className="mt-1 text-sm text-gray-600">Manage your shipping addresses.</p>
                </div>
                {!showForm && (
                    <button
                        onClick={() => { setEditingId(null); reset(); setShowForm(true); }}
                        className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-500"
                    >
                        Add Address
                    </button>
                )}
            </header>

            <div className="mt-4 space-y-3">
                {addresses.map((address) => (
                    <div key={address.id} className={`flex items-start justify-between rounded-lg border p-4 ${address.is_default ? 'border-indigo-300 bg-indigo-50' : ''}`}>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium capitalize text-gray-900">{address.label}</span>
                                {address.is_default && (
                                    <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-xs text-indigo-700">Default</span>
                                )}
                            </div>
                            <p className="mt-1 text-sm text-gray-600">{address.name}</p>
                            <p className="text-sm text-gray-600">{address.address_line_1}</p>
                            {address.address_line_2 && <p className="text-sm text-gray-600">{address.address_line_2}</p>}
                            <p className="text-sm text-gray-600">{address.city}, {address.state} {address.postal_code}</p>
                            <p className="text-sm text-gray-600">{address.country}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => startEdit(address)} className="text-sm text-indigo-600 hover:text-indigo-800">Edit</button>
                            <button onClick={() => deleteAddress(address.id)} className="text-sm text-red-600 hover:text-red-800">Delete</button>
                        </div>
                    </div>
                ))}
            </div>

            {showForm && (
                <form onSubmit={submit} className="mt-6 space-y-4 rounded-lg border bg-gray-50 p-4">
                    <h3 className="font-medium text-gray-900">{editingId ? 'Edit Address' : 'New Address'}</h3>

                    <div className="flex gap-4">
                        {['home', 'work', 'other'].map(label => (
                            <label key={label} className="flex items-center gap-1.5">
                                <input type="radio" name="label" value={label} checked={data.label === label}
                                    onChange={(e) => setData('label', e.target.value)}
                                    className="text-indigo-600 focus:ring-indigo-500" />
                                <span className="text-sm capitalize">{label}</span>
                            </label>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <InputLabel htmlFor="addr_name" value="Full Name" />
                            <TextInput id="addr_name" value={data.name} onChange={e => setData('name', e.target.value)} className="mt-1 block w-full" required />
                            <InputError message={errors.name} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="addr_phone" value="Phone" />
                            <TextInput id="addr_phone" value={data.phone} onChange={e => setData('phone', e.target.value)} className="mt-1 block w-full" />
                            <InputError message={errors.phone} className="mt-1" />
                        </div>
                    </div>

                    <div>
                        <InputLabel htmlFor="addr_line1" value="Address Line 1" />
                        <TextInput id="addr_line1" value={data.address_line_1} onChange={e => setData('address_line_1', e.target.value)} className="mt-1 block w-full" required />
                        <InputError message={errors.address_line_1} className="mt-1" />
                    </div>

                    <div>
                        <InputLabel htmlFor="addr_line2" value="Address Line 2 (Optional)" />
                        <TextInput id="addr_line2" value={data.address_line_2} onChange={e => setData('address_line_2', e.target.value)} className="mt-1 block w-full" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                        <div>
                            <InputLabel htmlFor="addr_city" value="City" />
                            <TextInput id="addr_city" value={data.city} onChange={e => setData('city', e.target.value)} className="mt-1 block w-full" required />
                            <InputError message={errors.city} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="addr_state" value="State" />
                            <TextInput id="addr_state" value={data.state} onChange={e => setData('state', e.target.value)} className="mt-1 block w-full" />
                        </div>
                        <div>
                            <InputLabel htmlFor="addr_postal" value="Postal Code" />
                            <TextInput id="addr_postal" value={data.postal_code} onChange={e => setData('postal_code', e.target.value)} className="mt-1 block w-full" required />
                            <InputError message={errors.postal_code} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="addr_country" value="Country" />
                            <TextInput id="addr_country" value={data.country} onChange={e => setData('country', e.target.value)} className="mt-1 block w-full" maxLength={2} placeholder="AU" required />
                            <InputError message={errors.country} className="mt-1" />
                        </div>
                    </div>

                    <label className="flex items-center gap-2">
                        <input type="checkbox" checked={data.is_default} onChange={e => setData('is_default', e.target.checked)}
                            className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                        <span className="text-sm text-gray-700">Set as default address</span>
                    </label>

                    <div className="flex gap-3">
                        <PrimaryButton disabled={processing}>
                            {editingId ? 'Update' : 'Add'} Address
                        </PrimaryButton>
                        <button type="button" onClick={cancelForm} className="text-sm text-gray-600 hover:text-gray-800">
                            Cancel
                        </button>
                    </div>
                </form>
            )}
        </section>
    );
}
