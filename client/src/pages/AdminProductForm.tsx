import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect, type ChangeEvent } from "react";
import AdminLayout from "../components/AdminLayout";
import { useCategoriesQuery } from "../api/categories-queries";
import { useSubCategoriesQuery } from "../api/subcategories-queries";
import { useCreateProductMutation, useProductQueryById, useUpdateProductMutation } from "../api/products-queries";
import { Upload, X, ArrowLeft, Save, Loader2 } from "lucide-react";
import type { TCategory, TSubCategory } from "../lib/types";

const AdminProductForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    // Queries
    const { data: product, isLoading: isLoadingProduct } = useProductQueryById(id || "");
    const { data: categories } = useCategoriesQuery();
    const { data: subCategories } = useSubCategoriesQuery();
    const createMutation = useCreateProductMutation();
    const updateMutation = useUpdateProductMutation(id || "");

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        mrp: "",
        discount: "",
        tax: "",
        description: "",
        category: "",
        subCategory: "",
    });
    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [filteredSubCategories, setFilteredSubCategories] = useState<TSubCategory[]>([]);

    // Populate form on edit mode
    useEffect(() => {
        if (isEditMode && product) {
            setFormData({
                name: product.name,
                mrp: product.mrp.toString(),
                discount: product.discount.toString(),
                tax: product.tax.toString(),
                description: product.description,
                category: typeof product.category === 'string' ? product.category : (product.category as TCategory)._id,
                subCategory: typeof product.subCategory === 'string' ? product.subCategory : (product.subCategory as TSubCategory)._id,
            });
            setImagePreview(product.image.url);
        }
    }, [isEditMode, product]);

    useEffect(() => {
        if (formData.category && subCategories) {
            const filtered = subCategories.filter(sub => sub.categoryId === formData.category);
            setFilteredSubCategories(filtered);

            // Clear subcategory if it's not in the new list
            if (!filtered.find(sub => sub._id === formData.subCategory)) {
                setFormData(prev => ({ ...prev, subCategory: "" }));
            }
        } else {
            setFilteredSubCategories([]);
        }
    }, [formData.category, subCategories]);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setImage(null);
        setImagePreview(isEditMode ? product?.image.url || null : null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (isEditMode) {
            try {
                await updateMutation.mutateAsync({
                    name: formData.name,
                    mrp: Number(formData.mrp),
                    discount: Number(formData.discount),
                    tax: Number(formData.tax),
                    description: formData.description,
                    category: formData.category,
                    subCategory: formData.subCategory
                });
                navigate("/admin/products");
            } catch (error) {
                console.error("Update failed:", error);
            }
        } else {
            if (!image) {
                alert("Please upload a product image");
                return;
            }

            const data = new FormData();
            data.append("name", formData.name);
            data.append("mrp", formData.mrp);
            data.append("discount", formData.discount);
            data.append("tax", formData.tax);
            data.append("description", formData.description);
            data.append("category", formData.category);
            data.append("subCategory", formData.subCategory);
            data.append("image", image);

            try {
                await createMutation.mutateAsync(data);
                navigate("/admin/products");
            } catch (error) {
                console.error("Creation failed:", error);
            }
        }
    };

    if (isEditMode && isLoadingProduct) {
        return (
            <AdminLayout title="Product Form">
                <div className="flex justify-center p-20">
                    <Loader2 className="animate-spin h-8 w-8 text-neutral-900" />
                </div>
            </AdminLayout>
        );
    }

    const isSubmitting = createMutation.isPending || updateMutation.isPending;

    return (
        <AdminLayout title={isEditMode ? "Edit Product" : "Upload New Product"}>
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => navigate("/admin/products")}
                    className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors mb-8 text-sm font-bold uppercase tracking-widest"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Catalog
                </button>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Info */}
                    <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm space-y-6">
                        <h3 className="text-lg font-black text-neutral-900 border-b border-neutral-50 pb-4">Fill Product Details</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2 lg:col-span-2">
                                <label className="text-sm text-neutral-700">Product Name</label>
                                <input
                                    required
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-2 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-md transition-all font-medium"
                                    placeholder="Enter product title..."
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-neutral-700">Pricing (MRP)</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-neutral-400">₹</span>
                                    <input
                                        required
                                        type="number"
                                        name="mrp"
                                        value={formData.mrp}
                                        onChange={handleInputChange}
                                        className="w-full pl-8 pr-4 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-md transition-all font-medium"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-neutral-700">Discount (%)</label>
                                <input
                                    type="number"
                                    name="discount"
                                    value={formData.discount}
                                    onChange={handleInputChange}
                                    className="w-full px-2 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-md transition-all font-medium"
                                    placeholder="0"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-neutral-700">Tax Rate (%)</label>
                                <input
                                    type="number"
                                    name="tax"
                                    value={formData.tax}
                                    onChange={handleInputChange}
                                    className="w-full px-2 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-md transition-all font-medium"
                                    placeholder="18"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-neutral-700">Description</label>
                            <textarea
                                required
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows={4}
                                className="w-full px-2 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-md transition-all font-medium resize-none"
                                placeholder="Describe your product in detail..."
                            />
                        </div>
                    </div>

                    {/* Taxonomy & Organization */}
                    <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm space-y-6">
                        <h3 className="text-sm font-black text-neutral-900 uppercase tracking-widest border-b border-neutral-50 pb-4">Category</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-neutral-700">Primary Category</label>
                                <select
                                    required
                                    name="category"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                    className="w-full px-2 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-md transition-all font-medium appearance-none"
                                >
                                    <option value="">Select Category</option>
                                    {categories?.map(cat => (
                                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-neutral-700">Sub-category</label>
                                <select
                                    required
                                    name="subCategory"
                                    disabled={!formData.category}
                                    value={formData.subCategory}
                                    onChange={handleInputChange}
                                    className="w-full px-2 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-md transition-all font-medium appearance-none disabled:opacity-50"
                                >
                                    <option value="">Select Sub-category</option>
                                    {filteredSubCategories.map(sub => (
                                        <option key={sub._id} value={sub._id}>{sub.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Visual Media */}
                    <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm space-y-6">
                        <h3 className="text-sm font-black text-neutral-900 uppercase tracking-widest border-b border-neutral-50 pb-4">Product Image</h3>

                        <div className="space-y-4">
                            {imagePreview ? (
                                <div className="relative group rounded-2xl overflow-hidden aspect-video bg-neutral-100 border border-neutral-200">
                                    <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="p-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors shadow-xl"
                                        >
                                            <X className="w-6 h-6" />
                                        </button>
                                    </div>
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-full">Current Image</span>
                                    </div>
                                </div>
                            ) : (
                                <label className="flex flex-col items-center justify-center px-6 py-12 border-2 border-dashed border-neutral-200 rounded-2xl hover:border-neutral-900 transition-colors cursor-pointer group">
                                    <div className="h-16 w-16 bg-neutral-50 text-neutral-400 rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110 group-hover:bg-neutral-900 group-hover:text-white">
                                        <Upload className="w-8 h-8" />
                                    </div>
                                    <p className="text-sm font-bold text-neutral-900">Push to upload</p>
                                    <p className="text-xs text-neutral-400 mt-1">PNG, JPG, WEBP up to 5MB</p>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </label>
                            )}
                        </div>
                    </div>

                    <div className="pt-8 flex gap-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-neutral-900 text-white px-4 py-1.5 rounded-md text-sm font-bold shadow-sm hover:bg-neutral-800 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {isSubmitting ? (
                                <Loader2 className="animate-spin w-4 h-4" />
                            ) : (
                                <Save className="w-4 h-4" />
                            )}
                            {isEditMode ? "Save Changes" : "Publish Product"}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/admin/products")}
                            disabled={isSubmitting}
                            className="px-4 py-1.5 bg-white border border-neutral-200 text-neutral-600 rounded-md text-sm font-bold hover:bg-neutral-50 transition-all disabled:opacity-50"
                        >
                            Discard
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
};

export default AdminProductForm;
