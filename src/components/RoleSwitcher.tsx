"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Truck, Store, BarChart3, Repeat } from "lucide-react";

export default function RoleSwitcher() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="flex flex-col gap-2"
                    >
                        {[
                            { href: "/customer", icon: Users, label: "Customer", color: "bg-green-500" },
                            { href: "/driver", icon: Truck, label: "Driver", color: "bg-orange-500" },
                            { href: "/restaurant", icon: Store, label: "Restaurant", color: "bg-blue-500" },
                            { href: "/admin", icon: BarChart3, label: "Admin", color: "bg-purple-500" },
                        ].map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 bg-white p-2 pl-4 pr-2 rounded-full shadow-lg border border-gray-100 hover:bg-gray-50 transition-colors group"
                            >
                                <span className="text-sm font-bold text-gray-700">{item.label}</span>
                                <div className={`w-8 h-8 rounded-full ${item.color} flex items-center justify-center text-white shadow-sm`}>
                                    <item.icon size={16} />
                                </div>
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`h-14 rounded-full shadow-xl flex items-center justify-center text-white transition-all ${isOpen ? "bg-gray-800 rotate-0" : "bg-black"
                    } ${isOpen ? "w-14" : "w-14 md:w-auto md:px-6"}`}
            >
                <div className={`flex items-center gap-2 ${isOpen ? "rotate-180" : ""}`}>
                    <Repeat size={24} />
                    {!isOpen && <span className="hidden md:inline font-bold text-sm">Switch App Mode</span>}
                </div>
            </motion.button>
        </div>
    );
}
