import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "..";
import type { IUser } from "@/types";

export const user = "users";

export const useUser = () => {
  const client = useQueryClient();

  const getUsers = () =>
    useQuery<IUser[]>({
      queryKey: [user],
      queryFn: () => api.get("users").then((res) => res.data),
    });

  const getUsersById = (id: number, options?: { enabled?: boolean }) =>
    useQuery<IUser>({
      queryKey: [user, id],
      queryFn: () => api.get(`users/${id}`).then((res) => res.data),
      enabled: options?.enabled ?? true,
    });

  const createUser = useMutation({
    mutationFn: (data: any) => api.post("users", data),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: [user] });
    },
  });

  const deleteUser = useMutation({
    mutationFn: (id: number) => api.delete(`users/${id}`),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: [user] });
    },
  });

  const updateUser = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      api.patch(`users/${id}`, data),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: [user] });
    },
  });

  return { getUsers, getUsersById, createUser, updateUser, deleteUser };
};
