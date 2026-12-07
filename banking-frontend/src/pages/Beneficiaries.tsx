
import { useEffect, useState } from "react";
import { beneficiaryService } from "../services/beneficiaryService";
import type { Beneficiary } from "../models/Beneficiary";
import {
    UserPlus,
    Trash2,
    RefreshCw,
    Users,
} from "lucide-react";

export default function Beneficiaries() {
    const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        rib: "",
        personType: "PHYSICAL" as "PHYSICAL" | "LEGAL",
    });

    const loadBeneficiaries = async () => {
        try {
            setLoading(true);
            setError("");
            const data = await beneficiaryService.getAll();
            setBeneficiaries(data);
        } catch {
            setError("Impossible de charger les bénéficiaires.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBeneficiaries();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await beneficiaryService.create(form);
            setForm({
                firstName: "",
                lastName: "",
                rib: "",
                personType: "PHYSICAL",
            });
            await loadBeneficiaries();
        } catch {
            setError("Erreur lors de la création du bénéficiaire.");
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm("Supprimer ce bénéficiaire ?")) return;

        try {
            await beneficiaryService.delete(id);
            await loadBeneficiaries();
        } catch {
            setError("Erreur lors de la suppression.");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Gestion des bénéficiaires
                    </h1>
                    <p className="text-gray-500">
                        Ajouter et gérer vos bénéficiaires bancaires.
                    </p>
                </div>

                <button
                    onClick={loadBeneficiaries}
                    className="flex items-center gap-2 rounded-lg border px-4 py-2"
                >
                    <RefreshCw size={17} />
                    Actualiser
                </button>
            </div>

            {error && (
                <div className="rounded-lg bg-red-100 p-3 text-red-700">
                    {error}
                </div>
            )}

            <div className="rounded-xl bg-white p-6 shadow-sm">
                <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
                    <UserPlus size={20} />
                    Nouveau bénéficiaire
                </h2>

                <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
                    <input
                        className="rounded-lg border p-3"
                        placeholder="Prénom"
                        value={form.firstName}
                        onChange={(e) =>
                            setForm({ ...form, firstName: e.target.value })
                        }
                        required
                    />

                    <input
                        className="rounded-lg border p-3"
                        placeholder="Nom"
                        value={form.lastName}
                        onChange={(e) =>
                            setForm({ ...form, lastName: e.target.value })
                        }
                        required
                    />

                    <input
                        className="rounded-lg border p-3 md:col-span-2"
                        placeholder="RIB"
                        value={form.rib}
                        onChange={(e) =>
                            setForm({ ...form, rib: e.target.value })
                        }
                        required
                    />

                    <select
                        className="rounded-lg border p-3"
                        value={form.personType}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                personType: e.target.value as "PHYSICAL" | "LEGAL",
                            })
                        }
                    >
                        <option value="PHYSICAL">Personne physique</option>
                        <option value="LEGAL">Personne morale</option>
                    </select>

                    <button
                        type="submit"
                        className="rounded-lg bg-blue-600 p-3 font-medium text-white hover:bg-blue-700"
                    >
                        Ajouter le bénéficiaire
                    </button>
                </form>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
                <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
                    <Users size={20} />
                    Liste des bénéficiaires ({beneficiaries.length})
                </h2>

                {loading ? (
                    <p>Chargement...</p>
                ) : beneficiaries.length === 0 ? (
                    <p className="text-gray-500">Aucun bénéficiaire trouvé.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="border-b bg-gray-50 text-sm text-gray-500">
                            <tr>
                                <th className="p-3">Nom complet</th>
                                <th className="p-3">RIB</th>
                                <th className="p-3">Type</th>
                                <th className="p-3">Action</th>
                            </tr>
                            </thead>

                            <tbody>
                            {beneficiaries.map((b) => (
                                <tr key={b.id} className="border-b">
                                    <td className="p-3 font-medium">
                                        {b.firstName} {b.lastName}
                                    </td>
                                    <td className="p-3">{b.rib}</td>
                                    <td className="p-3">
                                        {b.personType === "PHYSICAL"
                                            ? "Personne physique"
                                            : "Personne morale"}
                                    </td>
                                    <td className="p-3">
                                        <button
                                            onClick={() => handleDelete(b.id)}
                                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                                            title="Supprimer"
                                        >
                                            <Trash2 size={18} />
                                        </button>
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
