import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/axios";
import type { TCategory } from "../lib/types";

export interface CreateCategoryInput {
  name: string;
  icon: string;
  description?: string;
}

export function useCategoriesQuery() {
  return useQuery({
    queryKey: ["categories", "list"],
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: TCategory[] }>(
        "/admin/categories/get-category"
      );
      return data.data;
    },
  });
}

export function useCategoryQuery(categoryId: string) {
  return useQuery({
    queryKey: ["categories", "detail", categoryId],
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: TCategory }>(
        `/admin/categories/get-category/${categoryId}`,
      );
      return data.data;
    },
    enabled: !!categoryId,
  });
}

export function useCreateCategoryMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await api.post<TCategory>("/admin/categories/create", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories", "list"],
      });
    },
  });
}

export function useUpdateCategoryMutation(categoryId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await api.patch<TCategory>(
        `/admin/categories/update-category/${categoryId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories", "list"],
      });
      queryClient.invalidateQueries({
        queryKey: ["categories", "detail", categoryId],
      });
    },
  });
}

export function useDeleteCategoryMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (categoryId: string) => {
      await api.delete(`/admin/categories/delete-category/${categoryId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories", "list"],
      });
    },
  });
}
