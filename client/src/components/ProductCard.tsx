import React from "react";
import type { TProduct, TCategory } from "../lib/types";

const getCategoryName = (category: string | TCategory): string | null => {
  return typeof category === "object" ? category?.name || null : null;
};

export const ProductCard = ({ product }: { product: TProduct }) => {
  const price = Number(product.mrp);
  const discount = Number(product.discount);
  const finalPrice = price - (price * discount) / 100;
  const categoryName = getCategoryName(product.category);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-neutral-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {discount > 0 && (
          <span className="inline-flex items-center rounded-full bg-red-500 px-2.5 py-0.5 text-xs font-bold text-white shadow-sm ring-1 ring-inset ring-red-500/10">
            -{discount}%
          </span>
        )}

        {categoryName && (
          <span className="inline-flex w-fit items-center rounded-full bg-neutral-700 px-2.5 py-0.5 text-xs font-medium text-white ">
            {categoryName}
          </span>
        )}

      </div>
      <div className="relative aspect-4/5 h-50 overflow-hidden bg-neutral-100">
        <img
          src={product.image.url}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col p-4 pt-5">
        <div className="mb-1 flex items-start justify-between">
          <h3 className="text-[15px] font-semibold tracking-tight text-neutral-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-neutral-500 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-neutral-900">
              ₹{finalPrice.toFixed(0)}
            </span>
            {discount > 0 && (
              <span className="text-sm text-neutral-400 line-through decoration-neutral-300">
                ₹{price.toFixed(0)}
              </span>
            )}
          </div>

        </div>
        <button className="rounded-md mt-6 bg-neutral-900 px-4 py-1.5 text-xs font-bold text-white transition-all hover:bg-neutral-800 hover:shadow-lg active:scale-95">
          Shop Now
        </button>
      </div>

    </div>
  );
};
