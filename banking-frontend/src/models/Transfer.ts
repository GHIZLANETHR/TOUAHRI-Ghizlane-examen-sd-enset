
export interface Transfer {
    id: string;
    sourceRib: string;
    beneficiaryId: string;
    amount: number;
    description?: string;
    status: string;
    createdAt?: string;
}
