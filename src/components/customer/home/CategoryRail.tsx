"use client";

import { categories } from "@/data/categories";
import { motion } from "framer-motion";

export function CategoryRail({ onSelect }: { onSelect: (id: string) => void }) {
    return (
        <div className="flex gap-4 overflow-x-auto px-4 md:px-8 py-6 no-scrollbar">
            {categories.map((cat, index) => (
                <motion.button
                    key={cat.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => onSelect(cat.id)}
                    className={`
                        group flex flex-col items-center gap-2 md:gap-3 min-w-[5rem] md:min-w-[8rem] cursor-pointer
                    `}
                >
                    <div className={`
                        w-20 h-20 md:w-32 md:h-32 rounded-2xl md:rounded-3xl flex items-center justify-center ${cat.color} 
                        shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300 overflow-hidden relative
                    `}>
                        <img
                            src={cat.image}
                            alt={cat.name}
                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=200&auto=format&fit=crop";
                            }}
                        />
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                    </div>
                    <span className="text-sm font-bold text-gray-700 group-hover:text-green-700 transition-colors">
                        {cat.name}
                    </span>
                </motion.button>
            ))}
        </div>
    );
}
