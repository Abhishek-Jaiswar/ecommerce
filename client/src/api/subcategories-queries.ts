import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/axios";
import type { TSubCategory } from "../lib/types";

export interface CreateSubCategoryInput {
    name: string;
    categoryId: string;
}

export function useSubCategoriesQuery() {
    return useQuery({
        queryKey: ["subcategories", "list"],
        queryFn: async () => {
            const { data } = await api.get<{ success: boolean; data: TSubCategory[] }>(
                "/admin/sub-categories/get-sub-category"
            );
            return data.data;
        },
    });
}

export function useSubCategoryQuery(subCategoryId: string) {
    return useQuery({
        queryKey: ["subcategories", "detail", subCategoryId],
        queryFn: async () => {
            const { data } = await api.get<{ success: boolean; data: TSubCategory }>(
                `/admin/sub-categories/get-sub-category/${subCategoryId}`
            );
            return data.data;
        },
        enabled: !!subCategoryId,
    });
}

export function useCreateSubCategoryMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (input: CreateSubCategoryInput) => {
            const { data } = await api.post<TSubCategory>("/admin/sub-categories/create", input);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["subcategories", "list"],
            });
        },
    });
}

export function useUpdateSubCategoryMutation(subCategoryId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (input: CreateSubCategoryInput) => {
            const { data } = await api.patch<TSubCategory>(
                `/admin/sub-categories/update-sub-category/${subCategoryId}`,
                input
            );
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["subcategories", "list"],
            });
            queryClient.invalidateQueries({
                queryKey: ["subcategories", "detail", subCategoryId],
            });
        },
    });
}

export function useDeleteSubCategoryMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (subCategoryId: string) => {
            await api.delete(`/admin/sub-categories/delete-sub-category/${subCategoryId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["subcategories", "list"],
            });
        },
    });
}
