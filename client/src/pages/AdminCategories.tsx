import { useNavigate } from "react-router-dom";
import { useCategoriesQuery, useDeleteCategoryMutation } from "../api/categories-queries";
import { useSubCategoriesQuery, useDeleteSubCategoryMutation } from "../api/subcategories-queries";
import AdminLayout from "../components/AdminLayout";
import { Plus, Pencil, Trash2, FolderTree, Layers } from "lucide-react";

const AdminCategories = () => {
  const navigate = useNavigate();
  const { data: categories, isLoading: isLoadingCats } = useCategoriesQuery();
  const { data: subCategories, isLoading: isLoadingSubs } = useSubCategoriesQuery();
  const deleteCategoryMutation = useDeleteCategoryMutation();
  const deleteSubCategoryMutation = useDeleteSubCategoryMutation();

  const handleDeleteCategory = (id: string) => {
    if (confirm("Are you sure? This will not delete sub-categories but might affect product filtering.")) {
      deleteCategoryMutation.mutate(id);
    }
  };

  const handleDeleteSubCategory = (id: string) => {
    if (confirm("Are you sure you want to delete this sub-category?")) {
      deleteSubCategoryMutation.mutate(id);
    }
  };

  return (
    <AdminLayout title="Taxonomy Management">
      {/* Categories Section */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-widest">Primary Categories</h2>
          <p className="text-neutral-500 text-sm mt-1">Organizing {categories?.length || 0} top-level segments</p>
        </div>
        <button
          onClick={() => navigate("/admin/categories/new")}
          className="px-6 py-2.5 bg-neutral-900 text-white rounded-xl text-sm font-bold shadow-lg shadow-neutral-200 transition-all active:scale-95 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm overflow-hidden mb-12">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-neutral-50 border-b border-neutral-100">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400">Category</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400">Icon</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {isLoadingCats ? (
                <tr><td colSpan={3} className="p-10 text-center"><Loader2 className="animate-spin w-6 h-6 mx-auto text-neutral-300" /></td></tr>
              ) : categories?.map((cat) => (
                <tr key={cat._id} className="hover:bg-neutral-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-neutral-900">{cat.name}</p>
                    <p className="text-[10px] font-mono text-neutral-400 uppercase">#{cat._id.slice(-6)}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-10 w-10 rounded-lg bg-neutral-50 flex items-center justify-center border border-neutral-100 overflow-hidden">
                      <img src={cat.icon.url} alt={cat.name} className="w-full h-full object-cover" />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => navigate(`/admin/categories/edit/${cat._id}`)} className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => handleDeleteCategory(cat._id)} className="p-2 text-neutral-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sub-categories Section */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-widest">Sub-categories</h2>
          <p className="text-neutral-500 text-sm mt-1">Refining {subCategories?.length || 0} sub-segments</p>
        </div>
        <button
          onClick={() => navigate("/admin/sub-categories/new")}
          className="px-6 py-2.5 bg-white border border-neutral-200 text-neutral-900 rounded-xl text-sm font-bold shadow-sm transition-all active:scale-95 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Sub-category
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-neutral-50 border-b border-neutral-100">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400">Sub-category</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400">Parent</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {isLoadingSubs ? (
                <tr><td colSpan={3} className="p-10 text-center"><Loader2 className="animate-spin w-6 h-6 mx-auto text-neutral-300" /></td></tr>
              ) : subCategories?.map((sub) => (
                <tr key={sub._id} className="hover:bg-neutral-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-neutral-900">{sub.name}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-neutral-100 text-neutral-600 text-[10px] font-bold rounded-md uppercase tracking-wider">
                      {categories?.find(c => c._id === sub.categoryId)?.name || "Unknown"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => navigate(`/admin/sub-categories/edit/${sub._id}`)} className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => handleDeleteSubCategory(sub._id)} className="p-2 text-neutral-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

const Loader2 = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg>
);

export default AdminCategories;
