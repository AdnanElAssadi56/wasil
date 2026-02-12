import { useState, useEffect } from "react";

export interface Transaction {
    id: number;
    type: 'redemption' | 'deduction';
    amount: number;
    label: string;
    date: string;
}

const STORAGE_KEY_CREDITS = "wasil_driver_credits";
const STORAGE_KEY_HISTORY = "wasil_driver_history";

export function usePersistedCredits(initialCredits: number) {
    // Initialize with default, then hydrating from storage
    const [credits, setCreditsState] = useState(initialCredits);
    const [history, setHistoryState] = useState<Transaction[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const savedCredits = localStorage.getItem(STORAGE_KEY_CREDITS);
        const savedHistory = localStorage.getItem(STORAGE_KEY_HISTORY);

        if (savedCredits) {
            setCreditsState(parseInt(savedCredits, 10));
        }
        if (savedHistory) {
            try {
                setHistoryState(JSON.parse(savedHistory));
            } catch (e) {
                console.error("Failed to parse history", e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage whenever they change
    const setCredits = (newCredits: number | ((prev: number) => number)) => {
        setCreditsState(prev => {
            const next = typeof newCredits === 'function' ? newCredits(prev) : newCredits;
            localStorage.setItem(STORAGE_KEY_CREDITS, next.toString());
            return next;
        });
    };

    const addTransaction = (tx: Omit<Transaction, "id" | "date">) => {
        const newTx: Transaction = {
            ...tx,
            id: Date.now(),
            date: new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true, month: 'short', day: 'numeric' })
        };

        setHistoryState(prev => {
            const next = [newTx, ...prev];
            localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(next));
            return next;
        });
    };

    return { credits, setCredits, history, addTransaction, isLoaded };
}
