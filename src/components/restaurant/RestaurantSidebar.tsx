import {
    LayoutDashboard,
    History,
    UtensilsCrossed,
    BarChart3,
    Settings,
    LogOut,
    Store,
    X
} from "lucide-react";

interface RestaurantSidebarProps {
    currentTab: string;
    onTabChange: (tab: string) => void;
    isMobileOpen?: boolean;
    onMobileClose?: () => void;
}

export default function RestaurantSidebar({ currentTab, onTabChange, isMobileOpen = false, onMobileClose = () => { } }: RestaurantSidebarProps) {
    const navItems = [
        { id: "orders", label: "Live Orders", icon: LayoutDashboard },
        { id: "history", label: "Order History", icon: History },
        { id: "menu", label: "Menu Manager", icon: UtensilsCrossed },
        { id: "analytics", label: "Performance", icon: BarChart3 },
        { id: "settings", label: "Store Settings", icon: Settings },
    ];

    const handleTabClick = (id: string) => {
        onTabChange(id);
        if (onMobileClose) onMobileClose();
    };

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white h-[calc(100vh-4rem)] fixed left-0 top-16 z-40 shadow-xl overflow-hidden">
                <SidebarContent currentTab={currentTab} onTabChange={onTabChange} navItems={navItems} />
            </aside>

            {/* Mobile Sidebar Overlay & Drawer */}
            {isMobileOpen && (
                <div className="fixed inset-0 z-50 md:hidden flex">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                        onClick={onMobileClose}
                    />

                    {/* Drawer */}
                    <aside className="relative flex flex-col w-4/5 max-w-xs bg-slate-900 text-white h-full shadow-2xl animate-in slide-in-from-left duration-300">
                        <button
                            onClick={onMobileClose}
                            className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                        >
                            <X size={24} />
                        </button>
                        <SidebarContent currentTab={currentTab} onTabChange={handleTabClick} navItems={navItems} />
                    </aside>
                </div>
            )}
        </>
    );
}

function SidebarContent({ currentTab, onTabChange, navItems }: { currentTab: string, onTabChange: (id: string) => void, navItems: any[] }) {
    return (
        <>
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center text-slate-900 shadow-lg shadow-amber-500/20">
                    <Store size={24} strokeWidth={2.5} />
                </div>
                <div>
                    <h1 className="font-black text-lg tracking-tight">Wasil Partners</h1>
                    <p className="text-xs text-slate-400">Merchant Portal</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = currentTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive
                                ? "bg-amber-500 text-slate-900 font-bold shadow-md shadow-amber-500/10"
                                : "text-slate-400 hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            <item.icon
                                size={20}
                                className={isActive ? "text-slate-900" : "text-slate-500 group-hover:text-white transition-colors"}
                                strokeWidth={isActive ? 2.5 : 2}
                            />
                            <span>{item.label}</span>
                            {item.id === "orders" && (
                                <span className="ml-auto w-2 h-2 rounded-full bg-red-500 animate-pulse box-content border-2 border-slate-900" />
                            )}
                        </button>
                    );
                })}
            </nav>

            {/* User Profile / Logout */}
            <div className="p-4 border-t border-white/10">
                <div className="bg-white/5 rounded-xl p-4 flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold border-2 border-slate-800">
                        DS
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate">Dar Al-Shawarma</p>
                        <p className="text-xs text-slate-400 truncate">Tripoli Central</p>
                    </div>
                </div>
                <button className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 py-2.5 rounded-lg transition-colors text-sm font-medium">
                    <LogOut size={16} />
                    Sign Out
                </button>
            </div>
        </>
    );
}
