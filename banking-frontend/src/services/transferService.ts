
import api from "./api";
import type { Transfer } from "../models/Transfer";

export const getTransfers = async (): Promise<Transfer[]> => {
    const response = await api.get<Transfer[]>("/transfers");
    return response.data;
};

export const getTransferById = async (
    id: string
): Promise<Transfer> => {
    const response = await api.get<Transfer>(`/transfers/${id}`);
    return response.data;
};

export const createTransfer = async (
    transfer: Omit<Transfer, "id">
): Promise<Transfer> => {
    const response = await api.post<Transfer>("/transfers", transfer);
    return response.data;
};

export const deleteTransfer = async (id: string): Promise<void> => {
    await api.delete(`/transfers/${id}`);
};

// Export objet pour les composants utilisant transferService
export const transferService = {
    getTransfers,
    getTransferById,
    createTransfer,
    deleteTransfer
};
