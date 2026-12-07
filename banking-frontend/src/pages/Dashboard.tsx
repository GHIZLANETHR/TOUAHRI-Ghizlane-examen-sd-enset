import { useEffect, useState } from "react";
import { getBeneficiaries } from "../services/beneficiaryService";
import { getTransfers } from "../services/transferService";

export default function Dashboard() {

    const [beneficiaries, setBeneficiaries] = useState<any[]>([]);
    const [transfers, setTransfers] = useState<any[]>([]);

    useEffect(() => {
        getBeneficiaries().then(setBeneficiaries);
        getTransfers().then(setTransfers);
    }, []);

    return (
        <div className="dashboard">
            <h1>Banking Dashboard</h1>

            <div>
                <h3>Nombre de bénéficiaires</h3>
                <p>{beneficiaries.length}</p>
            </div>

            <div>
                <h3>Nombre de virements</h3>
                <p>{transfers.length}</p>
            </div>

            <div>
                <h3>Virements en attente</h3>
                <p>
                    {transfers.filter(t => t.status === "PENDING").length}
                </p>
            </div>
        </div>
    );
}