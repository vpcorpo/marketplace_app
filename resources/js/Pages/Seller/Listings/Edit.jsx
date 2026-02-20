import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';

export default function Edit({ listing, categories }) {
    const { data, setData, errors, processing } = useForm({
        title: listing.title || '',
        category_id: listing.category_id || '',
        description: listing.description || '',
        price: listing.price || '',
        compare_at_price: listing.compare_at_price || '',
        is_negotiable: listing.is_negotiable || false,
        condition: listing.condition || 'new',
        sku: listing.sku || '',
        quantity: listing.quantity || '',
        low_stock_threshold: listing.low_stock_threshold || '',
        shipping_info: listing.shipping_info || '',
        estimated_delivery: listing.estimated_delivery || '',
        tags: listing.tags || [],
        images: [],
    });

    const [tagInput, setTagInput] = useState('');
    const [imagePreviews, setImagePreviews] = useState([]);
    const [existingMedia, setExistingMedia] = useState(listing.media || []);
    const fileInputRef = useRef(null);

    // Determine initial parent category from the listing's category
    const findParentCategory = () => {
        if (!listing.category) return '';
        // If the category has a parent_id, find the parent
        if (listing.category.parent_id) {
            return String(listing.category.parent_id);
        }
        // Otherwise, the category itself might be a parent
        const isParent = categories.find((cat) => cat.id === listing.category.id);
        return isParent ? String(listing.category.id) : '';
    };

    const [selectedParentCategory, setSelectedParentCategory] = useState(findParentCategory);
    const [childCategories, setChildCategories] = useState(() => {
        const parentId = findParentCategory();
        if (parentId) {
            const parent = categories.find((cat) => cat.id === parseInt(parentId));
            return parent?.children || [];
        }
        return [];
    });

    const handleParentCategoryChange = (e) => {
        const parentId = e.target.value;
        setSelectedParentCategory(parentId);
        setData('category_id', '');

        if (parentId) {
            const parent = categories.find((cat) => cat.id === parseInt(parentId));
            setChildCategories(parent?.children || []);
        } else {
            setChildCategories([]);
        }
    };

    const handleChildCategoryChange = (e) => {
        setData('category_id', e.target.value);
    };

    const addTag = () => {
        const tag = tagInput.trim();
        if (tag && data.tags.length < 10 && !data.tags.includes(tag)) {
            setData('tags', [...data.tags, tag]);
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove) => {
        setData('tags', data.tags.filter((tag) => tag !== tagToRemove));
    };

    const handleTagKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTag();
        }
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        const totalImages = existingMedia.length + data.images.length + files.length;

        if (totalImages > 10) {
            alert('You can have a maximum of 10 images total.');
            return;
        }

        const validFiles = [];
        const validPreviews = [];

        files.forEach((file) => {
            if (file.size > 5 * 1024 * 1024) {
                alert(`"${file.name}" exceeds the 5MB limit and was not added.`);
                return;
            }
            validFiles.push(file);
            validPreviews.push({
                url: URL.createObjectURL(file),
                name: file.name,
            });
        });

        setData('images', [...data.images, ...validFiles]);
        setImagePreviews([...imagePreviews, ...validPreviews]);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const removeNewImage = (index) => {
        const newImages = [...data.images];
        const newPreviews = [...imagePreviews];

        URL.revokeObjectURL(newPreviews[index].url);
        newImages.splice(index, 1);
        newPreviews.splice(index, 1);

        setData('images', newImages);
        setImagePreviews(newPreviews);
    };

    const deleteExistingMedia = (media) => {
        if (confirm('Are you sure you want to delete this image?')) {
            router.delete(route('seller.listings.media.destroy', [listing.slug, media.id]), {
                preserveScroll: true,
                onSuccess: () => {
                    setExistingMedia(existingMedia.filter((m) => m.id !== media.id));
                },
            });
        }
    };

    const submit = (status) => {
        const formData = new FormData();

        formData.append('_method', 'PUT');
        formData.append('title', data.title);
        formData.append('category_id', data.category_id);
        formData.append('description', data.description);
        formData.append('price', data.price);
        formData.append('compare_at_price', data.compare_at_price);
        formData.append('is_negotiable', data.is_negotiable ? '1' : '0');
        formData.append('condition', data.condition);
        formData.append('sku', data.sku);
        formData.append('quantity', data.quantity);
        formData.append('low_stock_threshold', data.low_stock_threshold);
        formData.append('shipping_info', data.shipping_info);
        formData.append('estimated_delivery', data.estimated_delivery);
        formData.append('status', status);

        data.tags.forEach((tag, index) => {
            formData.append(`tags[${index}]`, tag);
        });

        data.images.forEach((image, index) => {
            formData.append(`images[${index}]`, image);
        });

        router.post(route('seller.listings.update', listing.slug), formData);
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Listing
                    </h2>
                    <Link
                        href={route('seller.listings.index')}
                        className="text-sm text-indigo-600 hover:text-indigo-500"
                    >
                        Back to Listings
                    </Link>
                </div>
            }
        >
            <Head title="Edit Listing" />

            <div className="py-12">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <form onSubmit={(e) => e.preventDefault()}>
                        {/* Basic Info Section */}
                        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                                <h3 className="text-lg font-medium text-gray-900">Basic Information</h3>
                            </div>
                            <div className="space-y-6 p-6">
                                {/* Title */}
                                <div>
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                                        Title <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="title"
                                        type="text"
                                        maxLength={120}
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="Enter listing title"
                                    />
                                    <div className="mt-1 flex justify-between">
                                        {errors.title && (
                                            <p className="text-sm text-red-600">{errors.title}</p>
                                        )}
                                        <p className="text-xs text-gray-400 ml-auto">
                                            {data.title.length}/120
                                        </p>
                                    </div>
                                </div>

                                {/* Category (Nested Select) */}
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="parent_category" className="block text-sm font-medium text-gray-700">
                                            Parent Category <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            id="parent_category"
                                            value={selectedParentCategory}
                                            onChange={handleParentCategoryChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        >
                                            <option value="">Select parent category</option>
                                            {categories.map((cat) => (
                                                <option key={cat.id} value={cat.id}>
                                                    {cat.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="category_id" className="block text-sm font-medium text-gray-700">
                                            Subcategory <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            id="category_id"
                                            value={data.category_id}
                                            onChange={handleChildCategoryChange}
                                            disabled={!selectedParentCategory}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed sm:text-sm"
                                        >
                                            <option value="">Select subcategory</option>
                                            {childCategories.map((child) => (
                                                <option key={child.id} value={child.id}>
                                                    {child.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.category_id && (
                                            <p className="mt-1 text-sm text-red-600">{errors.category_id}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Description */}
                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                                        Description <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="description"
                                        rows={6}
                                        maxLength={5000}
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="Describe your listing in detail..."
                                    />
                                    <div className="mt-1 flex justify-between">
                                        {errors.description && (
                                            <p className="text-sm text-red-600">{errors.description}</p>
                                        )}
                                        <p className="text-xs text-gray-400 ml-auto">
                                            {data.description.length}/5000
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Pricing Section */}
                        <div className="mt-6 overflow-hidden rounded-lg bg-white shadow-sm">
                            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                                <h3 className="text-lg font-medium text-gray-900">Pricing</h3>
                            </div>
                            <div className="space-y-6 p-6">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                                            Price <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative mt-1 rounded-md shadow-sm">
                                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                                <span className="text-gray-500 sm:text-sm">$</span>
                                            </div>
                                            <input
                                                id="price"
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                value={data.price}
                                                onChange={(e) => setData('price', e.target.value)}
                                                className="block w-full rounded-md border-gray-300 pl-7 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                                placeholder="0.00"
                                            />
                                        </div>
                                        {errors.price && (
                                            <p className="mt-1 text-sm text-red-600">{errors.price}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label htmlFor="compare_at_price" className="block text-sm font-medium text-gray-700">
                                            Compare at Price
                                        </label>
                                        <div className="relative mt-1 rounded-md shadow-sm">
                                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                                <span className="text-gray-500 sm:text-sm">$</span>
                                            </div>
                                            <input
                                                id="compare_at_price"
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                value={data.compare_at_price}
                                                onChange={(e) => setData('compare_at_price', e.target.value)}
                                                className="block w-full rounded-md border-gray-300 pl-7 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                                placeholder="0.00"
                                            />
                                        </div>
                                        {errors.compare_at_price && (
                                            <p className="mt-1 text-sm text-red-600">{errors.compare_at_price}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <input
                                        id="is_negotiable"
                                        type="checkbox"
                                        checked={data.is_negotiable}
                                        onChange={(e) => setData('is_negotiable', e.target.checked)}
                                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <label htmlFor="is_negotiable" className="ml-2 block text-sm text-gray-700">
                                        Price is negotiable
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="mt-6 overflow-hidden rounded-lg bg-white shadow-sm">
                            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                                <h3 className="text-lg font-medium text-gray-900">Details</h3>
                            </div>
                            <div className="space-y-6 p-6">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="condition" className="block text-sm font-medium text-gray-700">
                                            Condition <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            id="condition"
                                            value={data.condition}
                                            onChange={(e) => setData('condition', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        >
                                            <option value="new">New</option>
                                            <option value="used">Used</option>
                                            <option value="refurbished">Refurbished</option>
                                        </select>
                                        {errors.condition && (
                                            <p className="mt-1 text-sm text-red-600">{errors.condition}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label htmlFor="sku" className="block text-sm font-medium text-gray-700">
                                            SKU
                                        </label>
                                        <input
                                            id="sku"
                                            type="text"
                                            value={data.sku}
                                            onChange={(e) => setData('sku', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                            placeholder="e.g., SKU-001"
                                        />
                                        {errors.sku && (
                                            <p className="mt-1 text-sm text-red-600">{errors.sku}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">
                                            Quantity <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            id="quantity"
                                            type="number"
                                            min="0"
                                            value={data.quantity}
                                            onChange={(e) => setData('quantity', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                            placeholder="0"
                                        />
                                        {errors.quantity && (
                                            <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label htmlFor="low_stock_threshold" className="block text-sm font-medium text-gray-700">
                                            Low Stock Threshold
                                        </label>
                                        <input
                                            id="low_stock_threshold"
                                            type="number"
                                            min="0"
                                            value={data.low_stock_threshold}
                                            onChange={(e) => setData('low_stock_threshold', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                            placeholder="e.g., 5"
                                        />
                                        {errors.low_stock_threshold && (
                                            <p className="mt-1 text-sm text-red-600">{errors.low_stock_threshold}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Shipping Section */}
                        <div className="mt-6 overflow-hidden rounded-lg bg-white shadow-sm">
                            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                                <h3 className="text-lg font-medium text-gray-900">Shipping</h3>
                            </div>
                            <div className="space-y-6 p-6">
                                <div>
                                    <label htmlFor="shipping_info" className="block text-sm font-medium text-gray-700">
                                        Shipping Information
                                    </label>
                                    <textarea
                                        id="shipping_info"
                                        rows={3}
                                        value={data.shipping_info}
                                        onChange={(e) => setData('shipping_info', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="Describe shipping options, costs, and restrictions..."
                                    />
                                    {errors.shipping_info && (
                                        <p className="mt-1 text-sm text-red-600">{errors.shipping_info}</p>
                                    )}
                                </div>
                                <div>
                                    <label htmlFor="estimated_delivery" className="block text-sm font-medium text-gray-700">
                                        Estimated Delivery
                                    </label>
                                    <input
                                        id="estimated_delivery"
                                        type="text"
                                        value={data.estimated_delivery}
                                        onChange={(e) => setData('estimated_delivery', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="e.g., 3-5 business days"
                                    />
                                    {errors.estimated_delivery && (
                                        <p className="mt-1 text-sm text-red-600">{errors.estimated_delivery}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Tags Section */}
                        <div className="mt-6 overflow-hidden rounded-lg bg-white shadow-sm">
                            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                                <h3 className="text-lg font-medium text-gray-900">Tags</h3>
                            </div>
                            <div className="space-y-4 p-6">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        value={tagInput}
                                        onChange={(e) => setTagInput(e.target.value)}
                                        onKeyDown={handleTagKeyDown}
                                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        placeholder="Type a tag and press Enter"
                                        disabled={data.tags.length >= 10}
                                    />
                                    <button
                                        type="button"
                                        onClick={addTag}
                                        disabled={data.tags.length >= 10 || !tagInput.trim()}
                                        className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:bg-gray-300 disabled:cursor-not-allowed"
                                    >
                                        Add
                                    </button>
                                </div>
                                <p className="text-xs text-gray-400">
                                    {data.tags.length}/10 tags
                                </p>
                                {data.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {data.tags.map((tag, index) => (
                                            <span
                                                key={index}
                                                className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700"
                                            >
                                                {tag}
                                                <button
                                                    type="button"
                                                    onClick={() => removeTag(tag)}
                                                    className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full text-indigo-400 hover:bg-indigo-200 hover:text-indigo-600"
                                                >
                                                    <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                                    </svg>
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                )}
                                {errors.tags && (
                                    <p className="text-sm text-red-600">{errors.tags}</p>
                                )}
                            </div>
                        </div>

                        {/* Images Section */}
                        <div className="mt-6 overflow-hidden rounded-lg bg-white shadow-sm">
                            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                                <h3 className="text-lg font-medium text-gray-900">Images</h3>
                            </div>
                            <div className="space-y-6 p-6">
                                {/* Existing Images */}
                                {existingMedia.length > 0 && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-3">
                                            Current Images
                                        </label>
                                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                                            {existingMedia.map((media) => (
                                                <div key={media.id} className="group relative">
                                                    <img
                                                        src={`/storage/${media.file_path}`}
                                                        alt={`Listing image`}
                                                        className="h-24 w-full rounded-lg object-cover"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => deleteExistingMedia(media)}
                                                        className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white shadow-sm hover:bg-red-600"
                                                    >
                                                        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Upload New Images */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Upload Additional Images (max {10 - existingMedia.length} more, max 5MB each)
                                    </label>
                                    <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                                        <div className="text-center">
                                            <svg className="mx-auto h-12 w-12 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                                                <path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clipRule="evenodd" />
                                            </svg>
                                            <div className="mt-4 flex text-sm leading-6 text-gray-600">
                                                <label
                                                    htmlFor="file-upload"
                                                    className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                                                >
                                                    <span>Upload files</span>
                                                    <input
                                                        id="file-upload"
                                                        ref={fileInputRef}
                                                        type="file"
                                                        multiple
                                                        accept="image/*"
                                                        onChange={handleImageChange}
                                                        className="sr-only"
                                                        disabled={existingMedia.length + data.images.length >= 10}
                                                    />
                                                </label>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs leading-5 text-gray-600">
                                                PNG, JPG, GIF up to 5MB each
                                            </p>
                                        </div>
                                    </div>
                                    {errors.images && (
                                        <p className="mt-1 text-sm text-red-600">{errors.images}</p>
                                    )}
                                </div>

                                {/* New Image Previews */}
                                {imagePreviews.length > 0 && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-3">
                                            New Images to Upload
                                        </label>
                                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                                            {imagePreviews.map((preview, index) => (
                                                <div key={index} className="group relative">
                                                    <img
                                                        src={preview.url}
                                                        alt={preview.name}
                                                        className="h-24 w-full rounded-lg object-cover"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeNewImage(index)}
                                                        className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white shadow-sm hover:bg-red-600"
                                                    >
                                                        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                                        </svg>
                                                    </button>
                                                    <p className="mt-1 truncate text-xs text-gray-500">{preview.name}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Submit Buttons */}
                        <div className="mt-6 flex items-center justify-end gap-3">
                            <Link
                                href={route('seller.listings.index')}
                                className="rounded-md px-4 py-2 text-sm font-semibold text-gray-700 hover:text-gray-900"
                            >
                                Cancel
                            </Link>
                            <button
                                type="button"
                                onClick={() => submit('draft')}
                                disabled={processing}
                                className="inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Save as Draft
                            </button>
                            <button
                                type="button"
                                onClick={() => submit(listing.status === 'active' ? 'active' : 'active')}
                                disabled={processing}
                                className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
                            >
                                Update & Publish
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
