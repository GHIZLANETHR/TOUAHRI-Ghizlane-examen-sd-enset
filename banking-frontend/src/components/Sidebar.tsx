
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    ArrowLeftRight,
    MessageCircle,
    X
} from "lucide-react";

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export default function Sidebar({
                                    isOpen = true,
                                    onClose
                                }: SidebarProps) {
    const links = [
        { path: "/", label: "Dashboard", icon: LayoutDashboard },
        { path: "/beneficiaries", label: "Bénéficiaires", icon: Users },
        { path: "/transfers", label: "Virements", icon: ArrowLeftRight },
        { path: "/chatbot", label: "Assistant IA", icon: MessageCircle }
    ];

    return (
        <aside
            className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white
      transform ${isOpen ? "translate-x-0" : "-translate-x-full"}
      md:translate-x-0 transition-transform duration-300`}
        >
            <div className="flex items-center justify-between p-6 border-b border-slate-700">
                <h1 className="text-xl font-bold text-blue-400">
                    Bank<span className="text-white">Flow</span>
                </h1>

                <button className="md:hidden" onClick={onClose}>
                    <X size={22} />
                </button>
            </div>

            <nav className="p-4 space-y-2">
                {links.map(({ path, label, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={path === "/"}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-300 hover:bg-slate-800"
                            }`
                        }
                    >
                        <Icon size={20} />
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}
