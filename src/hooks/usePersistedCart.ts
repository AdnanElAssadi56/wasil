import { useState, useEffect } from 'react';
import { MenuItem } from "@/data/restaurants";
import { GroceryProduct } from "@/data/groceries";

// Define unified item type
export type UnifiedCartItem = (MenuItem | GroceryProduct) & {
    quantity: number;
    storeId: string;
};

export interface OrderHistoryItem {
    id: string;
    date: string;
    storeName: string;
    total: number;
    items: string[]; // specific item names
    status: 'Delivered' | 'Cancelled';
}

export function usePersistedCart() {
    const [cart, setCart] = useState<UnifiedCartItem[]>([]);
    const [orders, setOrders] = useState<OrderHistoryItem[]>([]);
    const [favorites, setFavorites] = useState<string[]>([]); // Store IDs
    const [coupon, setCoupon] = useState<string | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from LocalStorage
    useEffect(() => {
        const savedCart = localStorage.getItem('wasil_customer_cart');
        const savedOrders = localStorage.getItem('wasil_customer_orders');
        const savedFavorites = localStorage.getItem('wasil_customer_favorites');
        const savedCoupon = localStorage.getItem('wasil_customer_coupon');

        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedOrders) setOrders(JSON.parse(savedOrders));
        if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
        if (savedCoupon) setCoupon(savedCoupon);

        setIsLoaded(true);
    }, []);

    // Save to LocalStorage
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('wasil_customer_cart', JSON.stringify(cart));
        }
    }, [cart, isLoaded]);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('wasil_customer_orders', JSON.stringify(orders));
        }
    }, [orders, isLoaded]);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('wasil_customer_favorites', JSON.stringify(favorites));
        }
    }, [favorites, isLoaded]);

    useEffect(() => {
        if (isLoaded) {
            if (coupon) localStorage.setItem('wasil_customer_coupon', coupon);
            else localStorage.removeItem('wasil_customer_coupon');
        }
    }, [coupon, isLoaded]);

    // Cart Actions
    const addToCart = (item: MenuItem | GroceryProduct, storeId: string) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1, storeId }];
        });
    };

    const removeFromCart = (itemId: string) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === itemId);
            if (existing && existing.quantity > 1) {
                return prev.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
            }
            return prev.filter(i => i.id !== itemId);
        });
    };

    const updateQuantity = (itemId: string, delta: number) => {
        setCart(prev => prev.map(item => {
            if (item.id === itemId) {
                return { ...item, quantity: Math.max(1, item.quantity + delta) };
            }
            return item;
        }));
    };

    const clearCart = () => {
        setCart([]);
        setCoupon(null);
    };

    // Coupon Actions
    const applyCoupon = (code: string) => setCoupon(code);
    const removeCoupon = () => setCoupon(null);

    // Order Actions
    const addOrder = (order: OrderHistoryItem) => {
        setOrders(prev => [order, ...prev]);
    };

    const updateOrderStatus = (orderId: string, status: OrderHistoryItem['status']) => {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    };



    // Favorite Actions
    const toggleFavorite = (storeId: string) => {
        setFavorites(prev => {
            if (prev.includes(storeId)) return prev.filter(id => id !== storeId);
            return [...prev, storeId];
        });
    };

    return {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        orders,
        addOrder,
        updateOrderStatus,
        favorites,
        toggleFavorite,
        isLoaded,
        coupon,
        applyCoupon,
        removeCoupon
    };
}
