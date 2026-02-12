"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, AlertCircle, Info } from "lucide-react";

type ToastType = "success" | "error" | "info";

interface Toast {
    id: string;
    title?: string;
    description: string;
    type: ToastType;
}

interface ToastContextType {
    toast: (content: string | { title: string; description: string }, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const toast = useCallback((content: string | { title: string; description: string }, type: ToastType = "info") => {
        const id = Math.random().toString(36).substring(2, 9);
        const toastData = typeof content === "string"
            ? { id, description: content, type }
            : { id, title: content.title, description: content.description, type };

        setToasts((prev) => [...prev, toastData]);
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3000);
    }, []);

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ toast }}>
            {children}
            <div className="fixed top-20 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
                <AnimatePresence>
                    {toasts.map((t) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, x: 20, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 20, scale: 0.95 }}
                            layout
                            className="pointer-events-auto min-w-[300px] max-w-sm bg-gray-900/90 border border-white/10 shadow-xl rounded-xl p-4 flex items-start gap-4 backdrop-blur-md text-white"
                        >
                            <div className={`mt-0.5 p-1.5 rounded-full ${t.type === "success" ? "bg-green-500/20 text-green-400" :
                                t.type === "error" ? "bg-red-500/20 text-red-400" :
                                    "bg-blue-500/20 text-blue-400"
                                }`}>
                                {t.type === "success" && <CheckCircle2 size={16} />}
                                {t.type === "error" && <AlertCircle size={16} />}
                                {t.type === "info" && <Info size={16} />}
                            </div>
                            <div className="flex-1 space-y-1">
                                {t.title && <h4 className="text-sm font-bold text-white leading-none">{t.title}</h4>}
                                <p className="text-gray-300 text-xs leading-snug">{t.description}</p>
                            </div>
                            <button
                                onClick={() => removeToast(t.id)}
                                className="text-gray-500 hover:text-white transition-colors"
                            >
                                <X size={14} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
}
