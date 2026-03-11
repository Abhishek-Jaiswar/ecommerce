import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/axios";
import type { TProduct } from "../lib/types";

export interface UpdateProductInput {
  name: string;
  mrp: number;
  discount: number;
  tax: number;
  description: string;
  category: string;
  subCategory: string;
}

export function useProductsQuery() {
  return useQuery({
    queryKey: ["products", "list"],
    queryFn: async () => {
      const { data } = await api.get("/admin/products/get-product");
      return data.data;
    },
  });
}

export function useProductQueryById(productId: string) {
  return useQuery({
    queryKey: ["products", "detail", productId],
    queryFn: async () => {
      const { data } = await api.get(
        `/admin/products/get-product/${productId}`,
      );
      return data.data as TProduct;
    },
    enabled: !!productId,
  });
}

export function useCreateProductMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await api.post("/admin/products/create", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products", "list"],
      });
    },
  });
}

export function useUpdateProductMutation(productId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: UpdateProductInput) => {
      const { data } = await api.patch<TProduct>(
        `/admin/products/update-product/${productId}`,
        input,
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products", "list"],
      });
      queryClient.invalidateQueries({
        queryKey: ["products", "detail", productId],
      });
    },
  });
}


export function useDeleteProductMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId: string) => {
      await api.delete(`/admin/products/delete-product/${productId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products", "list"],
      });
    },
  });
}
