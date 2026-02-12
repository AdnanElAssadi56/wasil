export type OrderStatus =
    | "PENDING"
    | "ACCEPTED"
    | "PREPARING"
    | "READY"
    | "PICKED_UP"
    | "EN_ROUTE"
    | "DELIVERED"
    | "COMPLETED"
    | "CANCELLED"
    | "EXPIRED";

export interface OrderItem {
    name: string;
    quantity: number;
    unitPrice: number;
}

export interface Order {
    id: string;
    customerName: string;
    customerPhone: string;
    restaurantId: string;
    restaurantName: string;
    driverName?: string;
    driverId?: string;
    status: OrderStatus;
    items: OrderItem[];
    subtotal: number;
    deliveryFee: number;
    total: number;
    deliveryAddress: string;
    deliveryLat: number;
    deliveryLng: number;
    estimatedDeliveryMin: number;
    createdAt: string;
    acceptedAt?: string;
    pickedUpAt?: string;
    deliveredAt?: string;
    otp?: string;
}

export const activeOrders: Order[] = [
    {
        id: "ORD-001",
        customerName: "Ahmed Al-Mahdi",
        customerPhone: "+218-91-XXXXXXX",
        restaurantId: "r1",
        restaurantName: "Burger King",
        driverName: "Khalid Benali",
        driverId: "d1",
        status: "EN_ROUTE",
        items: [
            { name: "Whopper Meal", quantity: 2, unitPrice: 25 },
            { name: "Onion Rings", quantity: 1, unitPrice: 8 },
            { name: "Coca Cola", quantity: 2, unitPrice: 3 },
        ],
        subtotal: 64,
        deliveryFee: 5,
        total: 69,
        deliveryAddress: "Hay Al-Andalus, Tower 4, Apt 12",
        deliveryLat: 32.8745,
        deliveryLng: 13.1762,
        estimatedDeliveryMin: 8,
        createdAt: "2026-02-10T23:12:00Z",
        acceptedAt: "2026-02-10T23:14:00Z",
        pickedUpAt: "2026-02-10T23:30:00Z",
        otp: "482916",
    },
    {
        id: "ORD-002",
        customerName: "Fatima Zarroug",
        customerPhone: "+218-92-XXXXXXX",
        restaurantId: "r2",
        restaurantName: "Pizza Hut",
        driverName: "Omar Trabelsi",
        driverId: "d2",
        status: "PICKED_UP",
        items: [
            { name: "Super Supreme", quantity: 1, unitPrice: 35 },
            { name: "Garlic Bread", quantity: 1, unitPrice: 8 },
        ],
        subtotal: 43,
        deliveryFee: 6,
        total: 49,
        deliveryAddress: "Souk Al-Juma, Street 14",
        deliveryLat: 32.8920,
        deliveryLng: 13.2050,
        estimatedDeliveryMin: 15,
        createdAt: "2026-02-10T23:20:00Z",
        acceptedAt: "2026-02-10T23:22:00Z",
        pickedUpAt: "2026-02-10T23:38:00Z",
        otp: "731054",
    },
    {
        id: "ORD-003",
        customerName: "Youssef Gheriani",
        customerPhone: "+218-94-XXXXXXX",
        restaurantId: "r4",
        restaurantName: "Sushi Kobba",
        status: "PREPARING",
        items: [
            { name: "Salmon Sashimi (5pcs)", quantity: 1, unitPrice: 35 },
            { name: "Dragon Roll", quantity: 1, unitPrice: 40 },
        ],
        subtotal: 75,
        deliveryFee: 7,
        total: 82,
        deliveryAddress: "Abu Salim, Block 7",
        deliveryLat: 32.8450,
        deliveryLng: 13.1580,
        estimatedDeliveryMin: 30,
        createdAt: "2026-02-10T23:25:00Z",
        otp: "295847",
    },
    {
        id: "ORD-004",
        customerName: "Mariam Haftar",
        customerPhone: "+218-91-XXXXXXX",
        restaurantId: "r6",
        restaurantName: "Al-Mat’am Al-Libi",
        driverName: "Khalid Benali",
        driverId: "d1",
        status: "PENDING",
        items: [
            { name: "Couscous with Lamb", quantity: 2, unitPrice: 45 },
            { name: "Libyan Soup", quantity: 2, unitPrice: 12 },
        ],
        subtotal: 114,
        deliveryFee: 5,
        total: 119,
        deliveryAddress: "Tajura, Coastal Road",
        deliveryLat: 32.8620,
        deliveryLng: 13.3510,
        estimatedDeliveryMin: 25,
        createdAt: "2026-02-10T23:35:00Z",
        otp: "618392",
    },
    {
        id: "ORD-005",
        customerName: "Salem Al-Fituri",
        customerPhone: "+218-92-XXXXXXX",
        restaurantId: "r19",
        restaurantName: "Pure Juice Bar",
        driverName: "Ali Musbah",
        driverId: "d3",
        status: "COMPLETED",
        items: [
            { name: "Berry Blast Smoothie", quantity: 2, unitPrice: 15 },
            { name: "Acai Bowl", quantity: 1, unitPrice: 20 },
        ],
        subtotal: 50,
        deliveryFee: 3,
        total: 53,
        deliveryAddress: "Gargaresh, Villa 32",
        deliveryLat: 32.8590,
        deliveryLng: 13.1120,
        estimatedDeliveryMin: 12,
        createdAt: "2026-02-10T22:00:00Z",
        acceptedAt: "2026-02-10T22:02:00Z",
        pickedUpAt: "2026-02-10T22:10:00Z",
        deliveredAt: "2026-02-10T22:20:00Z",
        otp: "504732",
    },
    {
        id: "ORD-006",
        customerName: "Layla Bashir",
        customerPhone: "+218-91-XXXXXXX",
        restaurantId: "r3",
        restaurantName: "KFC",
        driverName: "Bilal Al-Sharif",
        driverId: "d8",
        status: "ACCEPTED",
        items: [
            { name: "Mighty Zinger Box", quantity: 1, unitPrice: 30 },
            { name: "Popcorn Chicken", quantity: 1, unitPrice: 12 },
            { name: "Fries (Large)", quantity: 1, unitPrice: 8 },
        ],
        subtotal: 50,
        deliveryFee: 5,
        total: 55,
        deliveryAddress: "Gargaresh, Street 22",
        deliveryLat: 32.8610,
        deliveryLng: 13.1150,
        estimatedDeliveryMin: 35,
        createdAt: "2026-02-10T23:40:00Z",
        acceptedAt: "2026-02-10T23:42:00Z",
        otp: "847291",
    },
    {
        id: "ORD-007",
        customerName: "Osman Gharyani",
        customerPhone: "+218-94-XXXXXXX",
        restaurantId: "r12",
        restaurantName: "Golden Dragon",
        status: "PREPARING",
        items: [
            { name: "Kung Pao Chicken", quantity: 1, unitPrice: 32 },
            { name: "Fried Rice", quantity: 1, unitPrice: 15 },
            { name: "Spring Rolls (3pcs)", quantity: 2, unitPrice: 12 },
        ],
        subtotal: 71,
        deliveryFee: 6,
        total: 77,
        deliveryAddress: "Tripoli Central Market, Floor 2",
        deliveryLat: 32.8775,
        deliveryLng: 13.1895,
        estimatedDeliveryMin: 40,
        createdAt: "2026-02-10T23:45:00Z",
        otp: "163028",
    },
    {
        id: "ORD-008",
        customerName: "Dina Shalabi",
        customerPhone: "+218-92-XXXXXXX",
        restaurantId: "r18",
        restaurantName: "Donut World",
        driverName: "Nabil Darrat",
        driverId: "d9",
        status: "EN_ROUTE",
        items: [
            { name: "Glazed Dozen", quantity: 1, unitPrice: 25 },
            { name: "Coffee", quantity: 2, unitPrice: 5 },
        ],
        subtotal: 35,
        deliveryFee: 3,
        total: 38,
        deliveryAddress: "Ben Ashour, Building 15",
        deliveryLat: 32.8865,
        deliveryLng: 13.1710,
        estimatedDeliveryMin: 10,
        createdAt: "2026-02-10T23:30:00Z",
        acceptedAt: "2026-02-10T23:32:00Z",
        pickedUpAt: "2026-02-10T23:42:00Z",
        otp: "592417",
    },
];

export const orderHistory: Order[] = [
    ...activeOrders.filter(o => o.status === "COMPLETED"),
    {
        id: "ORD-H01",
        customerName: "Nadia Benkhalifa",
        customerPhone: "+218-92-XXXXXXX",
        restaurantId: "r13",
        restaurantName: "Beirut Bites",
        driverName: "Khalid Benali",
        driverId: "d1",
        status: "COMPLETED",
        items: [
            { name: "Mixed Grill", quantity: 1, unitPrice: 55 },
            { name: "Tabbouleh", quantity: 1, unitPrice: 15 },
        ],
        subtotal: 70,
        deliveryFee: 5,
        total: 75,
        deliveryAddress: "Hay Al-Andalus, Building 8",
        deliveryLat: 32.8740,
        deliveryLng: 13.1750,
        estimatedDeliveryMin: 20,
        createdAt: "2026-02-09T19:30:00Z",
        acceptedAt: "2026-02-09T19:32:00Z",
        pickedUpAt: "2026-02-09T19:45:00Z",
        deliveredAt: "2026-02-09T19:58:00Z",
    },
    {
        id: "ORD-H02",
        customerName: "Tariq Obeidi",
        customerPhone: "+218-94-XXXXXXX",
        restaurantId: "r20",
        restaurantName: "Costa Coffee",
        driverName: "Omar Trabelsi",
        driverId: "d2",
        status: "COMPLETED",
        items: [
            { name: "Flat White", quantity: 2, unitPrice: 9 },
            { name: "Croissant", quantity: 2, unitPrice: 6 },
        ],
        subtotal: 30,
        deliveryFee: 4,
        total: 34,
        deliveryAddress: "Ben Ashour, Street 7",
        deliveryLat: 32.8870,
        deliveryLng: 13.1700,
        estimatedDeliveryMin: 18,
        createdAt: "2026-02-09T20:15:00Z",
        acceptedAt: "2026-02-09T20:17:00Z",
        pickedUpAt: "2026-02-09T20:32:00Z",
        deliveredAt: "2026-02-09T20:45:00Z",
    },
    {
        id: "ORD-H03",
        customerName: "Samira Al-Abidi",
        customerPhone: "+218-91-XXXXXXX",
        restaurantId: "r8",
        restaurantName: "Cinnabon",
        driverName: "Bilal Al-Sharif",
        driverId: "d8",
        status: "COMPLETED",
        items: [
            { name: "Classic Roll", quantity: 3, unitPrice: 12 },
            { name: "Chillatta", quantity: 2, unitPrice: 15 },
        ],
        subtotal: 66,
        deliveryFee: 4,
        total: 70,
        deliveryAddress: "Souk Al-Juma, Block 3",
        deliveryLat: 32.8900,
        deliveryLng: 13.2020,
        estimatedDeliveryMin: 25,
        createdAt: "2026-02-09T18:00:00Z",
        acceptedAt: "2026-02-09T18:02:00Z",
        pickedUpAt: "2026-02-09T18:20:00Z",
        deliveredAt: "2026-02-09T18:35:00Z",
    },
    {
        id: "ORD-H04",
        customerName: "Khaled Masoud",
        customerPhone: "+218-94-XXXXXXX",
        restaurantId: "r11",
        restaurantName: "Subway",
        driverName: "Nabil Darrat",
        driverId: "d9",
        status: "COMPLETED",
        items: [
            { name: "B.M.T. Footlong", quantity: 1, unitPrice: 22 },
            { name: "Chicken Teriyaki", quantity: 1, unitPrice: 20 },
            { name: "Cookie (2pcs)", quantity: 1, unitPrice: 5 },
        ],
        subtotal: 47,
        deliveryFee: 4,
        total: 51,
        deliveryAddress: "Abu Salim, Tower 12",
        deliveryLat: 32.8460,
        deliveryLng: 13.1600,
        estimatedDeliveryMin: 22,
        createdAt: "2026-02-08T12:30:00Z",
        acceptedAt: "2026-02-08T12:33:00Z",
        pickedUpAt: "2026-02-08T12:50:00Z",
        deliveredAt: "2026-02-08T13:05:00Z",
    },
    {
        id: "ORD-H05",
        customerName: "Hana Shalgami",
        customerPhone: "+218-92-XXXXXXX",
        restaurantId: "r15",
        restaurantName: "Thai Spice",
        driverName: "Hassan Zlitni",
        driverId: "d4",
        status: "COMPLETED",
        items: [
            { name: "Pad Thai", quantity: 2, unitPrice: 30 },
            { name: "Green Curry", quantity: 1, unitPrice: 35 },
            { name: "Thai Iced Tea", quantity: 2, unitPrice: 8 },
        ],
        subtotal: 111,
        deliveryFee: 6,
        total: 117,
        deliveryAddress: "Hay Al-Andalus, Villa 9",
        deliveryLat: 32.8735,
        deliveryLng: 13.1740,
        estimatedDeliveryMin: 35,
        createdAt: "2026-02-08T19:00:00Z",
        acceptedAt: "2026-02-08T19:03:00Z",
        pickedUpAt: "2026-02-08T19:30:00Z",
        deliveredAt: "2026-02-08T19:50:00Z",
    },
];
