export interface Category {
    id: string;
    name: string;
    image: string;
    color: string;
    type?: "restaurant" | "store"; // To know where to route
}

export const categories: Category[] = [
    {
        id: "food",
        name: "Resturants",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop",
        color: "bg-orange-100",
        type: "restaurant"
    },
    {
        id: "grocery",
        name: "Grocery",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop",
        color: "bg-green-100",
        type: "store"
    },
    {
        id: "pharmacy",
        name: "Pharmacy",
        image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&auto=format&fit=crop",
        color: "bg-blue-100",
        type: "store"
    },
    {
        id: "bakery",
        name: "Bakery",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&auto=format&fit=crop",
        color: "bg-yellow-100",
        type: "store"
    },
    {
        id: "retail",
        name: "Retail",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop",
        color: "bg-purple-100",
        type: "store"
    },
    {
        id: "coffee",
        name: "Coffee",
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&auto=format&fit=crop",
        color: "bg-amber-100",
        type: "restaurant"
    },
    {
        id: "asian",
        name: "Asian",
        image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=800&auto=format&fit=crop",
        color: "bg-red-100",
        type: "restaurant"
    },
];

