
import api from "./api";
import type { Beneficiary } from "../models/Beneficiary";

export const getBeneficiaries = async (): Promise<Beneficiary[]> => {
    const response = await api.get<Beneficiary[]>("/beneficiaries");
    return response.data;
};

export const getBeneficiaryById = async (
    id: string
): Promise<Beneficiary> => {
    const response = await api.get<Beneficiary>(`/beneficiaries/${id}`);
    return response.data;
};

export const createBeneficiary = async (
    beneficiary: Omit<Beneficiary, "id">
): Promise<Beneficiary> => {
    const response = await api.post<Beneficiary>("/beneficiaries", beneficiary);
    return response.data;
};

export const deleteBeneficiary = async (id: string): Promise<void> => {
    await api.delete(`/beneficiaries/${id}`);
};

// Export objet pour les composants qui utilisent beneficiaryService
export const beneficiaryService = {
    getBeneficiaries,
    getBeneficiaryById,
    createBeneficiary,
    deleteBeneficiary
};
