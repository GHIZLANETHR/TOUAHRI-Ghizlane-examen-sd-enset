
import { Bell, UserCircle } from "lucide-react";

export default function Navbar() {
    return (
        <header className="navbar">
            <div>
                <div className="navbar-title">Espace bancaire</div>
                <p className="page-subtitle">
                    Bienvenue dans votre espace de gestion
                </p>
            </div>

            <div className="navbar-user">
                <Bell size={20} color="#64748b" />
                <div className="navbar-avatar">
                    <UserCircle size={24} />
                </div>
                <div>
                    <strong>Client</strong>
                    <p className="page-subtitle">Espace client</p>
                </div>
            </div>
        </header>
    );
}
