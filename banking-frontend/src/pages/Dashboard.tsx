
import { useEffect, useState } from "react";
import {
    Users,
    ArrowLeftRight,
    Clock,
    CheckCircle,
    RefreshCw
} from "lucide-react";

import { getBeneficiaries } from "../services/beneficiaryService";
import { getTransfers } from "../services/transferService";

import type { Beneficiary } from "../models/Beneficiary";
import type { Transfer } from "../models/Transfer";

export default function Dashboard() {
    const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
    const [transfers, setTransfers] = useState<Transfer[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const [beneficiaryData, transferData] = await Promise.all([
                getBeneficiaries(),
                getTransfers()
            ]);

            setBeneficiaries(beneficiaryData);
            setTransfers(transferData);
        } catch (err) {
            console.error("Erreur Dashboard :", err);
            setError("Impossible de charger les données. Vérifiez que les microservices sont démarrés.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboard();
    }, []);

    const pendingTransfers = transfers.filter(
        (t) => t.status === "PENDING"
    ).length;

    const completedTransfers = transfers.filter(
        (t) => t.status === "COMPLETED"
    ).length;

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-96">
                <RefreshCw className="animate-spin text-blue-600" size={32} />
                <span className="ml-3 text-slate-600">Chargement du tableau de bord...</span>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Tableau de bord
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Vue générale de votre espace bancaire
                    </p>
                </div>

                <button
                    onClick={loadDashboard}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                    <RefreshCw size={17} />
                    Actualiser
                </button>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <StatCard
                    title="Bénéficiaires"
                    value={beneficiaries.length}
                    icon={<Users size={25} />}
                    color="blue"
                />

                <StatCard
                    title="Total des virements"
                    value={transfers.length}
                    icon={<ArrowLeftRight size={25} />}
                    color="purple"
                />

                <StatCard
                    title="En attente"
                    value={pendingTransfers}
                    icon={<Clock size={25} />}
                    color="orange"
                />

                <StatCard
                    title="Terminés"
                    value={completedTransfers}
                    icon={<CheckCircle size={25} />}
                    color="green"
                />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-xl font-semibold text-slate-800 mb-5">
                    Virements récents
                </h2>

                {transfers.length === 0 ? (
                    <p className="text-slate-500 text-center py-8">
                        Aucun virement enregistré pour le moment.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                            <tr className="border-b text-slate-500 text-sm">
                                <th className="py-3">Identifiant</th>
                                <th className="py-3">Montant</th>
                                <th className="py-3">Statut</th>
                            </tr>
                            </thead>

                            <tbody>
                            {transfers.slice(0, 5).map((transfer, index) => (
                                <tr key={transfer.id ?? index} className="border-b last:border-0">
                                    <td className="py-4 text-slate-700">
                                        {transfer.id ?? "—"}
                                    </td>

                                    <td className="py-4 font-semibold text-slate-800">
                                        {transfer.amount ?? "—"}
                                    </td>

                                    <td className="py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                        {transfer.status ?? "INCONNU"}
                      </span>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

interface StatCardProps {
    title: string;
    value: number;
    icon: React.ReactNode;
    color: "blue" | "purple" | "orange" | "green";
}

function StatCard({ title, value, icon, color }: StatCardProps) {
    const colors = {
        blue: "bg-blue-50 text-blue-600",
        purple: "bg-purple-50 text-purple-600",
        orange: "bg-orange-50 text-orange-600",
        green: "bg-green-50 text-green-600"
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color]}`}>
                {icon}
            </div>

            <p className="text-slate-500 mt-4 text-sm">{title}</p>
            <p className="text-3xl font-bold text-slate-800 mt-1">{value}</p>
        </div>
    );
}
