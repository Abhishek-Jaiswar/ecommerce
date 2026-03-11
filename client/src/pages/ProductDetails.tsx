import { useParams, useNavigate } from "react-router-dom";
import { useProductQueryById } from "../api/products-queries";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useProductQueryById(id || "");

  if (isLoading)
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-800 border-t-transparent"></div>
      </div>
    );

  if (error)
    return (
      <div className="flex min-h-100 flex-col items-center justify-center gap-4">
        <p className="text-red-500">Error loading product</p>
        <button onClick={() => navigate(-1)} className="text-sm underline">
          Go Back
        </button>
      </div>
    );

  if (!product) return <div className="p-8 text-center">Product not found</div>;

  const price = Number(product.mrp);
  const discount = Number(product.discount);
  const finalPrice = price - (price * discount) / 100;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Navigation */}
      <nav className="mb-8 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <span className="transition-transform group-hover:-translate-x-1">
            ←
          </span>
          Back to products
        </button>
        <div className="flex items-center gap-2 text-xs text-neutral-400">
          <span>Products</span>
          <span>/</span>
          <span className="text-neutral-900">{product.name}</span>
        </div>
      </nav>

      <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-16">
        {/* Left: Image Gallery (Single for now) */}
        <div className="sticky top-24 overflow-hidden rounded-2xl bg-neutral-50 ring-1 ring-neutral-200">
          <img
            src={product.image.url}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform hover:scale-105"
          />
        </div>

        {/* Right: Product Info */}
        <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
          <div className="flex flex-col gap-2">
            <span className="inline-flex w-fit items-center rounded-full bg-neutral-900 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-widest">
              New Arrival
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900">
              {product.name}
            </h1>
          </div>

          <div className="mt-6 flex items-baseline gap-4">
            <p className="text-3xl font-bold tracking-tight text-neutral-900">
              ₹{finalPrice.toFixed(0)}
            </p>
            {discount > 0 && (
              <div className="flex items-center gap-2">
                <p className="text-lg text-neutral-400 line-through decoration-neutral-300">
                  ₹{price.toFixed(0)}
                </p>
                <span className="rounded-md bg-red-600 px-2 py-0.5 text-xs font-bold text-white shadow-sm ring-1 ring-inset ring-red-600/10">
                  {discount}% OFF
                </span>
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-neutral-100 pt-8">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-[0.2em]">
              Description
            </h3>
            <div className="mt-4 space-y-6 text-lg text-neutral-600 leading-relaxed font-medium">
              {product.description}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button className="flex flex-1 items-center justify-center rounded-md bg-neutral-900 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-neutral-800 hover:shadow-xl active:scale-[0.98]">
              Add to Bag
            </button>
            <button className="flex flex-1 items-center justify-center rounded-md border-2 border-neutral-200 bg-white px-8 py-4 text-sm font-bold text-neutral-900 transition-all hover:bg-neutral-50 hover:border-neutral-300 active:scale-[0.98]">
              Checkout
            </button>
          </div>

          {/* Details Grid */}
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-neutral-100 pt-10">
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-400">
                Category
              </dt>
              <dd className="mt-2 flex items-center gap-2 text-sm font-semibold text-neutral-900">
                {typeof product.category === "object" &&
                  product.category.icon && (
                    <div className="h-6 w-6 rounded bg-neutral-100 flex items-center justify-center overflow-hidden border border-neutral-200">
                      <img
                        src={product.category.icon.url}
                        alt={product.category.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                {typeof product.category === "object"
                  ? product.category.name
                  : product.category}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-400">
                Collection
              </dt>
              <dd className="mt-2 text-sm font-semibold text-neutral-900">
                {typeof product.subCategory === "object"
                  ? product.subCategory.name
                  : product.subCategory}
              </dd>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
