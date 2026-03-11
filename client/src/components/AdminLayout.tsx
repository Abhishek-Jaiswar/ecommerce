import { type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/use-auth";
import { LayoutDashboard, Package, FolderTree, LogOut, ExternalLink } from "lucide-react";

interface AdminLayoutProps {
    children: ReactNode;
    title: string;
}

const AdminLayout = ({ children, title }: AdminLayoutProps) => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const navigation = [
        { name: "Overview", href: "/admin", icon: LayoutDashboard },
        { name: "Products", href: "/admin/products", icon: Package },
        { name: "Categories", href: "/admin/categories", icon: FolderTree },
    ];

    const handleLogout = async () => {
        await logout();
    };

    return (
        <div className="flex min-h-screen bg-neutral-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-neutral-200 hidden md:flex flex-col sticky top-0 h-screen">
                <div className="p-4 border-b border-neutral-100">
                    <h2 className="text-xl font-bold text-neutral-900 tracking-tight text-center">Ecomm.</h2>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-lg transition-all ${isActive
                                    ? "bg-neutral-900 text-white shadow-lg shadow-neutral-200"
                                    : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
                                    }`}
                            >
                                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-neutral-400"}`} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-neutral-100">
                    <div className="flex items-center gap-3 px-4 py-3 mb-4">
                        <div className="h-8 w-8 rounded-full bg-neutral-100 flex items-center justify-center font-bold text-neutral-700 uppercase">
                            {user?.name?.[0] || "A"}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-neutral-900 truncate">{user?.name}</p>
                            <p className="text-xs text-neutral-400 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0 flex flex-col">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-neutral-200 px-8 flex items-center justify-between sticky top-0 z-10">
                    <div>
                        <h1 className="text-lg font-bold text-neutral-900">{title}</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate("/products")}
                            className="text-xs font-bold text-neutral-500 hover:text-neutral-900 transition-colors border border-neutral-200 px-4 py-2 rounded-lg flex items-center gap-2"
                        >
                            <ExternalLink className="w-3.5 h-3.5" />
                            View Store
                        </button>
                    </div>
                </header>

                {/* Content area */}
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};


export default AdminLayout;
