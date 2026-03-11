import { useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import { useProductsQuery } from "../api/products-queries";
import { useCategoriesQuery } from "../api/categories-queries";
import { Package, FolderTree, IndianRupee, ShoppingBag } from "lucide-react";

const AdminPanel = () => {
  const navigate = useNavigate();
  const { data: products } = useProductsQuery();
  const { data: categories } = useCategoriesQuery();

  const stats = [
    { name: "Total Products", value: products?.length || 0, icon: Package, color: "bg-blue-50 text-blue-600" },
    { name: "Total Categories", value: categories?.length || 0, icon: FolderTree, color: "bg-purple-50 text-purple-600" },
    { name: "Total Sales", value: "₹0", icon: IndianRupee, color: "bg-green-50 text-green-600" },
    { name: "Orders", value: "0", icon: ShoppingBag, color: "bg-orange-50 text-orange-600" },
  ];

  return (
    <AdminLayout title="Dashboard Overview">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm transition-all hover:shadow-md">
            <div className={`h-12 w-12 rounded-xl ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest">{stat.name}</p>
            <p className="text-3xl font-extrabold text-neutral-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Management Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm">
            <h2 className="text-xl font-extrabold text-neutral-900 mb-6">Management</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => navigate("/admin/products")}
                className="flex flex-col items-start p-6 rounded-xl border border-neutral-100 hover:border-neutral-900 hover:bg-neutral-50 transition-all text-left group"
              >
                <div className="h-10 w-10 rounded-lg bg-neutral-900 text-white flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <Package className="w-5 h-5" />
                </div>
                <span className="text-lg font-bold text-neutral-900">Products</span>
                <span className="text-sm text-neutral-500 mt-1">Manage listings, stock & pricing</span>
              </button>

              <button
                onClick={() => navigate("/admin/categories")}
                className="flex flex-col items-start p-6 rounded-xl border border-neutral-100 hover:border-neutral-900 hover:bg-neutral-50 transition-all text-left group"
              >
                <div className="h-10 w-10 rounded-lg bg-neutral-900 text-white flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <FolderTree className="w-5 h-5" />
                </div>
                <span className="text-lg font-bold text-neutral-900">Categories</span>
                <span className="text-sm text-neutral-500 mt-1">Organize product hierarchy</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm">
            <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-6">Quick Actions</h3>
            <div className="space-y-3">
              <button
                onClick={() => navigate("/admin/products")}
                className="w-full py-3 px-4 bg-neutral-900 text-white rounded-xl text-sm font-bold shadow-lg shadow-neutral-200 transition-transform active:scale-95"
              >
                Add New Product
              </button>
              <button
                onClick={() => navigate("/admin/categories")}
                className="w-full py-3 px-4 bg-white border border-neutral-200 text-neutral-900 rounded-xl text-sm font-bold hover:bg-neutral-50 transition-all"
              >
                Add Category
              </button>
              <div className="pt-4 border-t border-neutral-50">
                <button
                  onClick={() => navigate("/")}
                  className="w-full text-center text-xs font-bold text-neutral-400 hover:text-neutral-900 transition-colors"
                >
                  Preview Storefront
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminPanel;

