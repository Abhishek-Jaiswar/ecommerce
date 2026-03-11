import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect, type ChangeEvent } from "react";
import AdminLayout from "../components/AdminLayout";
import { useCategoriesQuery } from "../api/categories-queries";
import { useSubCategoryQuery, useCreateSubCategoryMutation, useUpdateSubCategoryMutation } from "../api/subcategories-queries";
import { ArrowLeft, Save, Loader2 } from "lucide-react";

const AdminSubCategoryForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const { data: categories } = useCategoriesQuery();
    const { data: subCategory, isLoading: isLoadingSubCategory } = useSubCategoryQuery(id || "");
    const createMutation = useCreateSubCategoryMutation();
    const updateMutation = useUpdateSubCategoryMutation(id || "");

    const [formData, setFormData] = useState({
        name: "",
        categoryId: "",
    });

    useEffect(() => {
        if (isEditMode && subCategory) {
            setFormData({
                name: subCategory.name,
                categoryId: subCategory.categoryId,
            });
        }
    }, [isEditMode, subCategory]);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (isEditMode) {
                await updateMutation.mutateAsync({
                    name: formData.name,
                    categoryId: formData.categoryId,
                });
            } else {
                await createMutation.mutateAsync({
                    name: formData.name,
                    categoryId: formData.categoryId,
                });
            }
            navigate("/admin/categories");
        } catch (error) {
            console.error("Operation failed:", error);
        }
    };

    if (isEditMode && isLoadingSubCategory) {
        return (
            <AdminLayout title="Sub-category Form">
                <div className="flex justify-center p-20">
                    <Loader2 className="animate-spin h-8 w-8 text-neutral-900" />
                </div>
            </AdminLayout>
        );
    }

    const isSubmitting = createMutation.isPending || updateMutation.isPending;

    return (
        <AdminLayout title={isEditMode ? "Edit Sub-category" : "New Sub-category"}>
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
                        <h3 className="text-sm font-black text-neutral-900 uppercase tracking-widest border-b border-neutral-50 pb-4">Sub-category Details</h3>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm text-neutral-700">Sub-category Name</label>
                                <input
                                    required
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-2 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-md transition-all font-medium"
                                    placeholder="e.g. Laptops, T-shirts..."
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-neutral-700">Parent Category</label>
                                <select
                                    required
                                    name="categoryId"
                                    value={formData.categoryId}
                                    onChange={handleInputChange}
                                    className="w-full px-2 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-md transition-all font-medium appearance-none"
                                >
                                    <option value="">Select Parent Category</option>
                                    {categories?.map(cat => (
                                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                                    ))}
                                </select>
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
                            {isEditMode ? "Save Changes" : "Create Sub-category"}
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

export default AdminSubCategoryForm;
