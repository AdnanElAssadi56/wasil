interface CartSummaryProps {
    subtotal: number;
    deliveryFee: number;
    discount?: number;
    couponType?: "FREEDEL" | "PERCENT";
    couponCode?: string | null;
    onCheckout: () => void;
}

export function CartSummary({ subtotal, deliveryFee, discount = 0, couponType, couponCode, onCheckout }: CartSummaryProps) {
    // ... (logic remains)
    const total = Math.max(0, subtotal + deliveryFee - discount);

    return (
        <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-40 md:relative md:bottom-auto md:shadow-none md:border-t-0 md:bg-transparent md:p-0">
            <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-500 text-sm">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-900">{subtotal.toFixed(2)} LYD</span>
                </div>

                {/* Percentage Discount Row */}
                {couponType === "PERCENT" && discount > 0 && (
                    <div className="flex justify-between text-green-600 text-sm font-medium bg-green-50 p-2 rounded-lg -mx-2">
                        <span className="flex items-center gap-2">
                            <span className="bg-green-200 text-green-800 text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">{couponCode}</span>
                            <span>Discount</span>
                        </span>
                        <span>-{discount.toFixed(2)} LYD</span>
                    </div>
                )}

                <div className="flex justify-between text-gray-500 text-sm">
                    <span>Delivery Fee</span>
                    {couponType === "FREEDEL" ? (
                        <div className="flex items-center gap-2">
                            <span className="line-through text-gray-400 text-xs">{deliveryFee.toFixed(2)} LYD</span>
                            <span className="text-green-600 font-bold">Free</span>
                        </div>
                    ) : (
                        <span className="font-medium text-gray-900">{deliveryFee.toFixed(2)} LYD</span>
                    )}
                </div>

                <div className="flex justify-between text-gray-900 font-bold text-lg pt-3 border-t border-gray-100">
                    <span>Total</span>
                    <span>{total.toFixed(2)} LYD</span>
                </div>
            </div>

            <button
                onClick={onCheckout}
                className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-600/30 hover:bg-green-700 active:scale-95 transition-all text-center"
            >
                Proceed to Checkout
            </button>
        </div>
    );
}
