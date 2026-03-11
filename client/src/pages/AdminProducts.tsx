import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDeleteProductMutation, useProductsQuery } from "../api/products-queries";
import AdminLayout from "../components/AdminLayout";
import type { TProduct } from "../lib/types";
import { Plus, X, Pencil, Trash2 } from "lucide-react";

const AdminProducts = () => {
  const navigate = useNavigate();
  const { data: products, isLoading } = useProductsQuery();
  const deleteProductMutation = useDeleteProductMutation();

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProductMutation.mutate(id);
    }
  };

  return (
    <AdminLayout title="Product Management">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-widest">Inventory List</h2>
          <p className="text-neutral-500 text-sm mt-1">Found {products?.length || 0} products in catalog</p>
        </div>
        <button
          onClick={() => navigate("/admin/products/new")}
          className="px-6 py-2.5 bg-neutral-900 text-white rounded-xl text-sm font-bold shadow-lg shadow-neutral-200 transition-all active:scale-95 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New Product
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neutral-900"></div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-neutral-50 border-b border-neutral-100">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400">Product Details</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400 text-center">Price</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400 text-center">Discount</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {products?.map((product: TProduct) => (
                  <tr key={product._id} className="hover:bg-neutral-50/50 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-lg bg-neutral-100 overflow-hidden ring-1 ring-neutral-200">
                          <img src={product.image.url} alt="" className="h-full w-full object-cover" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-neutral-900 line-clamp-1">{product.name}</p>
                          <p className="text-xs text-neutral-400 truncate max-w-xs">{product.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <p className="text-sm font-bold text-neutral-900">₹{product.mrp}</p>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className="px-2 py-1 rounded-md bg-green-50 text-green-600 text-[10px] font-bold uppercase">
                        {product.discount}% OFF
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => navigate(`/admin/products/edit/${product._id}`)}
                          className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors"
                          title="Edit Product"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2 text-neutral-400 hover:text-red-600 transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {products?.length === 0 && (
            <div className="p-20 text-center">
              <p className="text-neutral-400 text-sm italic">No products found. Start by adding one above.</p>
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
};



export default AdminProducts;

