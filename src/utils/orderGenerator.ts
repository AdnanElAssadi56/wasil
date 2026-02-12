import { Order } from "@/data/orders";
import { restaurants } from "@/data/restaurants";

// Helper to get random float between min and max
const random = (min: number, max: number) => Math.random() * (max - min) + min;

export function generateRandomOrder(id: string): Order {
    const restaurant = restaurants[Math.floor(Math.random() * restaurants.length)];
    const items = restaurant.menu.slice(0, Math.floor(random(1, 4))).map(item => ({
        ...item,
        quantity: 1,
        unitPrice: item.price,
        selectedOptions: []
    }));

    // Generate valid Tripoli coordinates (inland)
    // Lat: 32.8600 - 32.8900
    // Lng: 13.1600 - 13.2100
    const deliveryLat = random(32.8600, 32.8900);
    const deliveryLng = random(13.1600, 13.2100);

    return {
        id: `ord-${id}`,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        customerName: ["Ali", "Sara", "Mohammed", "Fatima", "Omar"][Math.floor(Math.random() * 5)],
        items: items,
        status: "PENDING",
        deliveryFee: Math.floor(random(3, 10)),
        total: items.reduce((sum, item) => sum + item.price, 0) + 5,
        subtotal: items.reduce((sum, item) => sum + item.price, 0),
        deliveryAddress: "Tripoli, Ly",
        customerPhone: "091-123-4567",
        deliveryLat,
        deliveryLng,
        estimatedDeliveryMin: Math.floor(random(15, 45)),
        createdAt: new Date().toISOString(),
        driverId: undefined
    };
}
