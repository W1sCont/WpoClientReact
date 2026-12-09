import { apiClient } from "./PolyOmniaApi";
import type { User } from "../types/types";

export const userApi = {
    getUsers: async (): Promise<User[]> => {
        const { data } = await apiClient.get<User[]>("/users");
        return data;
    },

    getUserById: async (id: number): Promise<User> => {
        const { data } = await apiClient.get<User>(`users/${id}`);
        return data;
    },

    approveUser: async (id: number) => {
        await apiClient.put(`users/${id}`);
        return true;
    },

    deleteUser: async (id: number) => {
        await apiClient.delete(`users/${id}`);
        return true;
    }
};