"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function DeliveryToggle() {
    const [mode, setMode] = useState<"delivery" | "pickup" | "dinein">("delivery");

    return (
        <div className="bg-gray-100 p-1 rounded-full flex gap-1 border border-gray-200 w-fit mx-auto shadow-inner">
            {(["delivery", "pickup", "dinein"] as const).map((m) => (
                <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`relative px-4 py-2 rounded-full text-sm font-bold transition-colors z-10 ${mode === m ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
                        }`}
                >
                    {mode === m && (
                        <motion.div
                            layoutId="toggle"
                            className="absolute inset-0 bg-white rounded-full shadow-sm border border-gray-200/50"
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                    )}
                    <span className="relative z-10 capitalize">{m === "dinein" ? "Dine-in" : m}</span>
                </button>
            ))}
        </div>
    );
}
