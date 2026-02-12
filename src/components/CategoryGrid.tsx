"use client";

import { categories } from "@/data/categories";
import { motion } from "framer-motion";

export default function CategoryGrid({ onSelect }: { onSelect: (id: string) => void }) {
    return (
        <div className="grid grid-cols-3 gap-3 px-4 py-4">
            {categories.map((cat, index) => (
                <motion.button
                    key={cat.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => onSelect(cat.id)}
                    className={`relative aspect-[4/3] rounded-2xl overflow-hidden flex flex-col items-center justify-end p-2 ${cat.color} group active:scale-95 transition-transform`}
                >
                    <img
                        src={cat.image}
                        alt={cat.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop";
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                    <span className="relative z-10 text-xs font-bold text-white text-center leading-tight shadow-sm drop-shadow-md">
                        {cat.name}
                    </span>
                </motion.button>
            ))}
        </div>
    );
}
