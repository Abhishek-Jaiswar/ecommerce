import { Link } from "react-router-dom";
import type { TProduct } from "../lib/types";
import { ProductCard } from "./ProductCard";
import { useProductsQuery } from "../api/products-queries";

const FeaturedProducts = () => {
  const { data: products, isLoading, error } = useProductsQuery();
  console.log(products);

  return (
    <div>
      <div className="py-8 flex items-center justify-between">
        <h1 className="text-2xl text-neutral-700 font-bold">
          Featured Products
        </h1>
        <div>
          <Link to={"/products"}>
            <button className="px-3 py-1.5 border border-neutral-200 rounded-md text-neutral-800 text-sm hover:bg-neutral-400 transition-all duration-150 cursor-pointer">
              View All
            </button>
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-5">
        {isLoading && <p>Loading...</p>}
        {error && <p>Error loading products</p>}
        {products?.map((product: TProduct) => (
          <Link key={product._id} to={`/product/${product._id}`}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;
