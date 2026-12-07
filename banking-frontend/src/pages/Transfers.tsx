
import { useEffect, useState } from "react";
import { transferService } from "../services/transferService";
import { beneficiaryService } from "../services/beneficiaryService";
import type { Transfer } from "../models/Transfer";
import type { Beneficiary } from "../models/Beneficiary";
import { ArrowLeftRight, RefreshCw } from "lucide-react";

export default function Transfers() {
    const [transfers, setTransfers] = useState<Transfer[]>([]);
    const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        sourceRib: "",
        beneficiaryId: "",
        amount: "",
        description: "",
    });

    const loadData = async () => {
        try {
            setLoading(true);
            setError("");

            const [transferData, beneficiaryData] = await Promise.all([
                transferService.getAll(),
                beneficiaryService.getAll(),
            ]);

            setTransfers(transferData);
            setBeneficiaries(beneficiaryData);
        } catch {
            setError("Impossible de charger les virements.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await transferService.create({
                ...form,
                amount: Number(form.amount),
            });

            setForm({
                sourceRib: "",
                beneficiaryId: "",
                amount: "",
                description: "",
            });

            await loadData();
        } catch {
            setError("Erreur lors de la création du virement.");
        }
    };

    const handleExecute = async (id: string) => {
        try {
            await transferService.execute(id);
            await loadData();
        } catch {
            setError("Impossible d'exécuter ce virement.");
        }
    };

    const handleCancel = async (id: string) => {
        if (!window.confirm("Annuler ce virement ?")) return;

        try {
            await transferService.cancel(id);
            await loadData();
        } catch {
            setError("Impossible d'annuler ce virement.");
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Gestion des virements
                </h1>
                <p className="text-gray-500">
                    Créer et suivre vos opérations bancaires.
                </p>
            </div>

            {error && (
                <div className="rounded-lg bg-red-100 p-3 text-red-700">
                    {error}
                </div>
            )}

            <div className="rounded-xl bg-white p-6 shadow-sm">
                <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
                    <ArrowLeftRight size={20} />
                    Nouveau virement
                </h2>

                <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
                    <input
                        className="rounded-lg border p-3"
                        placeholder="RIB du compte source"
                        value={form.sourceRib}
                        onChange={(e) =>
                            setForm({ ...form, sourceRib: e.target.value })
                        }
                        required
                    />

                    <select
                        className="rounded-lg border p-3"
                        value={form.beneficiaryId}
                        onChange={(e) =>
                            setForm({ ...form, beneficiaryId: e.target.value })
                        }
                        required
                    >
                        <option value="">Choisir un bénéficiaire</option>
                        {beneficiaries.map((b) => (
                            <option key={b.id} value={b.id}>
                                {b.firstName} {b.lastName} - {b.rib}
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        className="rounded-lg border p-3"
                        placeholder="Montant (MAD)"
                        value={form.amount}
                        onChange={(e) =>
                            setForm({ ...form, amount: e.target.value })
                        }
                        required
                    />

                    <input
                        className="rounded-lg border p-3"
                        placeholder="Description"
                        value={form.description}
                        onChange={(e) =>
                            setForm({ ...form, description: e.target.value })
                        }
                    />

                    <button
                        type="submit"
                        className="rounded-lg bg-blue-600 p-3 font-medium text-white hover:bg-blue-700 md:col-span-2"
                    >
                        Créer le virement
                    </button>
                </form>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Historique des virements</h2>
                    <button
                        onClick={loadData}
                        className="flex items-center gap-2 rounded-lg border px-3 py-2"
                    >
                        <RefreshCw size={16} />
                        Actualiser
                    </button>
                </div>

                {loading ? (
                    <p>Chargement...</p>
                ) : transfers.length === 0 ? (
                    <p className="text-gray-500">Aucun virement trouvé.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="border-b bg-gray-50 text-sm text-gray-500">
                            <tr>
                                <th className="p-3">Identifiant</th>
                                <th className="p-3">Montant</th>
                                <th className="p-3">Statut</th>
                                <th className="p-3">Description</th>
                                <th className="p-3">Actions</th>
                            </tr>
                            </thead>

                            <tbody>
                            {transfers.map((t) => (
                                <tr key={t.id} className="border-b">
                                    <td className="p-3">{t.id}</td>
                                    <td className="p-3 font-semibold">
                                        {t.amount} MAD
                                    </td>
                                    <td className="p-3">{t.status}</td>
                                    <td className="p-3">{t.description || "-"}</td>
                                    <td className="p-3">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleExecute(t.id)}
                                                disabled={t.status !== "PENDING"}
                                                className="rounded bg-green-100 px-3 py-1 text-green-700 disabled:opacity-40"
                                            >
                                                Exécuter
                                            </button>

                                            <button
                                                onClick={() => handleCancel(t.id)}
                                                disabled={t.status !== "PENDING"}
                                                className="rounded bg-red-100 px-3 py-1 text-red-700 disabled:opacity-40"
                                            >
                                                Annuler
                                            </button>
                                        </div>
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
