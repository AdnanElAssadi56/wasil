"use client";

import RestaurantSidebar from "@/components/restaurant/RestaurantSidebar";
import { KDSCard } from "@/components/restaurant/KDSCard";
import { restaurants } from "@/data/restaurants";
import { activeOrders, Order } from "@/data/orders";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ChefHat,
    CheckCircle2,
    AlertCircle,
    ToggleRight,
    BarChart3,
    Utensils,
    Bell,
    Calendar,
    PlusCircle,
    Menu
} from "lucide-react";

type View = "orders" | "history" | "menu" | "analytics" | "settings";

// Generate some mock historical and active data for demonstration
const generateMockOrders = (): Order[] => {
    const statuses: Order["status"][] = ["PENDING", "PREPARING", "READY", "PICKED_UP", "DELIVERED", "COMPLETED"];
    const mockOrders: Order[] = [];

    // Add some active orders to make KDS busy
    for (let i = 0; i < 8; i++) {
        mockOrders.push({
            id: `ord-mock-${i}`,
            customerId: `cust-${i}`,
            customerName: ["Ahmed Ali", "Sarah Smith", "Mohamed F.", "Fatima R.", "John Doe", "Libya Tech"][i % 6],
            restaurantId: "r1",
            driverId: i % 2 === 0 ? "d1" : undefined,
            items: [
                { name: "Chicken Shawarma", unitPrice: 15, quantity: (i % 3) + 1 },
                { name: "Pepsi", unitPrice: 3, quantity: (i % 2) + 1 }
            ],
            total: 20 + i * 5,
            status: statuses[i % 3], // PENDING, PREPARING, READY
            createdAt: new Date(Date.now() - 1000 * 60 * (i * 5 + 2)).toISOString(), // 2-40 mins ago
            deliveryAddress: "Hay Al-Andalus",
            deliveryLat: 32.88,
            deliveryLng: 13.19,
            estimatedDeliveryMin: 20
        } as any); // Type assertion to avoid strict checks on optional fields if any missing
    }

    // Add history orders
    for (let i = 0; i < 15; i++) {
        mockOrders.push({
            id: `ord-hist-${i}`,
            customerId: `cust-h-${i}`,
            customerName: ["Omar K.", "Huda B.", "Ali M.", "Nour E."][i % 4],
            restaurantId: "r1",
            driverId: "d1",
            items: [{ name: "Mixed Grill", unitPrice: 45, quantity: 1 }],
            total: 45,
            status: "COMPLETED",
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * (24 + i)).toISOString(), // 1+ days ago
            deliveryAddress: "Tripoli",
            deliveryLat: 32.88,
            deliveryLng: 13.19,
            estimatedDeliveryMin: 30
        } as any);
    }

    return mockOrders;
};

export default function RestaurantPage() {
    const restaurant = restaurants[0]; // Dar Al-Shawarma
    const [view, setView] = useState<View>("orders");
    const [isOpen, setIsOpen] = useState(restaurant.isOpen);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Merge real active orders with generated mock data
    const [orders, setOrders] = useState<Order[]>([
        ...activeOrders.filter((o) => o.restaurantId === "r1" || o.restaurantId === "r4"),
        ...generateMockOrders()
    ]);

    // Mock Menu Items for the "Menu" view
    const [menuItems, setMenuItems] = useState(restaurant.menu.map(m => ({ ...m, isAvailable: true })));

    function updateOrderStatus(orderId: string, newStatus: Order["status"]) {
        setOrders((prev) =>
            prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
        );
    }

    // KDS Segments
    const newOrders = orders.filter((o) => o.status === "PENDING" || o.status === "ACCEPTED");
    const cookingOrders = orders.filter((o) => o.status === "PREPARING");
    const readyOrders = orders.filter((o) => o.status === "READY");
    const historyOrders = orders.filter((o) => o.status === "PICKED_UP" || o.status === "DELIVERED" || o.status === "COMPLETED" || o.status === "CANCELLED").sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return (
        <div className="bg-slate-50 min-h-screen flex font-sans text-slate-900 pt-16">
            {/* Dedicated Merchant Sidebar */}
            <RestaurantSidebar
                currentTab={view}
                onTabChange={(t) => setView(t as View)}
                isMobileOpen={isMobileMenuOpen}
                onMobileClose={() => setIsMobileMenuOpen(false)}
            />

            {/* Main Content */}
            <div className="flex-1 md:ml-64 min-h-[calc(100vh-64px)] flex flex-col transition-all duration-300">
                {/* Header */}
                <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-4 flex items-center justify-between sticky top-16 z-30 shadow-sm">
                    <div className="flex items-center gap-4">
                        {/* Mobile Menu Trigger */}
                        <button
                            className="md:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu size={24} />
                        </button>

                        <div className={`flex items-center gap-3 px-3 py-1.5 md:px-4 md:py-2 rounded-xl border transition-colors ${isOpen ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                            }`}>
                            <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
                                <ToggleRight size={28} className={`transition-colors ${isOpen ? "text-green-600" : "text-slate-300 rotate-180"}`} />
                            </button>
                            {/* Hidden on mobile, shown on SM+ */}
                            <div>
                                <p className={`font-bold text-sm ${isOpen ? "text-green-700" : "text-red-700"}`}>
                                    {isOpen ? "ONLINE" : "OFFLINE"}
                                </p>
                                <p className="hidden sm:block text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                                    {isOpen ? "Receiving Orders" : "Not Accepting"}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 text-slate-400 text-sm font-medium">
                        <span className="hidden sm:inline">{restaurant.name} Dashboard</span>
                        <span className="sm:hidden font-bold text-slate-900">Kitchen</span>
                    </div>
                </header>

                <main className="p-4 md:p-6 flex-1 overflow-x-hidden overflow-y-auto">
                    <AnimatePresence mode="wait">
                        {/* === LIVE KDS VIEW === */}
                        {view === "orders" && (
                            <motion.div
                                key="orders"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="h-full flex flex-col"
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full min-h-[600px]">
                                    {/* COL 1: NEW ORDERS */}
                                    <KDSColumn
                                        title="New Orders"
                                        count={newOrders.length}
                                        color="orange"
                                        icon={<AlertCircle size={18} />}
                                    >
                                        {newOrders.map(order => (
                                            <KDSCard
                                                key={order.id}
                                                order={order}
                                                variant="new"
                                                actionLabel="Accept & Cook"
                                                onAction={() => updateOrderStatus(order.id, "PREPARING")}
                                            />
                                        ))}
                                        {newOrders.length === 0 && <EmptyKDSState text="Waiting for new orders..." />}
                                    </KDSColumn>

                                    {/* COL 2: COOKING */}
                                    <KDSColumn
                                        title="In Kitchen"
                                        count={cookingOrders.length}
                                        color="blue"
                                        icon={<ChefHat size={18} />}
                                    >
                                        {cookingOrders.map(order => (
                                            <KDSCard
                                                key={order.id}
                                                order={order}
                                                variant="preparing"
                                                actionLabel="Mark Ready"
                                                onAction={() => updateOrderStatus(order.id, "READY")}
                                            />
                                        ))}
                                        {cookingOrders.length === 0 && <EmptyKDSState text="Kitchen is clear" />}
                                    </KDSColumn>

                                    {/* COL 3: READY */}
                                    <KDSColumn
                                        title="Ready for Pickup"
                                        count={readyOrders.length}
                                        color="green"
                                        icon={<CheckCircle2 size={18} />}
                                    >
                                        {readyOrders.map(order => (
                                            <KDSCard
                                                key={order.id}
                                                order={order}
                                                variant="ready"
                                                actionLabel="Complete"
                                                onAction={() => updateOrderStatus(order.id, "PICKED_UP")}
                                            />
                                        ))}
                                        {readyOrders.length === 0 && <EmptyKDSState text="No orders waiting" />}
                                    </KDSColumn>
                                </div>
                            </motion.div>
                        )}

                        {/* === HISTORY VIEW === */}
                        {view === "history" && (
                            <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                    <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
                                        <h2 className="text-lg font-bold text-slate-900">Order History</h2>
                                    </div>
                                    {/* Desktop Table */}
                                    <div className="hidden md:block overflow-x-auto">
                                        <table className="w-full text-left text-sm text-slate-600">
                                            <thead className="bg-slate-50 text-slate-900 font-bold uppercase text-xs">
                                                <tr>
                                                    <th className="px-6 py-3 whitespace-nowrap">Order ID</th>
                                                    <th className="px-6 py-3 whitespace-nowrap">Customer</th>
                                                    <th className="px-6 py-3 whitespace-nowrap">Date</th>
                                                    <th className="px-6 py-3 min-w-[200px]">Items</th>
                                                    <th className="px-6 py-3 whitespace-nowrap">Total</th>
                                                    <th className="px-6 py-3 whitespace-nowrap">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100">
                                                {historyOrders.map((order) => (
                                                    <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                                                        <td className="px-6 py-4 font-mono font-medium text-slate-900">#{order.id.slice(-6)}</td>
                                                        <td className="px-6 py-4">{order.customerName}</td>
                                                        <td className="px-6 py-4 flex items-center gap-2">
                                                            <Calendar size={14} className="text-slate-400" />
                                                            {new Date(order.createdAt).toLocaleDateString()}
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <span className="line-clamp-1 max-w-[200px]">{order.items.map(i => `${i.quantity}x ${i.name}`).join(", ")}</span>
                                                        </td>
                                                        <td className="px-6 py-4 font-bold text-slate-900">{order.total} LYD</td>
                                                        <td className="px-6 py-4">
                                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${order.status === "COMPLETED" || order.status === "DELIVERED" ? "bg-green-100 text-green-800" :
                                                                    order.status === "CANCELLED" ? "bg-red-100 text-red-800" :
                                                                        "bg-blue-100 text-blue-800"
                                                                }`}>
                                                                {order.status}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                                {historyOrders.length === 0 && (
                                                    <tr>
                                                        <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                                                            No order history found.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Mobile Cards */}
                                    <div className="md:hidden p-4 space-y-4 bg-slate-50">
                                        {historyOrders.map((order) => (
                                            <div key={order.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3">
                                                <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                                                    <div>
                                                        <div className="font-mono font-bold text-slate-900">#{order.id.slice(-6)}</div>
                                                        <div className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                                                            <Calendar size={12} />
                                                            {new Date(order.createdAt).toLocaleDateString()}
                                                        </div>
                                                    </div>
                                                    <span className={`px-2.5 py-1 rounded-full text-xs font-black uppercase ${order.status === "COMPLETED" || order.status === "DELIVERED" ? "bg-green-100 text-green-700" :
                                                            order.status === "CANCELLED" ? "bg-red-100 text-red-700" :
                                                                "bg-blue-100 text-blue-700"
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </div>

                                                <div className="space-y-1">
                                                    {order.items.map((item, idx) => (
                                                        <div key={idx} className="flex justify-between text-sm">
                                                            <span className="text-slate-600"><span className="font-bold text-slate-900">{item.quantity}x</span> {item.name}</span>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="flex justify-between items-center pt-3 border-t border-slate-100 mt-1">
                                                    <div className="text-xs text-slate-400 font-medium">Customer: <span className="text-slate-600">{order.customerName.split(" ")[0]}</span></div>
                                                    <div className="font-bold text-lg text-slate-900">{order.total} LYD</div>
                                                </div>
                                            </div>
                                        ))}

                                        {historyOrders.length === 0 && (
                                            <div className="text-center py-10 text-slate-400 text-sm">
                                                No order history found.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* === MENU VIEW === */}
                        {view === "menu" && (
                            <div className="max-w-5xl mx-auto space-y-6">
                                <div className="flex justify-between items-end mb-4">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900">Menu Management</h2>
                                        <p className="text-slate-500">Control availability and pricing</p>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 cursor-not-allowed">
                                        <PlusCircle size={16} />
                                        <span className="text-xs font-bold">Add Item (Coming Soon)</span>
                                    </div>
                                </div>

                                {["Popular", ...new Set(menuItems.filter(m => m.category !== "Popular").map(m => m.category))].map(cat => (
                                    <div key={cat} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                        <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex justify-between items-center">
                                            <h3 className="font-bold text-slate-800">{cat}</h3>
                                            <span className="text-xs font-bold bg-white border border-slate-200 px-2 py-1 rounded text-slate-500">
                                                {menuItems.filter(m => m.category === cat).length} items
                                            </span>
                                        </div>
                                        <div className="divide-y divide-slate-100">
                                            {menuItems.filter(m => m.category === cat).map(item => (
                                                <div key={item.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors group">
                                                    <div className="w-12 h-12 rounded-lg bg-slate-200 overflow-hidden">
                                                        <img src={item.image} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <h4 className="font-bold text-slate-900">{item.name}</h4>
                                                            <span className="text-xs font-mono text-slate-500">{item.price} LYD</span>
                                                        </div>
                                                        <p className="text-xs text-slate-400 line-clamp-1">{item.description}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => setMenuItems(prev => prev.map(m => m.id === item.id ? { ...m, isAvailable: !m.isAvailable } : m))}
                                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${item.isAvailable
                                                            ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                            : "bg-slate-100 text-slate-400 border-slate-200 hover:bg-slate-200"
                                                            }`}
                                                    >
                                                        {item.isAvailable ? "Available" : "Sold Out"}
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* === PLACEHOLDER VIEWS (Redesigned) === */}
                        {(view === "analytics" || view === "settings") && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center h-[60vh] max-w-lg mx-auto text-center"
                            >
                                <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                                    {view === "analytics" && <BarChart3 size={40} className="text-indigo-500" />}
                                    {view === "settings" && <Utensils size={40} className="text-amber-500" />}
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 capitalize mb-3">
                                    {view === "analytics" ? "Performance Analytics" : "Store Settings"}
                                </h3>
                                <p className="text-slate-500 mb-8 leading-relaxed">
                                    {view === "analytics"
                                        ? "Detailed insights into your sales, peak hours, and popular items are being built. Track your growth effortlessly."
                                        : "Advanced store controls, team management, and printer configurations will be available here soon."}
                                </p>
                                <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 flex items-center gap-2 cursor-not-allowed opacity-80">
                                    <Bell size={16} />
                                    Coming Soon
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
}

function KDSColumn({ title, count, icon, children, color }: { title: string, count: number, icon: React.ReactNode, children: React.ReactNode, color: "orange" | "blue" | "green" }) {
    const bgColors = {
        orange: "bg-orange-50",
        blue: "bg-blue-50",
        green: "bg-green-50"
    };
    const textColors = {
        orange: "text-orange-700",
        blue: "text-blue-700",
        green: "text-green-700"
    };
    const borderColors = {
        orange: "border-orange-200",
        blue: "border-blue-200",
        green: "border-green-200"
    };

    return (
        <div className={`flex flex-col h-full rounded-2xl border ${borderColors[color]} ${bgColors[color]} overflow-hidden`}>
            {/* Header */}
            <div className={`p-4 border-b ${borderColors[color]} flex items-center justify-between bg-white/50 backdrop-blur-sm`}>
                <div className={`flex items-center gap-2 font-bold ${textColors[color]}`}>
                    {icon}
                    <h3 className="uppercase tracking-wider text-sm">{title}</h3>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-black bg-white shadow-sm ${textColors[color]}`}>
                    {count}
                </span>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 p-3 space-y-3 overflow-y-auto custom-scrollbar">
                {children}
            </div>
        </div>
    );
}

function EmptyKDSState({ text }: { text: string }) {
    return (
        <div className="h-48 flex flex-col items-center justify-center text-slate-400 opacity-60">
            <div className="w-12 h-12 rounded-full bg-slate-200/50 flex items-center justify-center mb-3">
                <ChefHat size={24} />
            </div>
            <p className="text-sm font-medium">{text}</p>
        </div>
    );
}
