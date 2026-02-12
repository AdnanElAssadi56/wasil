"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, Truck, Store, BarChart3, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const roles = [
        { href: "/customer", icon: Users, label: "Customer", color: "text-green-600", bg: "bg-green-100" },
        { href: "/driver", icon: Truck, label: "Driver", color: "text-orange-600", bg: "bg-orange-100" },
        { href: "/restaurant", icon: Store, label: "Restaurant", color: "text-blue-600", bg: "bg-blue-100" },
        { href: "/admin", icon: BarChart3, label: "Admin", color: "text-purple-600", bg: "bg-purple-100" },
    ];

    const currentRole = roles.find(r => pathname?.startsWith(r.href));

    return (
        <nav className="fixed top-0 left-0 right-0 z-[60] bg-white/80 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-lg text-white bg-green-600 shadow-sm shadow-green-600/20">
                            و
                        </div>
                        <span className="text-xl font-bold text-gray-900 tracking-tight">
                            Wasil
                            <span className="text-green-600/60 text-sm ml-1 font-normal hidden sm:inline">واصل</span>
                        </span>
                    </Link>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-4">
                        {/* Investor Badge (Desktop only) */}
                        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 border border-gray-200">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-xs font-bold text-gray-600 tracking-wide uppercase">Investor Demo</span>
                        </div>

                        {/* Role Switcher Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="flex items-center gap-2 px-3 py-2 rounded-full bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-200"
                            >
                                {currentRole ? (
                                    <>
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${currentRole.bg} ${currentRole.color}`}>
                                            <currentRole.icon size={14} />
                                        </div>
                                        <span className="hidden sm:inline text-sm font-bold text-gray-700">{currentRole.label}</span>
                                    </>
                                ) : (
                                    <span className="hidden sm:inline text-sm font-bold text-gray-700">Switch Mode</span>
                                )}
                                <ChevronDown size={14} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {isOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 py-1"
                                        >
                                            <div className="px-4 py-2 border-b border-gray-50">
                                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Select App Mode</span>
                                            </div>
                                            {roles.map(role => (
                                                <Link
                                                    key={role.href}
                                                    href={role.href}
                                                    onClick={() => setIsOpen(false)}
                                                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                                                >
                                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${role.bg} ${role.color}`}>
                                                        <role.icon size={16} />
                                                    </div>
                                                    <span className={`text-sm font-medium ${pathname?.startsWith(role.href) ? 'text-gray-900 font-bold' : 'text-gray-600'}`}>
                                                        {role.label}
                                                    </span>
                                                    {pathname?.startsWith(role.href) && (
                                                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                                    )}
                                                </Link>
                                            ))}
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
