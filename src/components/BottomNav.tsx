"use client";

import { Home, Search, ShoppingBag, User, MapPin, LayoutGrid } from "lucide-react";

type Tab = "home" | "browse" | "grocery" | "baskets" | "account";

export default function BottomNav({
    currentTab,
    onTabChange,
    cartCount = 0
}: {
    currentTab: Tab;
    onTabChange: (tab: Tab) => void;
    cartCount?: number;
}) {
    const tabs = [
        { id: "home", label: "Home", icon: Home },
        { id: "browse", label: "Browse", icon: Search },
        { id: "grocery", label: "Stores", icon: LayoutGrid },
        { id: "baskets", label: "Baskets", icon: ShoppingBag },
        { id: "account", label: "Account", icon: User },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 pb-6 z-50 flex justify-between items-center shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            {tabs.map((tab) => {
                const isActive = currentTab === tab.id;
                const Icon = tab.icon;
                return (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id as Tab)}
                        className={`relative flex flex-col items-center gap-1 transition-colors ${isActive ? "text-green-600" : "text-gray-400 hover:text-gray-600"}`}
                    >
                        <div className="relative">
                            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            {tab.id === 'baskets' && cartCount > 0 && (
                                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
                                    {cartCount}
                                </span>
                            )}
                        </div>
                        <span className="text-[10px] font-medium">{tab.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
