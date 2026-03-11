import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect, type ChangeEvent } from "react";
import AdminLayout from "../components/AdminLayout";
import { useCategoryQuery, useCreateCategoryMutation, useUpdateCategoryMutation } from "../api/categories-queries";
import { ArrowLeft, Save, Loader2, Upload, X } from "lucide-react";

const AdminCategoryForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const { data: category, isLoading: isLoadingCategory } = useCategoryQuery(id || "");
    const createMutation = useCreateCategoryMutation();
    const updateMutation = useUpdateCategoryMutation(id || "");

    const [formData, setFormData] = useState({
        name: "",
    });
    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    useEffect(() => {
        if (isEditMode && category) {
            setFormData({
                name: category.name,
            });
            setImagePreview(category.icon.url);
        }
    }, [isEditMode, category]);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
        setImagePreview(isEditMode ? category?.icon.url || null : null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const data = new FormData();
        data.append("name", formData.name);
        if (image) {
            data.append("icon", image);
        }

        try {
            if (isEditMode) {
                await updateMutation.mutateAsync(data);
            } else {
                if (!image) {
                    alert("Please upload an icon image");
                    return;
                }
                await createMutation.mutateAsync(data);
            }
            navigate("/admin/categories");
        } catch (error) {
            console.error("Operation failed:", error);
        }
    };

    if (isEditMode && isLoadingCategory) {
        return (
            <AdminLayout title="Category Form">
                <div className="flex justify-center p-20">
                    <Loader2 className="animate-spin h-8 w-8 text-neutral-900" />
                </div>
            </AdminLayout>
        );
    }

    const isSubmitting = createMutation.isPending || updateMutation.isPending;

    return (
        <AdminLayout title={isEditMode ? "Edit Category" : "New Category"}>
            <div className="max-w-2xl mx-auto">
                <button
                    onClick={() => navigate("/admin/categories")}
                    className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors mb-8 text-sm font-bold uppercase tracking-widest"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Categories
                </button>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm space-y-6">
                        <h3 className="text-sm font-black text-neutral-900 uppercase tracking-widest border-b border-neutral-50 pb-4">Category Details</h3>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm text-neutral-700">Category Name</label>
                                <input
                                    required
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-2 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-md transition-all font-medium"
                                    placeholder="e.g. Electronics, Fashion..."
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-neutral-700">Category Icon (Image)</label>
                                {imagePreview ? (
                                    <div className="relative group rounded-xl overflow-hidden aspect-square w-32 bg-neutral-100 border border-neutral-200">
                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <button
                                                type="button"
                                                onClick={removeImage}
                                                className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors shadow-lg"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <label className="flex flex-col items-center justify-center w-32 aspect-square border-2 border-dashed border-neutral-200 rounded-xl hover:border-neutral-900 transition-colors cursor-pointer group">
                                        <Upload className="w-6 h-6 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
                                        <span className="text-[10px] font-bold text-neutral-400 mt-2 uppercase">Upload</span>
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
                    </div>

                    <div className="flex gap-4">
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
                            {isEditMode ? "Save Changes" : "Create Category"}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/admin/categories")}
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

export default AdminCategoryForm;
