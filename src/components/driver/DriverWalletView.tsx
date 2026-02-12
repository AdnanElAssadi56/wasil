"use client";

import { motion } from "framer-motion";
import { Ticket, ArrowDownLeft, ArrowUpRight, History, X, Check, AlertCircle, ScanBarcode } from "lucide-react";
import { useState } from "react";
import { drivers } from "@/data/drivers";
import { Transaction } from "@/hooks/usePersistedCredits";

interface DriverWalletViewProps {
    onClose: () => void;
    credits: number;
    onRedeem: (amount: number) => void;
    transactions: Transaction[];
}

export default function DriverWalletView({ onClose, credits, onRedeem, transactions }: DriverWalletViewProps) {
    const driver = drivers[0];
    const [voucherCode, setVoucherCode] = useState("");
    const [isRedeemOpen, setIsRedeemOpen] = useState(false);
    const [redeemStatus, setRedeemStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleRedeem = () => {
        if (!voucherCode) return;

        // Mock Validation
        if (voucherCode.toUpperCase() === "WASIL10") {
            onRedeem(10);
            setRedeemStatus('success');
            setTimeout(() => {
                setIsRedeemOpen(false);
                setRedeemStatus('idle');
                setVoucherCode("");
            }, 1500);
        } else if (voucherCode.toUpperCase() === "WELCOME5") {
            onRedeem(5);
            setRedeemStatus('success');
            setTimeout(() => {
                setIsRedeemOpen(false);
                setRedeemStatus('idle');
                setVoucherCode("");
            }, 1500);
        } else {
            setRedeemStatus('error');
        }
    };

    return (
        <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 z-50 bg-gray-50 flex flex-col"
        >
            {/* Header */}
            <div className="bg-white px-6 py-4 flex items-center justify-between shadow-sm z-10">
                <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                    <Ticket className="text-blue-600" /> Prepaid Credits
                </h2>
                <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200"
                >
                    <X size={18} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide pb-24">
                {/* Balance Card (Blue Theme for Credits) */}
                <div className="relative h-48 rounded-[24px] p-6 text-white shadow-2xl mb-8 overflow-hidden group transition-all hover:scale-[1.02] duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 z-0" />

                    {/* Decorative Blurs */}
                    <div className="absolute top-[-50%] right-[-20%] w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px]" />
                    <div className="absolute bottom-[-20%] left-[-20%] w-56 h-56 bg-purple-500/20 rounded-full blur-[60px]" />

                    {/* Card Content */}
                    <div className="relative z-10 flex flex-col justify-between h-full">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2 opacity-80">
                                <ScanBarcode size={16} />
                                <span className="text-xs font-mono tracking-widest uppercase">Wasil Driver Pass</span>
                            </div>
                            <Ticket className="opacity-50" size={24} />
                        </div>

                        <div>
                            <p className="text-blue-200 text-xs font-medium mb-1 uppercase tracking-wider">Available Credits</p>
                            <h1 className="text-5xl font-black tracking-tight">{credits} <span className="text-lg font-bold text-blue-300">CR</span></h1>
                        </div>

                        <div className="flex justify-between items-end">
                            <div className="flex gap-2">
                                <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${credits > 0 ? 'bg-green-400' : 'bg-red-400'}`} />
                                <span className="text-[10px] uppercase font-bold text-blue-200 tracking-wider">
                                    {credits > 0 ? 'Ready to Deliver' : 'Top Up Required'}
                                </span>
                            </div>
                            <span className="font-mono text-sm opacity-60 tracking-widest">#### ####</span>
                        </div>
                    </div>
                </div>

                {/* Primary Action */}
                <button
                    onClick={() => setIsRedeemOpen(true)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-blue-600/30 transition-all active:scale-95 mb-8"
                >
                    <ScanBarcode size={24} />
                    Redeem Voucher Code
                </button>

                {/* Transactions */}
                <h3 className="font-bold text-gray-900 mb-4 text-lg">Credit History</h3>
                <div className="space-y-4">
                    {transactions.map((tx) => (
                        <div key={tx.id} className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tx.type === 'redemption' ? 'bg-blue-50 text-blue-600' :
                                    'bg-orange-50 text-orange-500'
                                    }`}>
                                    {tx.type === 'redemption' && <ArrowDownLeft size={20} />}
                                    {tx.type === 'deduction' && <ArrowUpRight size={20} />}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">{tx.label}</p>
                                    <p className="text-xs text-gray-400 font-medium">{tx.date}</p>
                                </div>
                            </div>
                            <span className={`font-bold ${tx.type === 'redemption' ? 'text-blue-600' : 'text-gray-900'}`}>
                                {tx.type === 'redemption' ? '+' : '-'}{tx.amount}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Redeem Modal */}
            {isRedeemOpen && (
                <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-white w-full max-w-sm rounded-[2rem] p-6 shadow-2xl"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-black text-gray-900">Redeem Voucher</h3>
                            <button onClick={() => setIsRedeemOpen(false)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
                                <X size={18} />
                            </button>
                        </div>

                        <p className="text-gray-500 text-sm mb-4">Enter the 12-digit code from your supermarket voucher.</p>

                        <div className="mb-6 relative">
                            <input
                                type="text"
                                value={voucherCode}
                                onChange={(e) => {
                                    setVoucherCode(e.target.value);
                                    setRedeemStatus('idle');
                                }}
                                placeholder="e.g. WASIL10"
                                className={`w-full bg-gray-50 border-2 rounded-xl px-4 py-3 font-mono text-lg uppercase focus:outline-none transition-colors ${redeemStatus === 'error' ? 'border-red-500 text-red-600' :
                                    redeemStatus === 'success' ? 'border-green-500 text-green-600' :
                                        'border-gray-200 focus:border-blue-500'
                                    }`}
                            />
                            {redeemStatus === 'success' && <Check className="absolute right-4 top-3.5 text-green-500" size={20} />}
                            {redeemStatus === 'error' && <AlertCircle className="absolute right-4 top-3.5 text-red-500" size={20} />}
                        </div>

                        {redeemStatus === 'error' && (
                            <p className="text-red-500 text-xs font-bold mb-4 -mt-4">Invalid voucher code. Try WASIL10.</p>
                        )}

                        <button
                            onClick={handleRedeem}
                            disabled={!voucherCode || redeemStatus === 'success'}
                            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${redeemStatus === 'success' ? 'bg-green-600 text-white shadow-green-600/20' :
                                'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'
                                }`}
                        >
                            {redeemStatus === 'success' ? 'Redeemed Successfully!' : 'Add Credits'}
                        </button>
                    </motion.div>
                </div>
            )}
        </motion.div>
    );
}
