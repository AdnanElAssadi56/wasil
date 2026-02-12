"use client";

import { Home, Search, ShoppingBag, Heart, User, MapPin, Truck, LogOut, LayoutGrid, Store } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

interface SidebarProps {
    currentTab: string;
    onTabChange: (tab: any) => void;
    cartCount?: number;
}

export default function Sidebar({ currentTab, onTabChange, cartCount = 0 }: SidebarProps) {
    const links = [
        { id: "home", label: "Home", icon: Home },
        { id: "browse", label: "Browse", icon: Search },
        { id: "grocery", label: "Stores", icon: LayoutGrid },
        { id: "baskets", label: "Baskets", icon: ShoppingBag },
        { id: "account", label: "Account", icon: User },
    ];

    return (
        <div className="hidden md:flex flex-col w-64 bg-white border-r border-gray-100 h-[calc(100vh-4rem)] fixed left-0 top-16 z-50 p-6">
            {/* Logo Area */}
            <Link href="/" className="flex items-center gap-2 mb-10 px-2 cursor-pointer hover:opacity-80 transition-all">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">W</span>
                </div>
                <span className="text-2xl font-bold text-gray-900 tracking-tight">Wasil</span>
            </Link>

            {/* Navigation Links */}
            <div className="flex-1 flex flex-col gap-2">
                {links.map((link) => {
                    const isActive = currentTab === link.id;
                    return (
                        <button
                            key={link.id}
                            onClick={() => onTabChange(link.id)}
                            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative ${isActive ? "bg-green-50 text-green-700 font-bold" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                                }`}
                        >
                            <link.icon size={22} className={isActive ? "text-green-600" : "text-gray-400 group-hover:text-gray-600"} />
                            <span className="text-base">{link.label}</span>
                            {link.id === 'baskets' && cartCount > 0 && (
                                <span className="absolute right-4 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                    {cartCount}
                                </span>
                            )}
                            {isActive && (
                                <motion.div
                                    layoutId="active-pill"
                                    className="ml-auto w-1.5 h-1.5 rounded-full bg-green-600"
                                />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Mode Switcher */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col gap-2">

                <Link
                    href="/"
                    className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-50 hover:text-red-600 transition-all group"
                >
                    <LogOut size={22} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm">Log Out</span>
                </Link>
            </div>

            {/* User Profile Mini-Card */}
            <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-3 px-2">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-black">
                        AA
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate uppercase tracking-tighter">Adnan Al-Hassan</p>
                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Customer</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
