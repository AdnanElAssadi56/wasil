import { ChevronRight, Settings, CreditCard, HelpCircle, Heart, ShoppingBag, LogOut, User, Truck } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { motion } from "framer-motion";
import Link from "next/link";

interface ProfileViewProps {
    onNavigateToOrders?: () => void;
}

export function ProfileView({ onNavigateToOrders }: ProfileViewProps) {
    const { toast } = useToast();

    const menuItems = [
        { label: "Orders", icon: ShoppingBag, action: onNavigateToOrders },
        { label: "Favourites", icon: Heart },
        { label: "Wallet", icon: CreditCard },
        { label: "Help", icon: HelpCircle },
        { label: "Settings", icon: Settings },
    ];

    return (
        <div className="bg-white min-h-screen font-sans">
            <div className="max-w-2xl mx-auto px-6 pt-12 pb-32">
                <div className="flex items-center gap-6 mb-12">
                    <div className="relative group">
                        <div className="w-24 h-24 rounded-full bg-green-600 flex items-center justify-center text-3xl font-black text-white shadow-xl group-hover:scale-105 transition-transform duration-300">
                            A
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100">
                            <Settings size={16} className="text-gray-400" />
                        </div>
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-gray-900 tracking-tight leading-none mb-2">Ahmed Al-Mahdi</h2>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-100">Plus Member</span>
                            <p className="text-gray-400 font-bold text-sm">+218 91 123 4567</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="px-2 pb-2">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Account Settings</p>
                    </div>
                    {menuItems.map((item, idx) => (
                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            key={item.label}
                            onClick={() => item.action ? item.action() : toast(`${item.label} feature is coming soon!`, "info")}
                            className="w-full group flex items-center justify-between p-5 bg-white rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-xl hover:shadow-green-500/5 transition-all duration-300"
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-gray-50 rounded-xl group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                                    <item.icon size={22} className="text-gray-500 group-hover:text-green-600 transition-colors" />
                                </div>
                                <span className="font-extrabold text-gray-800 tracking-tight group-hover:text-gray-900">{item.label}</span>
                            </div>
                            <ChevronRight size={20} className="text-gray-300 group-hover:text-green-500 transition-all group-hover:translate-x-1" />
                        </motion.button>
                    ))}
                </div>

                <div className="mt-10 px-2 pb-2">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">App Mode</p>
                </div>
                <div className="space-y-3">
                    <Link
                        href="/driver"
                        className="w-full flex items-center justify-between p-5 bg-orange-50/50 rounded-2xl border border-orange-100 hover:border-orange-200 transition-all group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-2.5 bg-orange-100 rounded-xl">
                                <Truck size={22} className="text-orange-600" />
                            </div>
                            <div>
                                <span className="block font-extrabold text-gray-900 leading-none">Switch to Driver Mode</span>
                                <span className="text-[10px] font-black text-orange-600/70 uppercase tracking-widest mt-1 block">Earn with Wasil</span>
                            </div>
                        </div>
                        <ChevronRight size={20} className="text-orange-300 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="mt-12">
                    <Link
                        href="/"
                        onClick={() => toast("Signed out successfully", "success")}
                        className="w-full flex items-center justify-center gap-3 py-4 text-red-500 font-black bg-red-50/50 rounded-2xl hover:bg-red-50 transition-all border border-transparent hover:border-red-100 group"
                    >
                        <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                        <span>Sign Out</span>
                    </Link>
                    <p className="text-center text-[10px] text-gray-300 mt-8 font-black uppercase tracking-[0.2em]">Wasil v2.4.0 • Tripoli, Libya</p>
                </div>
            </div>
        </div>
    );
}
