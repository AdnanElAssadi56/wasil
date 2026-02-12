export interface GroceryProduct {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    unit: string;
    oldPrice?: number;
}

export interface GroceryStore {
    id: string;
    name: string;
    logo: string;
    rating: number;
    ratingCount: number;
    deliveryTime: string;
    deliveryFee: number;
    tags: string[];
    products: GroceryProduct[];
    type?: "grocery" | "pharmacy" | "bakery" | "retail";
}

export const groceryStores: GroceryStore[] = [
    // === GROCERY ===
    {
        id: "g1",
        name: "Carrefour Market",
        logo: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop",
        rating: 4.8,
        ratingCount: 1240,
        deliveryTime: "30-45 min",
        deliveryFee: 5,
        type: "grocery",
        tags: ["Supermarket", "Fresh Produce", "Bakery"],
        products: [
            { id: "p1", name: "Bananas (1kg)", price: 4.5, unit: "kg", category: "Produce", image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=800&auto=format&fit=crop" },
            { id: "p2", name: "Red Apples (1kg)", price: 6.0, unit: "kg", category: "Produce", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800&auto=format&fit=crop" },
            { id: "p3", name: "Fresh Milk (1L)", price: 3.5, unit: "bottle", category: "Dairy", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=800&auto=format&fit=crop" },
            { id: "p4", name: "Toast Bread", price: 2.5, unit: "loaf", category: "Bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop" },
            { id: "p5", name: "Eggs (30 pcs)", price: 12.0, unit: "tray", category: "Dairy", oldPrice: 15.0, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=800&auto=format&fit=crop" },
            { id: "p6", name: "Orange Juice (1L)", price: 5.0, unit: "bottle", category: "Beverages", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800&auto=format&fit=crop" },
            { id: "p7", name: "Corn Flakes", price: 8.0, unit: "box", category: "Breakfast", image: "https://images.unsplash.com/photo-1521483451569-e33803c0330c?w=800&auto=format&fit=crop" },
            { id: "p7a", name: "Tomato Paste", price: 3.5, unit: "can", category: "Pantry", image: "https://images.unsplash.com/photo-1603052875302-d376b7c0638a?w=800&auto=format&fit=crop" },
            { id: "p7b", name: "Pasta (500g)", price: 4.0, unit: "pack", category: "Pantry", image: "https://images.unsplash.com/photo-1551462147-37885acc36f1?w=800&auto=format&fit=crop" },
            { id: "p7c", name: "Olive Oil (500ml)", price: 15.0, unit: "bottle", category: "Pantry", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcdcc4c?w=800&auto=format&fit=crop" },
            { id: "p7d", name: "White Rice (1kg)", price: 5.0, unit: "bag", category: "Pantry", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&auto=format&fit=crop" },
            { id: "p7e", name: "Sugar (1kg)", price: 3.0, unit: "bag", category: "Pantry", image: "https://images.unsplash.com/photo-1612297685651-78971d602a63?w=800&auto=format&fit=crop" },
            { id: "p7f", name: "Tuna Can", price: 6.0, unit: "can", category: "Pantry", image: "https://images.unsplash.com/photo-1594910620759-383e742c8d2d?w=800&auto=format&fit=crop" },
            { id: "p7g", name: "Cheddar Cheese", price: 8.0, unit: "block", category: "Dairy", image: "https://images.unsplash.com/photo-1618167297747-d58cc79f53e2?w=800&auto=format&fit=crop" }
        ]
    },
    {
        id: "g2",
        name: "Al-Baraka Supermarket",
        logo: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800&auto=format&fit=crop",
        rating: 4.5,
        ratingCount: 850,
        deliveryTime: "20-35 min",
        deliveryFee: 4,
        type: "grocery",
        tags: ["Groceries", "Snacks"],
        products: [
            { id: "p8", name: "Potato Chips", price: 3.0, unit: "bag", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=800&auto=format&fit=crop" },
            { id: "p9", name: "Chocolate Bar", price: 2.0, unit: "bar", category: "Snacks", image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=800&auto=format&fit=crop" },
            { id: "p10", name: "Cola (2L)", price: 4.0, unit: "bottle", category: "Beverages", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&auto=format&fit=crop" },
            { id: "p10a", name: "Biscuits", price: 2.5, unit: "pack", category: "Snacks", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&auto=format&fit=crop" },
            { id: "p10b", name: "Energy Drink", price: 5.0, unit: "can", category: "Beverages", image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=800&auto=format&fit=crop" },
            { id: "p10c", name: "Chewing Gum", price: 1.0, unit: "pack", category: "Snacks", image: "https://images.unsplash.com/photo-1576723223126-5b5840d5f308?w=800&auto=format&fit=crop" },
            { id: "p10d", name: "Gummy Bears", price: 3.0, unit: "bag", category: "Snacks", image: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=800&auto=format&fit=crop" },
            { id: "p10e", name: "Popcorn", price: 2.5, unit: "bag", category: "Snacks", image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=800&auto=format&fit=crop" },
            { id: "p10f", name: "Ice Tea", price: 3.5, unit: "bottle", category: "Beverages", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&auto=format&fit=crop" },
            { id: "p10g", name: "Water (6-pack)", price: 4.0, unit: "pack", category: "Beverages", image: "https://images.unsplash.com/photo-1564419320496-0260eb749da6?w=800&auto=format&fit=crop" }
        ]
    },

    // === PHARMACY ===
    {
        id: "g3",
        name: "Al-Shifa Pharmacy",
        logo: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&auto=format&fit=crop", // Pharmacy aisle
        rating: 4.9,
        ratingCount: 2100,
        deliveryTime: "15-30 min",
        deliveryFee: 3,
        type: "pharmacy",
        tags: ["Pharmacy", "Health", "Medicine"],
        products: [
            { id: "p11", name: "Paracetamol Extra", price: 15.0, unit: "pack", category: "Medicine", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop" },
            { id: "p12", name: "Vitamin C Tablets", price: 25.0, unit: "tube", category: "Supplements", image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&auto=format&fit=crop" },
            { id: "p13", name: "Baby Diapers Size 4", price: 45.0, unit: "pack", category: "Baby", image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&auto=format&fit=crop" },
            { id: "p14", name: "Toothpaste", price: 6.0, unit: "tube", category: "Personal Care", image: "https://images.unsplash.com/photo-1559599189-fe84dea4eb79?w=800&auto=format&fit=crop" },
            { id: "p14b", name: "Face Mask (50pcs)", price: 10.0, unit: "box", category: "Health", image: "https://images.unsplash.com/photo-1584483766114-2cea6fac250d?w=800&auto=format&fit=crop" },
            { id: "p14c", name: "Hand Sanitizer", price: 5.0, unit: "bottle", category: "Health", image: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=800&auto=format&fit=crop" },
            { id: "p14f", name: "Band-Aids", price: 4.0, unit: "box", category: "First Aid", image: "https://images.unsplash.com/photo-1603539564506-69d675661665?w=800&auto=format&fit=crop" },
            { id: "p14g", name: "Antiseptic Spray", price: 8.0, unit: "bottle", category: "First Aid", image: "https://images.unsplash.com/photo-1624638767988-8167572d4d82?w=800&auto=format&fit=crop" },
            { id: "p14h", name: "Digital Thermometer", price: 20.0, unit: "pc", category: "Health", image: "https://images.unsplash.com/photo-1584036561566-b93a50208c3c?w=800&auto=format&fit=crop" },
            { id: "p14i", name: "Cough Syrup", price: 12.0, unit: "bottle", category: "Medicine", image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&auto=format&fit=crop" }
        ]
    },
    {
        id: "g3b",
        name: "Care Plus Chemists",
        logo: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=800&auto=format&fit=crop", // Modern pharmacy
        rating: 4.7,
        ratingCount: 540,
        deliveryTime: "20-40 min",
        deliveryFee: 4,
        type: "pharmacy",
        tags: ["Pharmacy", "Skincare"],
        products: [
            { id: "p14d", name: "Skin Cream", price: 12.0, unit: "jar", category: "Skincare", image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800&auto=format&fit=crop" },
            { id: "p14e", name: "Sunscreen SPF50", price: 35.0, unit: "tube", category: "Skincare", image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=800&auto=format&fit=crop" },
            { id: "p14j", name: "Facial Cleanser", price: 20.0, unit: "bottle", category: "Skincare", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop" },
            { id: "p14k", name: "Lip Balm", price: 5.0, unit: "stick", category: "Skincare", image: "https://images.unsplash.com/photo-1629198728270-e448b1d9d483?w=800&auto=format&fit=crop" },
            { id: "p14l", name: "Cotton Pads", price: 4.0, unit: "pack", category: "Personal Care", image: "https://images.unsplash.com/photo-1616353329119-460f4e743621?w=800&auto=format&fit=crop" },
            { id: "p14m", name: "Moisturizer", price: 25.0, unit: "bottle", category: "Skincare", image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?w=800&auto=format&fit=crop" },
            { id: "p14n", name: "Hair Shampoo", price: 18.0, unit: "bottle", category: "Haircare", image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=800&auto=format&fit=crop" },
            { id: "p14o", name: "Body Wash", price: 15.0, unit: "bottle", category: "Personal Care", image: "https://images.unsplash.com/photo-1631730486784-5456119f69ae?w=800&auto=format&fit=crop" },
            { id: "p14p", name: "Deodorant", price: 10.0, unit: "stick", category: "Personal Care", image: "https://images.unsplash.com/photo-1628102491629-778571d893a3?w=800&auto=format&fit=crop" },
            { id: "p14q", name: "Toothbrush Set", price: 8.0, unit: "pack", category: "Personal Care", image: "https://images.unsplash.com/photo-1623945952402-23f733604311?w=800&auto=format&fit=crop" }
        ]
    },

    // === BAKERY ===
    {
        id: "g10",
        name: "Golden Crust Bakery",
        logo: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop", // Bread shelves
        rating: 4.9,
        ratingCount: 3200,
        deliveryTime: "20-40 min",
        deliveryFee: 2,
        type: "bakery",
        tags: ["Bread", "Pastry", "Cakes"],
        products: [
            { id: "b1", name: "Sourdough Loaf", price: 8.0, unit: "loaf", category: "Bread", image: "https://images.unsplash.com/photo-1585478684894-a366947f63dd?w=800&auto=format&fit=crop" },
            { id: "b2", name: "Croissant (Butter)", price: 4.5, unit: "pc", category: "Pastry", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&auto=format&fit=crop" },
            { id: "b3", name: "Chocolate Cake", price: 65.0, unit: "whole", category: "Cakes", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop" },
            { id: "b4", name: "Baguette", price: 2.5, unit: "pc", category: "Bread", image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=800&auto=format&fit=crop" },
            { id: "b5", name: "Donuts Box (6pcs)", price: 15.0, unit: "box", category: "Pastry", image: "https://images.unsplash.com/photo-1551024601-bfc2638fe133?w=800&auto=format&fit=crop" },
            { id: "b8", name: "Cupcakes (4pcs)", price: 12.0, unit: "box", category: "Cakes", image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&auto=format&fit=crop" },
            { id: "b9", name: "Pretzel", price: 3.5, unit: "pc", category: "Pastry", image: "https://images.unsplash.com/photo-1573333515743-41bbd9675236?w=800&auto=format&fit=crop" },
            { id: "b9a", name: "Cinnamon Roll", price: 4.0, unit: "pc", category: "Pastry", image: "https://images.unsplash.com/photo-1605333396583-04b3da580436?w=800&auto=format&fit=crop" },
            { id: "b9b", name: "Rye Bread", price: 6.0, unit: "loaf", category: "Bread", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop" },
            { id: "b9c", name: "Eclair", price: 5.0, unit: "pc", category: "Pastry", image: "https://images.unsplash.com/photo-1612203985729-ca8faf02356e?w=800&auto=format&fit=crop" }
        ]
    },
    {
        id: "g11",
        name: "Sweet Delights",
        logo: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&auto=format&fit=crop", // Cakes display
        rating: 4.6,
        ratingCount: 430,
        deliveryTime: "30-50 min",
        deliveryFee: 3,
        type: "bakery",
        tags: ["Desserts", "Custom Cakes"],
        products: [
            { id: "b6", name: "Macarons (6pcs)", price: 25.0, unit: "box", category: "Pastry", image: "https://images.unsplash.com/photo-1569864358637-2d1d544bc1a3?w=800&auto=format&fit=crop" },
            { id: "b7", name: "Cheesecake Slice", price: 12.0, unit: "slice", category: "Cakes", image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800&auto=format&fit=crop" },
            { id: "b10", name: "Fruit Tart", price: 8.0, unit: "pc", category: "Pastry", image: "https://images.unsplash.com/photo-1563729760302-dfb0331243f4?w=800&auto=format&fit=crop" },
            { id: "b11", name: "Brownie", price: 6.0, unit: "pc", category: "Cakes", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476d?w=800&auto=format&fit=crop" },
            { id: "b12", name: "Red Velvet Cupcake", price: 4.5, unit: "pc", category: "Cakes", image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&auto=format&fit=crop" },
            { id: "b13", name: "Tiramisu Box", price: 20.0, unit: "box", category: "Desserts", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop" },
            { id: "b14", name: "Chocolate Cookies", price: 10.0, unit: "pack", category: "Cookies", image: "https://images.unsplash.com/photo-1499636138143-bd649043ea52?w=800&auto=format&fit=crop" },
            { id: "b15", name: "Danish Pastry", price: 5.0, unit: "pc", category: "Pastry", image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=800&auto=format&fit=crop" },
            { id: "b16", name: "Muffin Pack (4pcs)", price: 14.0, unit: "box", category: "Cakes", image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800&auto=format&fit=crop" },
            { id: "b17", name: "Cream Puffs (6pcs)", price: 18.0, unit: "box", category: "Pastry", image: "https://images.unsplash.com/photo-1533623910328-912b794f8664?w=800&auto=format&fit=crop" }
        ]
    },

    // === RETAIL ===
    {
        id: "g5",
        name: "Tech Zone",
        logo: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&auto=format&fit=crop", // Electronics store
        rating: 4.7,
        ratingCount: 150,
        deliveryTime: "45-60 min",
        deliveryFee: 8,
        type: "retail",
        tags: ["Electronics", "Gadgets"],
        products: [
            { id: "p19", name: "Lightning Cable 2m", price: 35.0, unit: "pc", category: "Cables", image: "https://images.unsplash.com/photo-1594818379496-da1e345b0ded?w=800&auto=format&fit=crop" },
            { id: "p20", name: "Wall Adapter 20W", price: 40.0, unit: "pc", category: "Adapters", image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop" },
            { id: "p21", name: "Wireless Earbuds", price: 80.0, unit: "pair", category: "Audio", image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&auto=format&fit=crop" },
            { id: "p22", name: "Power Bank 10k", price: 65.0, unit: "pc", category: "Power", image: "https://images.unsplash.com/photo-1625603736173-77299a9a38f9?w=800&auto=format&fit=crop" },
            { id: "p21a", name: "Phone Case", price: 25.0, unit: "pc", category: "Accessories", image: "https://images.unsplash.com/photo-1603351154351-5cf99bc5f16d?w=800&auto=format&fit=crop" },
            { id: "p21b", name: "Screen Protector", price: 15.0, unit: "pc", category: "Accessories", image: "https://images.unsplash.com/photo-1592837370830-4e323214c770?w=800&auto=format&fit=crop" },
            { id: "p21c", name: "USB-C Cable", price: 30.0, unit: "pc", category: "Cables", image: "https://images.unsplash.com/photo-1562762394-3a78736340f1?w=800&auto=format&fit=crop" },
            { id: "p21d", name: "Wireless Mouse", price: 45.0, unit: "pc", category: "Accessories", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop" },
            { id: "p21e", name: "HDMI Cable", price: 20.0, unit: "pc", category: "Cables", image: "https://images.unsplash.com/photo-1558249051-7c9808381283?w=800&auto=format&fit=crop" },
            { id: "p21f", name: "Bluetooth Speaker", price: 90.0, unit: "pc", category: "Audio", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop" }
        ]
    },
    {
        id: "g6",
        name: "Gift Box",
        logo: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800&auto=format&fit=crop",
        rating: 4.5,
        ratingCount: 89,
        deliveryTime: "40-60 min",
        deliveryFee: 6,
        type: "retail",
        tags: ["Gifts", "Toys"],
        products: [
            { id: "p23", name: "Teddy Bear", price: 30.0, unit: "pc", category: "Toys", image: "https://images.unsplash.com/photo-1556012018-50c5c0da73bf?w=800&auto=format&fit=crop" },
            { id: "p24", name: "Scented Candle", price: 20.0, unit: "pc", category: "Home", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&auto=format&fit=crop" },
            { id: "p25", name: "Photo Frame", price: 15.0, unit: "pc", category: "Home", image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&auto=format&fit=crop" },
            { id: "p26", name: "Board Game", price: 45.0, unit: "pc", category: "Toys", image: "https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=800&auto=format&fit=crop" },
            { id: "p27", name: "Flower Bouquet", price: 50.0, unit: "bunch", category: "Gifts", image: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=800&auto=format&fit=crop" },
            { id: "p28", name: "Greeting Card", price: 5.0, unit: "pc", category: "Gifts", image: "https://images.unsplash.com/photo-1607344645866-009c320b63ca?w=800&auto=format&fit=crop" },
            { id: "p29", name: "Mug", price: 12.0, unit: "pc", category: "Home", image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop" },
            { id: "p30", name: "Chocolates Box", price: 25.0, unit: "box", category: "Gifts", image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800&auto=format&fit=crop" },
            { id: "p31", name: "Gift Wrap Set", price: 8.0, unit: "pack", category: "Gifts", image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&auto=format&fit=crop" },
            { id: "p32", name: "Silver Bracelet", price: 35.0, unit: "pc", category: "Jewelry", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&auto=format&fit=crop" }
        ]
    },

    // === FRESH PRODUCE ===
    {
        id: "g7",
        name: "Fresh Market Tripoli",
        logo: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&auto=format&fit=crop", // Market stall
        rating: 4.6,
        ratingCount: 230,
        deliveryTime: "25-40 min",
        deliveryFee: 4,
        type: "grocery",
        tags: ["Fresh Produce", "Organic", "Local"],
        products: [
            { id: "fm1", name: "Fresh Tomatoes (1kg)", price: 3.5, unit: "kg", category: "Vegetables", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&auto=format&fit=crop" },
            { id: "fm2", name: "Cucumber (1kg)", price: 2.5, unit: "kg", category: "Vegetables", image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=800&auto=format&fit=crop" },
            { id: "fm3", name: "Fresh Lemons (1kg)", price: 4.0, unit: "kg", category: "Fruits", image: "https://images.unsplash.com/photo-1590502593747-42a996133562?w=800&auto=format&fit=crop" },
            { id: "fm4", name: "Bell Peppers (500g)", price: 5.0, unit: "pack", category: "Vegetables", image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=800&auto=format&fit=crop" },
            { id: "fm5", name: "Fresh Mint Bunch", price: 1.5, unit: "bunch", category: "Herbs", image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=800&auto=format&fit=crop" },
            { id: "fm6", name: "Potatoes (2kg)", price: 4.0, unit: "bag", category: "Vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba808?w=800&auto=format&fit=crop" },
            { id: "fm7", name: "Onions (1kg)", price: 2.0, unit: "kg", category: "Vegetables", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&auto=format&fit=crop" },
            { id: "fm8", name: "Watermelon", price: 8.0, unit: "whole", category: "Fruits", image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=800&auto=format&fit=crop" },
            { id: "fm9", name: "Strawberries (250g)", price: 6.0, unit: "box", category: "Fruits", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&auto=format&fit=crop" },
            { id: "fm10", name: "Fresh Parsley", price: 1.0, unit: "bunch", category: "Herbs", image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=800&auto=format&fit=crop" }
        ]
    },

    // === BUTCHER ===
    {
        id: "g4",
        name: "Meat Master",
        logo: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800&auto=format&fit=crop", // Butcher shop
        rating: 4.8,
        ratingCount: 670,
        deliveryTime: "25-40 min",
        deliveryFee: 4,
        type: "grocery",
        tags: ["Butcher", "Halal"],
        products: [
            { id: "p15", name: "Lamb Chops (1kg)", price: 45.0, unit: "kg", category: "Meat", image: "https://images.unsplash.com/photo-1603048297172-c92544798d5e?w=800&auto=format&fit=crop" },
            { id: "p16", name: "Minced Beef (1kg)", price: 35.0, unit: "kg", category: "Meat", image: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=800&auto=format&fit=crop" },
            { id: "p17", name: "Chicken Breast (1kg)", price: 25.0, unit: "kg", category: "Chicken", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&auto=format&fit=crop" },
            { id: "p18", name: "Beef Steak (500g)", price: 40.0, unit: "pack", category: "Meat", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&auto=format&fit=crop" },
            { id: "p18a", name: "Chicken Wings (1kg)", price: 15.0, unit: "kg", category: "Chicken", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=800&auto=format&fit=crop" },
            { id: "p18b", name: "Sausages (1kg)", price: 20.0, unit: "kg", category: "Meat", image: "https://images.unsplash.com/photo-1595486518731-0da6e828469d?w=800&auto=format&fit=crop" },
            { id: "p18c", name: "Whole Chicken", price: 18.0, unit: "pc", category: "Chicken", image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=800&auto=format&fit=crop" },
            { id: "p18d", name: "Camel Meat (1kg)", price: 50.0, unit: "kg", category: "Meat", image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?w=800&auto=format&fit=crop" },
            { id: "p18e", name: "Liver (500g)", price: 15.0, unit: "pack", category: "Meat", image: "https://images.unsplash.com/photo-1627447602324-42b794935471?w=800&auto=format&fit=crop" },
            { id: "p18f", name: "Marinated Shish", price: 30.0, unit: "kg", category: "Ready to Cook", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop" }
        ]
    },
    // === NEW STORES (Extended and ID conflicts resolved) ===
    {
        id: "g8",
        name: "Elaj Pharmacy",
        logo: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&auto=format&fit=crop", // Keeping this one if it looks good, or swapping to shelves
        rating: 4.8,
        ratingCount: 500,
        deliveryTime: "20-30 min",
        deliveryFee: 3,
        type: "pharmacy",
        tags: ["Pharmacy", "Medicine", "Health"],
        products: [
            { id: "p81", name: "Vitamin C Bottle", price: 15, unit: "bottle", category: "Vitamins", image: "https://images.unsplash.com/photo-1550572017-4fcd95616d73?w=800&auto=format&fit=crop" },
            { id: "p82", name: "Aspirin Pack", price: 8.0, unit: "pack", category: "Medicine", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop" },
            { id: "p83", name: "Thermometer", price: 25.0, unit: "pc", category: "Health", image: "https://images.unsplash.com/photo-1584036561566-b93a50208c3c?w=800&auto=format&fit=crop" },
            { id: "p84", name: "Eye Drops", price: 10.0, unit: "bottle", category: "Medicine", image: "https://images.unsplash.com/photo-1624638767988-8167572d4d82?w=800&auto=format&fit=crop" }
        ]
    },
    {
        id: "g9",
        name: "Bread & Butter",
        logo: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&auto=format&fit=crop", // Bakery interior/muffins
        rating: 4.9,
        ratingCount: 850,
        deliveryTime: "25-35 min",
        deliveryFee: 4,
        type: "bakery",
        tags: ["Bakery", "Fresh Bread", "Pastry"],
        products: [
            { id: "p91", name: "Sourdough Loaf", price: 8, unit: "piece", category: "Bread", image: "https://images.unsplash.com/photo-1585478684894-a366947f63dd?w=800&auto=format&fit=crop" },
            { id: "p92", name: "Bagel (Plain)", price: 2.0, unit: "pc", category: "Bread", image: "https://images.unsplash.com/photo-1585478684894-a366947f63dd?w=800&auto=format&fit=crop" },
            { id: "p93", name: "Chocolate Muffin", price: 4.5, unit: "pc", category: "Pastry", image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800&auto=format&fit=crop" },
            { id: "p94", name: "Whole Wheat Bread", price: 6.0, unit: "loaf", category: "Bread", image: "https://images.unsplash.com/photo-1542834369-f10ebf06d3e0?w=800&auto=format&fit=crop" }
        ]
    },
    {
        id: "g14", // Changed from g10 to avoid conflict
        name: "Flower Power",
        logo: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&auto=format&fit=crop", // Flower shop
        rating: 4.7,
        ratingCount: 300,
        deliveryTime: "30-45 min",
        deliveryFee: 5,
        type: "retail",
        tags: ["Flowers", "Gifts"],
        products: [
            { id: "p101", name: "Red Roses Bouquet", price: 85, unit: "bouquet", category: "Flowers", image: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=800&auto=format&fit=crop" },
            { id: "p102", name: "White Orchids", price: 95, unit: "pot", category: "Flowers", image: "https://images.unsplash.com/photo-1566954930372-c518714eb6c4?w=800&auto=format&fit=crop" },
            { id: "p103", name: "Tulips Bunch", price: 60, unit: "bunch", category: "Flowers", image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=800&auto=format&fit=crop" },
            { id: "p104", name: "Sunflower Arrangement", price: 70, unit: "bouquet", category: "Flowers", image: "https://images.unsplash.com/photo-1560527375-7b19a180184c?w=800&auto=format&fit=crop" }
        ]
    },
    {
        id: "g15", // Changed from g11 to avoid conflict
        name: "Tripoli Care",
        logo: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=200&auto=format&fit=crop",
        rating: 4.5,
        ratingCount: 420,
        deliveryTime: "15-25 min",
        deliveryFee: 2,
        type: "pharmacy",
        tags: ["Pharmacy", "Care"],
        products: [
            { id: "p111", name: "Bandages", price: 5, unit: "pack", category: "First Aid", image: "https://images.unsplash.com/photo-1603539564506-69d675661665?w=800&auto=format&fit=crop" },
            { id: "p112", name: "Antiseptic Wipes", price: 6.0, unit: "pack", category: "First Aid", image: "https://images.unsplash.com/photo-1584483766114-2cea6fac250d?w=800&auto=format&fit=crop" },
            { id: "p113", name: "Hand Cream", price: 15.0, unit: "tube", category: "Skincare", image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800&auto=format&fit=crop" }
        ]
    },
    {
        id: "g12",
        name: "Sweet Oven",
        logo: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&auto=format&fit=crop", // Pastry display
        rating: 4.6,
        ratingCount: 300,
        deliveryTime: "30-40 min",
        deliveryFee: 3,
        type: "bakery",
        tags: ["Bakery", "Cakes"],
        products: [
            { id: "p121", name: "Chocolate Cake", price: 45, unit: "whole", category: "Cakes", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop" },
            { id: "p122", name: "Strawberry Tart", price: 8.0, unit: "pc", category: "Pastry", image: "https://images.unsplash.com/photo-1563729760302-dfb0331243f4?w=800&auto=format&fit=crop" },
            { id: "p123", name: "Vanilla Cupcake", price: 5.0, unit: "pc", category: "Cakes", image: "https://images.unsplash.com/photo-1519869325930-281384150729?w=800&auto=format&fit=crop" }
        ]
    },
    {
        id: "g13",
        name: "Mobile Shop",
        logo: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop", // Phone shop
        rating: 4.8,
        ratingCount: 150,
        deliveryTime: "45-60 min",
        deliveryFee: 10,
        type: "retail",
        tags: ["Electronics", "Phones"],
        products: [
            { id: "p131", name: "USB-C Cable", price: 25, unit: "piece", category: "Accessories", image: "https://images.unsplash.com/photo-1562762394-3a78736340f1?w=800&auto=format&fit=crop" },
            { id: "p132", name: "Fast Charger 20W", price: 35.0, unit: "piece", category: "Adapters", image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&auto=format&fit=crop" },
            { id: "p133", name: "Clear Phone Case", price: 20.0, unit: "piece", category: "Accessories", image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&auto=format&fit=crop" }
        ]
    }
];