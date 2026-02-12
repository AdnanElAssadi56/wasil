"use client";

import { ChevronLeft, MapPin, CreditCard, Banknote, ArrowRight } from "lucide-react";
import { useState } from "react";
import { UnifiedCartItem } from "./CartView";

interface CheckoutViewProps {
    cart: UnifiedCartItem[];
    subtotal: number;
    deliveryFee: number;
    discount?: number;
    couponCode?: string | null;
    onBack: () => void;
    onPlaceOrder: () => void;
}

export function CheckoutView({ cart, subtotal, deliveryFee, discount = 0, couponCode, onBack, onPlaceOrder }: CheckoutViewProps) {
    const safeCart = cart || [];
    const safeSubtotal = Number(subtotal) || 0;
    const safeDeliveryFee = Number(deliveryFee) || 0;
    const safeDiscount = Number(discount) || 0;
    const total = Math.max(0, safeSubtotal + safeDeliveryFee - safeDiscount);
    const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');

    return (
        <div className="pb-56 bg-gray-50 min-h-screen">
            <div className="bg-white px-4 py-4 sticky top-0 z-40 border-b border-gray-100 flex items-center gap-4">
                <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
                    <ChevronLeft className="text-gray-900" />
                </button>
                <h1 className="text-xl font-bold text-gray-900">Checkout</h1>
            </div>

            <div className="max-w-3xl mx-auto p-4 space-y-6">
                {/* Address Section */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="font-bold text-gray-900 flex items-center gap-2">
                            <MapPin size={20} className="text-green-600" />
                            Delivery Address
                        </h2>
                        <button className="text-sm font-bold text-green-600 p-2 hover:bg-green-50 rounded-lg">Change</button>
                    </div>
                    <div className="pl-7 mb-4">
                        <p className="font-bold text-gray-900">Home</p>
                        <p className="text-sm text-gray-500">123 Tripoli St, Libya</p>
                    </div>
                    <div className="pl-7">
                        <label className="text-sm font-bold text-gray-700 mb-2 block">Delivery Instructions</label>
                        <textarea
                            placeholder="e.g. Call me when you arrive, leave at reception, brown door..."
                            className="w-full bg-white border border-gray-200 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all shadow-sm resize-none"
                            rows={3}
                        />
                    </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Banknote size={20} className="text-green-600" />
                        Payment Method
                    </h2>
                    <div className="space-y-3">
                        <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'cash' ? 'border-green-500 bg-green-50/50' : 'border-gray-100'}`}>
                            <input
                                type="radio"
                                name="payment"
                                className="w-5 h-5 text-green-600 accent-green-600"
                                checked={paymentMethod === 'cash'}
                                onChange={() => setPaymentMethod('cash')}
                            />
                            <div className="flex-1">
                                <span className="font-bold text-gray-900 block">Cash on Delivery</span>
                                <span className="text-xs text-gray-500">Pay when you receive your order</span>
                            </div>
                            <Banknote className="text-gray-400" />
                        </label>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="font-bold text-gray-900 mb-4">Order Summary</h2>
                    <div className="space-y-2 mb-4">
                        {cart.map(item => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span className="text-gray-600">{item.quantity}x {item.name}</span>
                                <span className="font-medium text-gray-900">{(item.price * item.quantity).toFixed(2)} LYD</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-gray-100 pt-4 space-y-2">
                        <div className="flex justify-between text-gray-500 text-sm">
                            <span>Subtotal</span>
                            <span>{subtotal.toFixed(2)} LYD</span>
                        </div>
                        <div className="flex justify-between text-gray-500 text-sm">
                            <span>Delivery Fee</span>
                            <span>{deliveryFee.toFixed(2)} LYD</span>
                        </div>
                        {safeDiscount > 0 && (
                            <div className="flex justify-between text-green-600 text-sm font-medium">
                                <span>Discount ({couponCode})</span>
                                <span>-{safeDiscount.toFixed(2)} LYD</span>
                            </div>
                        )}
                        <div className="flex justify-between text-gray-900 font-bold text-lg pt-2">
                            <span>Total</span>
                            <span>{total.toFixed(2)} LYD</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-50 md:relative md:bg-transparent md:border-0 md:p-0 md:max-w-3xl md:mx-auto">
                <button
                    onClick={onPlaceOrder}
                    className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-600/30 hover:bg-green-700 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                    <span>Place Order</span>
                    <ArrowRight size={20} />
                </button>
            </div>
        </div>
    );
}
