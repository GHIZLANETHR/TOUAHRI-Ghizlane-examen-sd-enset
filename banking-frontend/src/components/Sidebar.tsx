
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    ArrowLeftRight,
    MessageCircle
} from "lucide-react";

export default function Sidebar() {
    const links = [
        { path: "/", label: "Dashboard", icon: LayoutDashboard },
        { path: "/beneficiaries", label: "Bénéficiaires", icon: Users },
        { path: "/transfers", label: "Virements", icon: ArrowLeftRight },
        { path: "/chatbot", label: "Assistant IA", icon: MessageCircle }
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                BANK<span>FLOW</span>
            </div>

            <nav className="sidebar-nav">
                {links.map(({ path, label, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={path === "/"}
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        <Icon size={19} />
                        {label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}
