"use client";


import BottomNav from "@/components/BottomNav";
import Sidebar from "@/components/Sidebar";
import { useToast } from "@/components/ui/toast";
import { Restaurant, MenuItem, restaurants } from "@/data/restaurants";
import { GroceryProduct } from "@/data/groceries";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Sub-components
import { HomeView } from "@/components/customer/HomeView";
import { RestaurantView } from "@/components/customer/RestaurantView";
import { OrderTrackingView } from "@/components/customer/OrderTrackingView";
import { GroceryView } from "@/components/customer/GroceryView";
import { BrowseView } from "@/components/customer/BrowseView";
import { CartView } from "@/components/customer/CartView";
import { CheckoutView } from "@/components/customer/CheckoutView";
import { ProfileView } from "@/components/customer/ProfileView";

type Tab = "home" | "browse" | "grocery" | "baskets" | "account";
type ViewState = Tab | "restaurant" | "store" | "tracking" | "profile" | "checkout";

const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
};

import { usePersistedCart } from "@/hooks/usePersistedCart";
import { CartFloatingButton } from "@/components/customer/CartFloatingButton";

export default function CustomerPage() {
    const { toast } = useToast();
    const [activeTab, setActiveTab] = useState<Tab>("home");
    const [view, setView] = useState<ViewState>("home");
    const [activeFilter, setActiveFilter] = useState<string | null>(null);
    const [activeSearch, setActiveSearch] = useState<string | null>(null);

    // Selection state
    const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

    // Persistence Hook
    const {
        cart,
        addToCart: hookAddToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        coupon,
        applyCoupon,
        removeCoupon,
        addOrder,
        updateOrderStatus,
        orders
    } = usePersistedCart();

    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Sync tab with view if view matches a tab
    const handleTabChange = (tab: Tab) => {
        setActiveTab(tab);
        setView(tab);
        if (tab !== 'browse') {
            setActiveFilter(null);
            setActiveSearch(null); // Clear search when leaving browse
        }
    };

    // Wrappers to match existing signatures if needed, or update consumers
    // The hook signature for addToCart is (item, storeId), which matches.
    // But we need to update the prop name or just pass it directly.

    function addToCart(item: MenuItem | GroceryProduct, storeId: string) {
        hookAddToCart(item, storeId);
        toast(`Added ${item.name} to cart`, "success");
    }

    function placeOrder() {
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

        let finalTotal = total + 5; // Delivery fee
        if (coupon === "SAVE20") finalTotal -= (total * 0.20);
        else if (coupon === "FREEDEL") finalTotal -= 5;
        else if (coupon === "WASIL50") finalTotal -= Math.min(total * 0.50, 20);
        else if (coupon === "FAMILY20") finalTotal -= (total * 0.20);

        const newOrder = {
            id: Math.random().toString(36).substr(2, 9),
            date: new Date().toISOString(),
            // Attempt to find store name from first item, or fallback
            storeName: cart[0]?.storeId ? (restaurants.find(r => r.id === cart[0].storeId)?.name || "Fresh Groceries") : "Wasil Market",
            total: Math.max(0, finalTotal),
            items: cart.map(i => `${i.quantity}x ${i.name}`),
            status: 'Confirmed'
        };

        addOrder(newOrder as any);
        toast("Order placed successfully! 🚀", "success");
        clearCart();
        setView("tracking");
    }

    return (
        <div className="bg-gray-50 min-h-screen text-gray-900 font-sans">
            {/* Desktop Sidebar - Hidden in immersive restaurant view */}
            {view !== "restaurant" && (
                <Sidebar currentTab={activeTab} onTabChange={handleTabChange} cartCount={cartCount} />
            )}

            {/* Main Content Area - Full width in restaurant view, otherwise padded */}
            <main className={`relative transition-all duration-300 ${view !== "restaurant" ? "md:pl-64 pt-16" : ""} ${view !== "tracking" && view === "restaurant" ? "" : ""}`}>
                <AnimatePresence mode="wait">

                    {/* === HOME TAB === */}
                    {view === "home" && (
                        <motion.div key="home" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                            <HomeView
                                onNavigate={(v, params) => {
                                    if (v === 'browse') {
                                        setActiveTab('browse');
                                        setView('browse');
                                        setActiveFilter(params?.filter || null);
                                        setActiveSearch(params?.search || null);
                                    }
                                    if (v === 'grocery') {
                                        setActiveTab('grocery');
                                        setView('grocery');
                                        setActiveFilter(params?.filter || null);
                                    }
                                }}
                                onSelectRestaurant={(r) => {
                                    setSelectedRestaurant(r);
                                    setView("restaurant");
                                }}
                            />
                        </motion.div>
                    )}

                    {/* === BROWSE / RESTAURANT TAB === */}
                    {view === "browse" && (
                        <motion.div key="browse" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                            <BrowseView
                                initialFilter={activeFilter}
                                initialSearch={activeSearch}
                                onBack={() => setView("home")}
                                onSelectRestaurant={(r) => {
                                    setSelectedRestaurant(r);
                                    setView("restaurant");
                                }}
                            />
                        </motion.div>
                    )}

                    {/* === RESTAURANT DETAIL === */}
                    {view === "restaurant" && selectedRestaurant && (
                        <motion.div key="restaurant" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                            <RestaurantView
                                restaurant={selectedRestaurant}
                                onBack={() => setView("home")}
                                onAddToCart={addToCart}
                            />
                        </motion.div>
                    )}

                    {/* === GROCERY TAB === */}
                    {view === "grocery" && (
                        <motion.div key="grocery" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                            <GroceryView
                                onBack={() => setView("home")}
                                onAddToCart={addToCart}
                                initialType={activeFilter || undefined}
                            />
                        </motion.div>
                    )}

                    {/* === BASKETS / CART === */}
                    {view === "baskets" && (
                        <motion.div key="baskets" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                            <CartView
                                cart={cart}
                                onRemove={removeFromCart}
                                onUpdateQuantity={updateQuantity}
                                onCheckout={() => setView("checkout")}
                                coupon={coupon}
                                applyCoupon={applyCoupon}
                                removeCoupon={removeCoupon}
                            />
                        </motion.div>
                    )}

                    {/* === CHECKOUT === */}
                    {view === "checkout" && (
                        <motion.div key="checkout" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                            <CheckoutView
                                cart={cart}
                                subtotal={cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
                                deliveryFee={5}
                                discount={
                                    coupon === "SAVE20" ? (cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 0.20) :
                                        coupon === "FREEDEL" ? 5 :
                                            coupon === "WASIL50" ? Math.min(cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 0.50, 20) :
                                                coupon === "FAMILY20" ? (cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 0.20) :
                                                    0
                                }
                                couponCode={coupon}
                                onBack={() => setView("baskets")}
                                onPlaceOrder={placeOrder}
                            />
                        </motion.div>
                    )}





                    {/* === ORDER TRACKING === */}
                    {view === "tracking" && (
                        <motion.div key="tracking" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                            <OrderTrackingView
                                orders={orders}
                                onUpdateStatus={updateOrderStatus}
                                onBack={() => setView("home")}
                            />
                        </motion.div>
                    )}

                    {/* === PROFILE === */}
                    {(view === "account" || view === "profile") && (
                        <motion.div key="account" variants={pageVariants} initial="initial" animate="animate" exit="exit">
                            <ProfileView
                                onNavigateToOrders={() => setView('tracking')}
                            />
                        </motion.div>
                    )}



                </AnimatePresence>
                {/* Floating Cart Button */}
                {view !== 'checkout' && view !== 'baskets' && view !== 'tracking' && (
                    <CartFloatingButton
                        count={cartCount}
                        total={cartTotal}
                        onClick={() => setView("baskets")}
                    />
                )}
            </main>

            {/* Bottom Navigation (Mobile Only) */}
            <div className="md:hidden">
                {view !== "checkout" && <BottomNav currentTab={activeTab} onTabChange={handleTabChange} cartCount={cartCount} />}
            </div>
        </div>
    );
}
