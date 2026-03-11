import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import type { TProduct } from "../lib/types";
import { useProductsQuery } from "../api/products-queries";
import { useCategoriesQuery } from "../api/categories-queries";
import { useSubCategoriesQuery } from "../api/subcategories-queries";
import { Search, X } from "lucide-react";

const ProductsPage = () => {
  const { data: products, isLoading: productsLoading, error: productsError } = useProductsQuery();
  const { data: categories, isLoading: categoriesLoading } = useCategoriesQuery();
  const { data: subCategories, isLoading: subCategoriesLoading } = useSubCategoriesQuery();
  const navigate = useNavigate();

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleCategory = (catId: string) => {
    setSelectedCategories(prev =>
      prev.includes(catId) ? prev.filter(id => id !== catId) : [...prev, catId]
    );
  };

  const toggleSubCategory = (subCatId: string) => {
    setSelectedSubCategories(prev =>
      prev.includes(subCatId) ? prev.filter(id => id !== subCatId) : [...prev, subCatId]
    );
  };

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let result = [...products];

    // Search Filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(query));
    }

    // Category Filter
    if (selectedCategories.length > 0) {
      result = result.filter(p => {
        const catId = typeof p.category === 'object' ? p.category._id : p.category;
        return selectedCategories.includes(catId);
      });
    }

    // SubCategory Filter
    if (selectedSubCategories.length > 0) {
      result = result.filter(p => {
        const subCatId = typeof p.subCategory === 'object' ? p.subCategory._id : p.subCategory;
        return selectedSubCategories.includes(subCatId);
      });
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => (a.mrp - (a.mrp * a.discount) / 100) - (b.mrp - (b.mrp * b.discount) / 100));
        break;
      case "price-high":
        result.sort((a, b) => (b.mrp - (b.mrp * b.discount) / 100) - (a.mrp - (a.mrp * a.discount) / 100));
        break;
      case "newest":
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return result;
  }, [products, selectedCategories, selectedSubCategories, sortBy]);

  if (productsLoading || categoriesLoading || subCategoriesLoading)
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-800 border-t-transparent"></div>
      </div>
    );

  if (productsError)
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
        <p className="text-red-500">Error loading products</p>
        <button onClick={() => window.location.reload()} className="text-sm underline">Retry</button>
      </div>
    );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64">
          <div className="sticky top-24 space-y-8">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-b pb-4">Categories</h3>
              <div className="mt-6 space-y-6">
                {categories?.map((cat) => (
                  <div key={cat._id} className="space-y-3">
                    <label className="flex items-center gap-3 text-sm text-neutral-800 hover:text-neutral-900 cursor-pointer font-bold">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900"
                        checked={selectedCategories.includes(cat._id)}
                        onChange={() => toggleCategory(cat._id)}
                      />
                      {cat.name}
                    </label>

                    {/* Subcategories */}
                    <div className="ml-7 space-y-2 border-l border-neutral-100 pl-4">
                      {subCategories
                        ?.filter(sub => sub.categoryId === cat._id)
                        .map(sub => (
                          <label key={sub._id} className="flex items-center gap-3 text-xs text-neutral-500 hover:text-neutral-900 cursor-pointer group">
                            <input
                              type="checkbox"
                              className="h-3.5 w-3.5 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900 transition-colors"
                              checked={selectedSubCategories.includes(sub._id)}
                              onChange={() => toggleSubCategory(sub._id)}
                            />
                            <span className={`transition-colors ${selectedSubCategories.includes(sub._id) ? 'font-medium text-neutral-900' : ''}`}>
                              {sub.name}
                            </span>
                          </label>
                        ))
                      }
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {(selectedCategories.length > 0 || selectedSubCategories.length > 0) && (
              <button
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedSubCategories([]);
                  setSearchQuery("");
                }}
                className="text-xs font-semibold text-neutral-400 hover:text-neutral-900 underline underline-offset-4"
              >
                Clear all filters
              </button>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900">Products</h1>
              <p className="mt-2 text-sm text-neutral-500">{filteredProducts.length} items found</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 group-focus-within:text-neutral-900 transition-colors" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-9 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-neutral-900 focus:ring-4 focus:ring-neutral-100 outline-none transition-all w-full sm:w-64"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-900 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 shadow-sm focus:border-neutral-900 focus:ring-0 outline-none cursor-pointer hover:border-neutral-300 transition-colors"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 flex flex-col items-center gap-4">
              <div className="p-4 bg-neutral-50 rounded-full">
                <svg className="w-8 h-8 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <p className="text-neutral-500 font-medium">No products found matching your selection.</p>
              <button
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedSubCategories([]);
                  setSearchQuery("");
                }}
                className="text-sm font-semibold text-neutral-900 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
              {filteredProducts.map((product: TProduct) => (
                <div
                  key={product._id}
                  onClick={() => navigate(`/product/${product._id}`)}
                  className="cursor-pointer"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
