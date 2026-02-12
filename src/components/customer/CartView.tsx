import { useState } from "react";
import { ShoppingBag, Tag, X } from "lucide-react";
import { MenuItem, restaurants } from "@/data/restaurants";
import { GroceryProduct } from "@/data/groceries";
import { CartItem } from "./cart/CartItem";
import { CartSummary } from "./cart/CartSummary";

// Re-defining for reuse or importing from a shared types file
type AnyProduct = MenuItem & { originalPrice?: number } | GroceryProduct;
export type UnifiedCartItem = AnyProduct & {
    quantity: number;
    storeId: string;
};

interface CartViewProps {
    cart: UnifiedCartItem[];
    onRemove: (itemId: string) => void;
    onUpdateQuantity: (itemId: string, delta: number) => void;
    onCheckout: () => void;
    coupon: string | null;
    applyCoupon: (code: string) => void;
    removeCoupon: () => void;
}

export function CartView({ cart, onRemove, onUpdateQuantity, onCheckout, coupon, applyCoupon, removeCoupon }: CartViewProps) {
    const [couponInput, setCouponInput] = useState("");
    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Determine Delivery Fee
    const firstItem = cart[0];
    const store = restaurants.find(r => r.id === firstItem?.storeId);
    const deliveryFee = store?.deliveryFee || 5;

    // Calculate Discount based on active coupon
    let discountAmount = 0;
    let discountLabel = "";

    if (coupon === "SAVE20") {
        discountAmount = cartTotal * 0.20;
        discountLabel = "20% Discount";
    } else if (coupon === "FREEDEL") {
        discountAmount = deliveryFee;
        discountLabel = "Free Delivery";
    } else if (coupon === "WASIL50") {
        discountAmount = Math.min(cartTotal * 0.50, 20); // 50% off max 20
        discountLabel = "50% Off (Max 20)";
    } else if (coupon === "FAMILY20") {
        discountAmount = cartTotal * 0.20;
        discountLabel = "Family Deal";
    }

    const handleApplyCoupon = () => {
        if (!couponInput.trim()) return;
        const code = couponInput.toUpperCase();
        const validCodes = ["SAVE20", "FREEDEL", "WASIL50", "FAMILY20"];

        if (validCodes.includes(code)) {
            applyCoupon(code);
            setCouponInput("");
        } else {
            alert("Invalid coupon code");
        }
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center text-gray-400 pb-20">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag size={48} className="opacity-20 text-gray-900" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Your basket is empty</h2>
                <p className="text-sm">Start adding items to see them here</p>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen pb-96 md:pb-10">
            <div className="bg-white px-4 py-6 shadow-sm border-b border-gray-100 mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Your Basket</h2>
            </div>
            <div className="max-w-3xl mx-auto px-4">
                <div className="space-y-4">
                    {cart.map(item => (
                        <CartItem
                            key={item.id}
                            item={item}
                            quantity={item.quantity}
                            onRemove={onRemove}
                            onUpdateQuantity={onUpdateQuantity}
                        />
                    ))}
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                        <Tag size={18} className="text-gray-900" />
                        <h3 className="font-bold text-gray-900 text-base">Offers & Discounts</h3>
                    </div>

                    <div className="space-y-3">
                        {/* 1. Recommendation Card (only if not applied) */}
                        {store && store.hasOffer && store.offerCode && coupon !== store.offerCode && (
                            <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl flex items-center justify-between group cursor-pointer hover:border-orange-200 transition-all"
                                onClick={() => applyCoupon(store.offerCode!)}>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-orange-500">
                                        <Tag size={18} className="fill-orange-500" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900 text-sm">{store?.offerTitle}</p>
                                        <p className="text-orange-600 text-xs font-medium">Tap to apply</p>
                                    </div>
                                </div>
                                <div className="bg-orange-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm group-hover:scale-105 transition-transform">
                                    Apply
                                </div>
                            </div>
                        )}

                        {/* 2. Active Coupon Card */}
                        {coupon ? (
                            <div className="bg-green-50 border border-green-200 p-4 rounded-xl flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-green-600">
                                        <Tag size={18} className="fill-green-600" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-green-800 text-sm">'{coupon}' Applied</p>
                                        <p className="text-green-600 text-xs font-medium">{discountLabel}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={removeCoupon}
                                    className="text-gray-400 hover:text-red-500 hover:bg-white p-2 rounded-full transition-all"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        ) : (
                            /* 3. Manual Input (only if no coupon active) */
                            <div className="flex gap-2">
                                <div className="relative flex-1">
                                    <input
                                        type="text"
                                        value={couponInput}
                                        onChange={(e) => setCouponInput(e.target.value)}
                                        placeholder="Enter discount code"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 transition-all uppercase placeholder:normal-case"
                                    />
                                    <Tag size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                </div>
                                <button
                                    onClick={handleApplyCoupon}
                                    disabled={!couponInput.trim()}
                                    className="bg-gray-900 text-white px-5 rounded-xl text-sm font-bold hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    Apply
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="mt-6">
                    <CartSummary
                        subtotal={cartTotal}
                        deliveryFee={deliveryFee}
                        discount={discountAmount}
                        couponType={coupon === "FREEDEL" ? "FREEDEL" : "PERCENT"}
                        couponCode={coupon}
                        onCheckout={onCheckout}
                    />
                </div>
            </div>
        </div>
    );
}
