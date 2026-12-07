
import { Bell, Menu, UserCircle } from "lucide-react";

interface NavbarProps {
    onMenuClick?: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="md:hidden text-slate-600"
                >
                    <Menu size={24} />
                </button>

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">
                        Espace bancaire
                    </h2>
                    <p className="text-xs text-slate-500">
                        Gestion des bénéficiaires et virements
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-5">
                <button className="relative text-slate-600">
                    <Bell size={21} />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                </button>

                <div className="flex items-center gap-2">
                    <UserCircle size={30} className="text-blue-600" />
                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-slate-800">
                            Client
                        </p>
                        <p className="text-xs text-slate-500">Espace client</p>
                    </div>
                </div>
            </div>
        </header>
    );
}
