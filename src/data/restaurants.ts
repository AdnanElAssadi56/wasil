export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isPopular?: boolean;
  originalPrice?: number;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder?: number;
  menu: MenuItem[];
  isOpen?: boolean;
  lat: number;
  lng: number;
  hasOffer?: boolean;
  offerTitle?: string;
  offerCode?: string;
  priceRange?: "$" | "$$" | "$$$";
  tags?: string[];
  avgPrepTime?: number;
  distance?: number;
}

export const restaurants: Restaurant[] = [
  // === FAST FOOD ===
  {
    id: "r1",
    name: "Burger King",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&auto=format&fit=crop",
    cuisine: "Burgers",
    rating: 4.5,
    deliveryTime: "25-35",
    deliveryFee: 0,
    lat: 32.8672,
    lng: 13.1913,
    hasOffer: true,
    offerTitle: "Use Code: FREEDEL",
    offerCode: "FREEDEL",
    priceRange: "$",
    tags: ["Burgers", "Fast Food"],
    menu: [
      { id: "m1", name: "Whopper Meal", description: "Flame-grilled beef patty, sesame bun, mayo, lettuce, tomato.", price: 25, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&auto=format&fit=crop", category: "Meals", isPopular: true },
      { id: "m2", name: "Chicken Royale", description: "Crispy chicken breast with lettuce and mayo.", price: 22, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&auto=format&fit=crop", category: "Sandwiches" },
      { id: "m3", name: "Onion Rings", description: "Golden crispy onion rings (6 pcs).", price: 8, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m4", name: "Coca Cola", description: "Chilled can 330ml.", price: 3, image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m5", name: "Chicken Nuggets (9pcs)", description: "Golden crispy nuggets with BBQ sauce.", price: 15, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m6", name: "Double Cheeseburger", description: "Two beef patties with melted cheese.", price: 18, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop", category: "Sandwiches" },
      { id: "m7", name: "Hershey's Pie", description: "Creamy chocolate pie slice.", price: 10, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop", category: "Desserts" },
      { id: "m8", name: "Spicy Chicken Sandwich", description: "Spicy breaded chicken breast.", price: 20, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&auto=format&fit=crop", category: "Sandwiches" },
      { id: "m8a", name: "Fish Burger", description: "Crispy fish fillet with tartar sauce.", price: 22, image: "https://images.unsplash.com/photo-1598511726623-d2e9996892f0?w=600&auto=format&fit=crop", category: "Sandwiches" },
      { id: "m8b", name: "Mozzarella Sticks", description: "Golden cheese sticks.", price: 12, image: "https://images.unsplash.com/photo-1548340748-6d2b7d7da280?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m8c", name: "Strawberry Shake", description: "Thick creamy strawberry shake with whipped cream.", price: 15, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m8d", name: "Apple Tart", description: "Warm golden apple tart with cinnamon.", price: 8, image: "https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=600&auto=format&fit=crop", category: "Desserts" },
      { id: "m8e", name: "BBQ Sauce", description: "Extra sauce.", price: 1, image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=600&auto=format&fit=crop", category: "Extras" }
    ]
  },
  {
    id: "r2",
    name: "Pizza Hut",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop",
    cuisine: "Pizza",
    rating: 4.2,
    deliveryTime: "30-45",
    deliveryFee: 6,
    lat: 32.8750,
    hasOffer: true,
    offerTitle: "Use Code: SAVE20",
    offerCode: "SAVE20",
    lng: 13.1800,
    tags: ["Pizza", "Italian", "Fast Food"],
    menu: [
      { id: "m21", name: "Super Supreme", description: "Pepperoni, beef, mushroom, green pepper, onion, olives.", price: 35, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop", category: "Pizza", isPopular: true },
      { id: "m22", name: "Pepperoni Lovers", description: "Loaded with pepperoni and mozzarella.", price: 32, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&auto=format&fit=crop", category: "Pizza" },
      { id: "m23", name: "Garlic Bread", description: "4 pieces of toasted garlic bread.", price: 8, image: "https://images.unsplash.com/photo-1573140247632-f84660f67627?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m24", name: "Pepsi", description: "Chilled bottle 500ml.", price: 3, image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m25", name: "Margherita", description: "Classic tomato sauce and mozzarella.", price: 25, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&auto=format&fit=crop", category: "Pizza" },
      { id: "m26", name: "Chicken BBQ", description: "Grilled chicken, BBQ sauce, onions.", price: 34, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop", category: "Pizza" },
      { id: "m27", name: "Potato Wedges", description: "Seasoned potato wedges.", price: 10, image: "https://images.unsplash.com/photo-1573080496982-b9418af791d7?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m28", name: "Choco Lava Cake", description: "Warm chocolate cake with molten center.", price: 12, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476d?w=600&auto=format&fit=crop", category: "Desserts" },
      { id: "m29", name: "Veggie Lover's", description: "Peppers, onions, mushrooms, olives.", price: 30, image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=600&auto=format&fit=crop", category: "Pizza" },
      { id: "m29a", name: "Hawaiian", description: "Ham and pineapple on mozzarella.", price: 32, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop", category: "Pizza" },
      { id: "m29b", name: "Chicken Wings (6pcs)", description: "Spicy buffalo wings.", price: 18, image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m29c", name: "Cheesy Sticks", description: "With marinara sauce.", price: 12, image: "https://images.unsplash.com/photo-1548340748-6d2b7d7da280?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m29d", name: "Mirinda Orange", description: "Orange soda.", price: 3, image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=600&auto=format&fit=crop", category: "Drinks" }
    ]
  },
  {
    id: "r3",
    name: "KFC",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&auto=format&fit=crop",
    cuisine: "Fried Chicken",
    rating: 4.0,
    deliveryTime: "30-40",
    deliveryFee: 5,
    lat: 32.8650,
    hasOffer: true,
    offerTitle: "Use Code: SAVE20",
    offerCode: "SAVE20",
    priceRange: "$",
    lng: 13.1850,
    tags: ["Fried Chicken", "Fast Food"],
    menu: [
      { id: "m31", name: "Mighty Zinger Box", description: "Zinger burger, chicken piece, fries, drink, coleslaw.", price: 30, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&auto=format&fit=crop", category: "Meals", isPopular: true },
      { id: "m32", name: "Dinner Meal", description: "3 pieces chicken, fries, bun, coleslaw.", price: 28, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&auto=format&fit=crop", category: "Meals" },
      { id: "m33", name: "Twister Sandwich", description: "Chicken strips wrap with lettuce and mayo.", price: 15, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&auto=format&fit=crop", category: "Sandwiches" },
      { id: "m34", name: "Family Bucket 12pcs", description: "12 pieces chicken, family fries, large coleslaw.", price: 85, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&auto=format&fit=crop", category: "Meals" },
      { id: "m35", name: "Popcorn Chicken", description: "Bite-sized chicken pieces.", price: 12, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m36", name: "Fries (Large)", description: "Golden crispy fries.", price: 8, image: "https://images.unsplash.com/photo-1573080496982-b9418af791d7?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m37", name: "Biscuits (3pcs)", description: "Buttery biscuits.", price: 5, image: "https://images.unsplash.com/photo-1525124568695-c4c6cd3a8842?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m38", name: "7Up", description: "Lemon-lime soda 330ml.", price: 3, image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m39", name: "Rizo Bowl", description: "Rice with popcorn chicken and spicy sauce.", price: 15, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop", category: "Rice" },
      { id: "m39a", name: "Coleslaw (Large)", description: "Creamy cabbage salad.", price: 6, image: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m39b", name: "Chicken Strips (4pcs)", description: "Boneless spicy strips.", price: 18, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m39c", name: "Corn on Cob", description: "Buttered corn.", price: 5, image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&auto=format&fit=crop", category: "Sides" }
    ]
  },
  {
    id: "r10",
    name: "Taco Bell",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&auto=format&fit=crop",
    cuisine: "Mexican",
    rating: 4.1,
    deliveryTime: "20-30",
    deliveryFee: 4,
    lat: 32.8720,
    lng: 13.1880,
    hasOffer: true,
    offerTitle: "Free Taco w/ Order",
    priceRange: "$",
    tags: ["Mexican", "Fast Food"],
    menu: [
      { id: "m10a", name: "Crunchy Taco", description: "Seasoned beef, lettuce, cheese in a crunchy shell.", price: 8, image: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=600&auto=format&fit=crop", category: "Tacos", isPopular: true },
      { id: "m10b", name: "Burrito Supreme", description: "Beef, beans, sour cream, onions, lettuce.", price: 15, image: "https://images.unsplash.com/photo-1566740933430-b555932e5d83?w=600&auto=format&fit=crop", category: "Burritos" },
      { id: "m10c", name: "Nachos BellGrande", description: "Chips topped with beef, beans, cheese sauce.", price: 18, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m10d", name: "Chicken Quesadilla", description: "Grilled chicken and melted cheese blend.", price: 16, image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=600&auto=format&fit=crop", category: "Quesadillas" },
      { id: "m10e", name: "Cinnamon Twists", description: "Crispy puffs with cinnamon sugar coating.", price: 5, image: "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=600&auto=format&fit=crop", category: "Desserts" },
      { id: "m10f", name: "Mountain Dew", description: "Citrus soda 330ml.", price: 3, image: "https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m10g", name: "Cheesy Gordita Crunch", description: "Hard shell taco wrapped in soft flatbread.", price: 12, image: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=600&auto=format&fit=crop", category: "Tacos" },
      { id: "m10h", name: "Bean Burrito", description: "Rich beans and cheese.", price: 8, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&auto=format&fit=crop", category: "Burritos" },
      { id: "m10i", name: "Taco Salad", description: "Salad in a crispy tortilla bowl.", price: 18, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop", category: "Salads" },
      { id: "m10j", name: "Churros", description: "Fried dough sticks coated in cinnamon sugar.", price: 6, image: "https://images.unsplash.com/photo-1631212072830-90c3d7917e64?w=600&auto=format&fit=crop", category: "Desserts" },
      { id: "m10k", name: "Mexican Pizza", description: "Layers of seasoned beans and beef with cheese.", price: 14, image: "https://images.unsplash.com/photo-1600628421060-939639517883?w=600&auto=format&fit=crop", category: "Pizza" },
      { id: "m10l", name: "Soft Taco Party Pack", description: "12 soft tacos for sharing.", price: 25, image: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=600&auto=format&fit=crop", category: "Box" }
    ]
  },
  // === ASIAN ===
  {
    id: "r4",
    name: "Sushi Kobba",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&auto=format&fit=crop",
    cuisine: "Japanese",
    rating: 4.8,
    deliveryTime: "40-50",
    deliveryFee: 7,
    minOrder: 40,
    lat: 32.8810,
    lng: 13.1950,
    tags: ["Asian", "Japanese", "Sushi"],
    menu: [
      { id: "m41", name: "Salmon Sashimi (5pcs)", description: "Fresh Norwegian salmon slices.", price: 35, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&auto=format&fit=crop", category: "Sashimi", isPopular: true },
      { id: "m42", name: "California Roll (8pcs)", description: "Crab, avocado, cucumber, sesame.", price: 25, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop", category: "Rolls" },
      { id: "m43", name: "Spicy Tuna Roll", description: "Fresh tuna with spicy mayo.", price: 28, image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&auto=format&fit=crop", category: "Rolls" },
      { id: "m44", name: "Miso Soup", description: "Traditional soybean soup with tofu.", price: 10, image: "https://images.unsplash.com/photo-1547592166-23acbe34071b?w=600&auto=format&fit=crop", category: "Soups" },
      { id: "m45", name: "Edamame", description: "Steamed soybeans with sea salt.", price: 12, image: "https://images.unsplash.com/photo-1621251390317-1f48fa395b8d?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m46", name: "Tempura Shrimp (4pcs)", description: "Crispy fried shrimp.", price: 30, image: "https://images.unsplash.com/photo-1615486510887-17ed4fe1d848?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m47", name: "Dragon Roll", description: "Eel, cucumber, topped with avocado.", price: 40, image: "https://images.unsplash.com/photo-1617196019294-dc44dfacb251?w=600&auto=format&fit=crop", category: "Rolls" },
      { id: "m48", name: "Green Tea", description: "Hot Japanese green tea.", price: 5, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m49", name: "Tuna Nigiri", description: "Fresh tuna on seasoned sushi rice.", price: 20, image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=600&auto=format&fit=crop", category: "Nigiri" },
      { id: "m49a", name: "Salmon Nigiri", description: "Fresh salmon on rice.", price: 18, image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=600&auto=format&fit=crop", category: "Nigiri" },
      { id: "m49b", name: "Unagi Don", description: "Grilled eel on rice.", price: 45, image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?w=600&auto=format&fit=crop", category: "Bowls" },
      { id: "m49c", name: "Mochi Ice Cream", description: "Sweet rice cake with ice cream.", price: 15, image: "https://images.unsplash.com/photo-1623596761611-c917ee7b271d?w=600&auto=format&fit=crop", category: "Dessert" }
    ]
  },
  {
    id: "r12",
    name: "Golden Dragon",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop",
    cuisine: "Chinese",
    rating: 4.5,
    deliveryTime: "35-50",
    deliveryFee: 6,
    lat: 32.8780,
    lng: 13.1890,
    tags: ["Asian", "Chinese"],
    menu: [
      { id: "m12a", name: "Kung Pao Chicken", description: "Spicy stir-fry with peanuts and veg.", price: 32, image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop", category: "Main", isPopular: true },
      { id: "m12b", name: "Sweet & Sour Pork", description: "Crispy pork with pineapple sauce.", price: 35, image: "https://images.unsplash.com/photo-1606850780554-b55ea2cead37?w=600&auto=format&fit=crop", category: "Main" },
      { id: "m12c", name: "Spring Rolls (3pcs)", description: "Crispy veg rolls.", price: 12, image: "https://images.unsplash.com/photo-1548507204-c8c365313a01?w=600&auto=format&fit=crop", category: "Appetizers" },
      { id: "m12d", name: "Fried Rice", description: "Egg fried rice with peas.", price: 15, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop", category: "Side" },
      { id: "m12e", name: "Wonton Soup", description: "Clear broth with pork wontons.", price: 18, image: "https://images.unsplash.com/photo-1614563637806-1d0e645e0940?w=600&auto=format&fit=crop", category: "Soup" },
      { id: "m12f", name: "Dumplings (6pcs)", description: "Steamed chicken dumplings.", price: 20, image: "https://images.unsplash.com/photo-1541696490865-9810f788fb3c?w=600&auto=format&fit=crop", category: "Appetizers" },
      { id: "m12g", name: "Beef Broccoli", description: "Tender sliced beef with fresh broccoli in oyster sauce.", price: 34, image: "https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?w=600&auto=format&fit=crop", category: "Main" },
      { id: "m12h", name: "Chow Mein", description: "Stir-fried noodles.", price: 28, image: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=600&auto=format&fit=crop", category: "Noodles" },
      { id: "m12i", name: "Orange Chicken", description: "Crispy chicken in orange sauce.", price: 32, image: "https://images.unsplash.com/photo-1564486663294-884ec469b841?w=600&auto=format&fit=crop", category: "Main" },
      { id: "m12j", name: "Peking Duck", description: "Roast duck with pancakes.", price: 55, image: "https://images.unsplash.com/photo-1590432132386-b48e3d64703a?w=600&auto=format&fit=crop", category: "Premium" },
      { id: "m12k", name: "Hot & Sour Soup", description: "Spicy vinegar broth with egg.", price: 18, image: "https://images.unsplash.com/photo-1555126694-9ecb0ccd0d0a?w=600&auto=format&fit=crop", category: "Soup" },
      { id: "m12l", name: "Mapo Tofu", description: "Spicy Sichuan tofu with minced pork.", price: 24, image: "https://images.unsplash.com/photo-1541379889336-70f26e4f1524?w=600&auto=format&fit=crop", category: "Main" }
    ]
  },
  {
    id: "r15",
    name: "Thai Spice",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&auto=format&fit=crop",
    cuisine: "Thai",
    rating: 4.7,
    deliveryTime: "30-45",
    deliveryFee: 6,
    lat: 32.8850,
    lng: 13.1920,
    tags: ["Asian", "Thai"],
    menu: [
      { id: "m15a", name: "Pad Thai", description: "Stir-fried rice noodles with shrimp.", price: 30, image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&auto=format&fit=crop", category: "Noodles", isPopular: true },
      { id: "m15b", name: "Green Curry", description: "Thai curry with coconut milk.", price: 35, image: "https://images.unsplash.com/photo-1605333396915-47ed630302d7?w=600&auto=format&fit=crop", category: "Curry" },
      { id: "m15c", name: "Tom Yum Soup", description: "Spicy and sour shrimp soup with lemongrass.", price: 25, image: "https://images.unsplash.com/photo-1607330289024-1535c6b4e1c1?w=600&auto=format&fit=crop", category: "Soup" },
      { id: "m15d", name: "Mango Sticky Rice", description: "Sweet dessert with coconut milk.", price: 18, image: "https://images.unsplash.com/photo-1621245089304-20b12ad33857?w=600&auto=format&fit=crop", category: "Dessert" },
      { id: "m15e", name: "Thai Iced Tea", description: "Sweet creamy tea.", price: 8, image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m15f", name: "Spring Rolls", description: "Crispy Thai spring rolls with sweet chili dipping sauce.", price: 12, image: "https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=600&auto=format&fit=crop", category: "Appetizers" },
      { id: "m15g", name: "Papaya Salad", description: "Spicy green papaya salad.", price: 22, image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&auto=format&fit=crop", category: "Salads" },
      { id: "m15h", name: "Chicken Satay", description: "Grilled skewers with peanut sauce.", price: 20, image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&auto=format&fit=crop", category: "Appetizers" },
      { id: "m15i", name: "Red Curry", description: "Spicy red curry with duck.", price: 40, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&auto=format&fit=crop", category: "Curry" },
      { id: "m15j", name: "Fried Rice", description: "Thai pineapple fried rice with cashews.", price: 28, image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=600&auto=format&fit=crop", category: "Rice" },
      { id: "m15k", name: "Coconut Water", description: "Fresh young coconut.", price: 10, image: "https://images.unsplash.com/photo-1627343333390-3162395d90ee?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m15l", name: "Beef Salad", description: "Thai grilled beef salad.", price: 30, image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=600&auto=format&fit=crop", category: "Salads" }
    ]
  },
  {
    id: "r6",
    name: "Al-Mat’am Al-Libi",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=800&auto=format&fit=crop",
    cuisine: "Libyan",
    rating: 4.9,
    deliveryTime: "35-50",
    deliveryFee: 5,
    minOrder: 30,
    lat: 32.8700,
    lng: 13.1700,
    tags: ["Middle Eastern", "Libyan"],
    menu: [
      { id: "m61", name: "Couscous with Lamb", description: "Traditional Libyan couscous with tender lamb and vegetables.", price: 45, image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=600&auto=format&fit=crop", category: "Main", isPopular: true },
      { id: "m62", name: "Bazeen", description: "Barley dough served with tomato sauce and meat.", price: 40, image: "https://images.unsplash.com/photo-1590594445830-4e83adf36c58?w=600&auto=format&fit=crop", category: "Main" },
      { id: "m63", name: "Mbrak", description: "Stuffed vine leaves (10pcs).", price: 20, image: "https://images.unsplash.com/photo-1606509652079-67364687593c?w=600&auto=format&fit=crop", category: "Appetizers" },
      { id: "m64", name: "Libyan Soup", description: "Spicy tomato soup with pasta birds tongues.", price: 12, image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=600&auto=format&fit=crop", category: "Soups" },
      { id: "m65", name: "Tajin", description: "Baked egg and meat dish.", price: 25, image: "https://images.unsplash.com/photo-1604544203292-0b1a5a8e0e4b?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m66", name: "Salat Mashwiya", description: "Grilled pepper and tomato salad.", price: 15, image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=600&auto=format&fit=crop", category: "Salads" },
      { id: "m67", name: "Almond Tea", description: "Traditional Libyan tea with almonds.", price: 5, image: "https://images.unsplash.com/photo-1571934811356-5cc554bc5d55?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m68", name: "Osban", description: "Stuffed lamb intestine sausage.", price: 30, image: "https://images.unsplash.com/photo-1544378730-8b5104b139de?w=600&auto=format&fit=crop", category: "Main" },
      { id: "m69", name: "Rishda", description: "Thin pasta with onion sauce.", price: 35, image: "https://images.unsplash.com/photo-1612874742237-9828671438f4?w=600&auto=format&fit=crop", category: "Main" },
      { id: "m69a", name: "Harissa Dip", description: "Spicy North African chili paste.", price: 5, image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m69b", name: "Fresh Bread", description: "Homemade Libyan bread.", price: 3, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m69c", name: "Mint Tea", description: "Green tea with fresh mint.", price: 4, image: "https://images.unsplash.com/photo-1571934811356-5cc554bc5d55?w=600&auto=format&fit=crop", category: "Drinks" }
    ]
  },
  {
    id: "r13",
    name: "Beirut Bites",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop",
    cuisine: "Lebanese",
    rating: 4.7,
    deliveryTime: "30-45",
    deliveryFee: 5,
    lat: 32.8690,
    lng: 13.1750,
    tags: ["Middle Eastern", "Lebanese"],
    menu: [
      { id: "m13a", name: "Mixed Grill", description: "Shish tawook, kebab, lamb chops.", price: 55, image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&auto=format&fit=crop", category: "Grill", isPopular: true },
      { id: "m13b", name: "Hummus", description: "Creamy chickpea dip with pita.", price: 12, image: "https://images.unsplash.com/photo-1637949385162-e416fb15b2ce?w=600&auto=format&fit=crop", category: "Mezze" },
      { id: "m13c", name: "Tabbouleh", description: "Parsley salad with bulgur.", price: 15, image: "https://images.unsplash.com/photo-1530260626688-d4823261137e?w=600&auto=format&fit=crop", category: "Salads" },
      { id: "m13d", name: "Falafel Plate", description: "6pcs falafel with tahini.", price: 20, image: "https://images.unsplash.com/photo-1593001872095-7d5b3868d1b3?w=600&auto=format&fit=crop", category: "Mains" },
      { id: "m13e", name: "Shawarma Plate", description: "Chicken shawarma with garlic sauce.", price: 28, image: "https://images.unsplash.com/photo-1529006557810-274b9b2eb785?w=600&auto=format&fit=crop", category: "Mains" },
      { id: "m13f", name: "Baklava", description: "Sweet layers of phyllo with pistachio filling.", price: 10, image: "https://images.unsplash.com/photo-1598110750624-207050c4f2fd?w=600&auto=format&fit=crop", category: "Dessert" },
      { id: "m13g", name: "Baba Ganoush", description: "Smoked eggplant dip.", price: 14, image: "https://images.unsplash.com/photo-1627308595126-d3527cb34221?w=600&auto=format&fit=crop", category: "Mezze" },
      { id: "m13h", name: "Kibbeh", description: "Fried bulgur and meat balls.", price: 18, image: "https://images.unsplash.com/photo-1582298913939-51480b852907?w=600&auto=format&fit=crop", category: "Appetizers" },
      { id: "m13i", name: "Fattoush", description: "Salad with crispy toasted pita bread.", price: 16, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop", category: "Salads" },
      { id: "m13j", name: "Lamb Chops", description: "Grilled marinated chops.", price: 60, image: "https://images.unsplash.com/photo-1544025162-d76690b67f11?w=600&auto=format&fit=crop", category: "Grill" },
      { id: "m13k", name: "Arayes", description: "Spiced meat stuffed pita grilled to perfection.", price: 25, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop", category: "Mains" },
      { id: "m13l", name: "Turkish Coffee", description: "Strong coffee.", price: 5, image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&auto=format&fit=crop", category: "Drinks" }
    ]
  },
  {
    id: "r16",
    name: "Istanbul Nights",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&auto=format&fit=crop",
    cuisine: "Turkish",
    rating: 4.6,
    deliveryTime: "30-50",
    deliveryFee: 5,
    lat: 32.8730,
    lng: 13.1820,
    tags: ["Middle Eastern", "Turkish"],
    menu: [
      { id: "m16a", name: "Adana Kebab", description: "Spicy minced meat skewer.", price: 35, image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&auto=format&fit=crop", category: "Kebab", isPopular: true },
      { id: "m16b", name: "Iskender Kebab", description: "Doner meat with tomato sauce and yogurt on bread.", price: 40, image: "https://images.unsplash.com/photo-1597040663342-45c4e3c5ea7e?w=600&auto=format&fit=crop", category: "Kebab" },
      { id: "m16c", name: "Turkish Delight", description: "Assorted rose and pistachio lokum.", price: 15, image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcf8?w=600&auto=format&fit=crop", category: "Dessert" },
      { id: "m16d", name: "Lahmacun", description: "Paper-thin Turkish flatbread with spiced meat.", price: 12, image: "https://images.unsplash.com/photo-1600628421060-939639517883?w=600&auto=format&fit=crop", category: "Pizza" },
      { id: "m16e", name: "Ayran", description: "Traditional salted yogurt drink.", price: 5, image: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=600&auto=format&fit=crop", category: "Drink" },
      { id: "m16f", name: "Kunefe", description: "Sweet cheese pastry.", price: 20, image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcf8?w=600&auto=format&fit=crop", category: "Dessert" },
      { id: "m16g", name: "Pide", description: "Turkish boat-shaped flatbread with toppings.", price: 25, image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=600&auto=format&fit=crop", category: "Pizza" },
      { id: "m16h", name: "Lentil Soup", description: "Creamy mercimek çorbası with lemon.", price: 10, image: "https://images.unsplash.com/photo-1547592166-23acbe34071b?w=600&auto=format&fit=crop", category: "Soup" },
      { id: "m16i", name: "Beyti Kebab", description: "Spiced meat wrapped in thin lavash bread.", price: 38, image: "https://images.unsplash.com/photo-1544025162-d76690b67f11?w=600&auto=format&fit=crop", category: "Kebab" },
      { id: "m16j", name: "Simit", description: "Traditional sesame-crusted ring bread.", price: 5, image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=600&auto=format&fit=crop", category: "Bread" },
      { id: "m16k", name: "Shepherd Salad", description: "Cucumber and tomato salad.", price: 12, image: "https://images.unsplash.com/photo-1529312266912-b33cf6227e2f?w=600&auto=format&fit=crop", category: "Salads" },
      { id: "m16l", name: "Tea", description: "Turkish black tea.", price: 3, image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=600&auto=format&fit=crop", category: "Drinks" }
    ]
  },
  // === DESSERTS & CAFES ===
  {
    id: "r5",
    name: "Gelato Mio",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&auto=format&fit=crop",
    cuisine: "Desserts",
    rating: 4.9,
    deliveryTime: "15-25",
    deliveryFee: 0,
    minOrder: 15,
    lat: 32.8740,
    lng: 13.1860,
    hasOffer: true,
    offerTitle: "BOGO Scoops",
    priceRange: "$",
    tags: ["Italian", "Dessert", "Ice Cream"],
    menu: [
      { id: "m51", name: "Pistachio Gelato", description: "Authentic pistachio flavor.", price: 15, image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=600&auto=format&fit=crop", category: "Scoops", isPopular: true },
      { id: "m52", name: "Dark Chocolate", description: "Rich 70% dark chocolate.", price: 15, image: "https://images.unsplash.com/photo-1579954115567-dff2eeb6fdeb?w=600&auto=format&fit=crop", category: "Scoops" },
      { id: "m53", name: "Waffle Cone", description: "Crispy homemade cone.", price: 2, image: "https://images.unsplash.com/photo-1557700836-25f2464e845d?w=600&auto=format&fit=crop", category: "Extras" },
      { id: "m54", name: "Strawberry Shake", description: "Fresh strawberries blended milk.", price: 18, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop", category: "Shakes" },
      { id: "m55", name: "Crepe Nutella", description: "French crepe with Nutella.", price: 20, image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?w=600&auto=format&fit=crop", category: "Crepes" },
      { id: "m56", name: "Espresso", description: "Single shot.", price: 5, image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&auto=format&fit=crop", category: "Coffee" },
      { id: "m57", name: "Mango Sorbet", description: "Refreshing dairy-free mango sorbet.", price: 15, image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&auto=format&fit=crop", category: "Scoops" },
      { id: "m58", name: "Vanilla Bean", description: "Classic Madagascan vanilla.", price: 14, image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&auto=format&fit=crop", category: "Scoops" },
      { id: "m59", name: "Hazelnut", description: "Toasted Italian hazelnut.", price: 16, image: "https://images.unsplash.com/photo-1514849302-984523450cf4?w=600&auto=format&fit=crop", category: "Scoops" },
      { id: "m59a", name: "Affogato", description: "Gelato drowned in hot espresso.", price: 12, image: "https://images.unsplash.com/photo-1594552428512-4c2847c25983?w=600&auto=format&fit=crop", category: "Coffee" },
      { id: "m59b", name: "Brownie Sundae", description: "Warm fudge brownie topped with gelato and chocolate sauce.", price: 22, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476d?w=600&auto=format&fit=crop", category: "Dessert" },
      { id: "m59c", name: "Mint Chip", description: "Fresh mint with dark chocolate chips.", price: 15, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&auto=format&fit=crop", category: "Scoops" }
    ]
  },
  {
    id: "r8",
    name: "Cinnabon",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop",
    cuisine: "Bakery",
    rating: 4.9,
    deliveryTime: "25-35",
    deliveryFee: 4,
    lat: 32.8680,
    lng: 13.1900,
    tags: ["Bakery", "Dessert", "American"],
    menu: [
      { id: "m81", name: "Classic Roll", description: "The world-famous cinnamon roll.", price: 12, image: "https://images.unsplash.com/photo-1605333396583-04b3da580436?w=600&auto=format&fit=crop", category: "Rolls", isPopular: true },
      { id: "m82", name: "Chocobon", description: "Chocolate frosted roll.", price: 14, image: "https://images.unsplash.com/photo-1615822837375-188682a2082e?w=600&auto=format&fit=crop", category: "Rolls" },
      { id: "m83", name: "Caramel Pecanbon", description: "Topped with caramel and pecans.", price: 16, image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600&auto=format&fit=crop", category: "Rolls" },
      { id: "m84", name: "Chillatta", description: "Frozen blended coffee.", price: 15, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m85", name: "Cupcake", description: "Vanilla cupcake.", price: 8, image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&auto=format&fit=crop", category: "Cake" },
      { id: "m86", name: "Hot Cocoa", description: "Rich hot chocolate.", price: 10, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m87", name: "Cinnabon Stix", description: "Puff pastry with sugar.", price: 10, image: "https://images.unsplash.com/photo-1557799552-45a82e4e794d?w=600&auto=format&fit=crop", category: "Pastry" },
      { id: "m88", name: "Mocha Lata", description: "Iced coffee.", price: 12, image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m89", name: "MiniBon", description: "Small classic roll.", price: 8, image: "https://images.unsplash.com/photo-1605333396583-04b3da580436?w=600&auto=format&fit=crop", category: "Rolls" },
      { id: "m89a", name: "Caramel Latte", description: "Hot coffee with caramel.", price: 12, image: "https://images.unsplash.com/photo-1612450630768-45c1108253a6?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m89b", name: "Extra Frosting", description: "Tub of signature cream cheese frosting.", price: 3, image: "https://images.unsplash.com/photo-1557925923-33b27f891f88?w=600&auto=format&fit=crop", category: "Extras" },
      { id: "m89c", name: "Lemonade", description: "Fresh frozen lemonade.", price: 8, image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&auto=format&fit=crop", category: "Drinks" }
    ]
  },
  {
    id: "r9",
    name: "Waffle & Crepe",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800&auto=format&fit=crop",
    cuisine: "Desserts",
    rating: 4.8,
    deliveryTime: "25-35",
    deliveryFee: 4,
    lat: 32.8710,
    lng: 13.1890,
    tags: ["Dessert", "Waffles", "Crepes"],
    menu: [
      { id: "m9a", name: "Nutella Waffle", description: "Authentic Belgian waffle topped with Nutella.", price: 18, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&auto=format&fit=crop", category: "Waffles", isPopular: true },
      { id: "m9b", name: "Strawberry Crepe", description: "Fresh strawberries and cream.", price: 20, image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?w=600&auto=format&fit=crop", category: "Crepes" },
      { id: "m9c", name: "Banana Pancake", description: "Fluffy pancakes with banana.", price: 15, image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600&auto=format&fit=crop", category: "Pancakes" },
      { id: "m9d", name: "Ice Cream Scoop", description: "Choice of vanilla, chocolate, or strawberry.", price: 5, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&auto=format&fit=crop", category: "Scoops" },
      { id: "m9e", name: "Milkshake", description: "Thick Oreo milkshake with whipped cream.", price: 12, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m9f", name: "Cappuccino", description: "Italian coffee.", price: 8, image: "https://images.unsplash.com/photo-1588625514068-07d2f9540b6e?w=600&auto=format&fit=crop", category: "Coffee" },
      { id: "m9g", name: "Fruit Salad", description: "Fresh seasonal fruits.", price: 15, image: "https://images.unsplash.com/photo-1519996529931-28324d1a2941?w=600&auto=format&fit=crop", category: "Healthy" },
      { id: "m9h", name: "Savory Crepe", description: "Ham and melted cheese crepe with fresh herbs.", price: 22, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop", category: "Crepes" },
      { id: "m9i", name: "Blueberry Waffle", description: "Belgian waffle with fresh blueberry compote.", price: 16, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop", category: "Waffles" },
      { id: "m9j", name: "Hot Chocolate", description: "Rich Belgian cocoa with marshmallows.", price: 8, image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m9k", name: "Waffle Stick", description: "Waffle on a stick dipped in chocolate.", price: 6, image: "https://images.unsplash.com/photo-1598214886806-c87b84b7078b?w=600&auto=format&fit=crop", category: "Waffles" },
      { id: "m9l", name: "Orange Juice", description: "Fresh squeezed orange juice.", price: 10, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&auto=format&fit=crop", category: "Drinks" }
    ]
  },
  {
    id: "r18",
    name: "Donut World",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1527515545081-5db817172677?w=800&auto=format&fit=crop",
    cuisine: "Donuts",
    rating: 4.8,
    deliveryTime: "20-30",
    deliveryFee: 1,
    lat: 32.8745,
    lng: 13.1870,
    priceRange: "$",
    tags: ["Dessert", "Donuts"],
    menu: [
      { id: "m18a", name: "Glazed Dozen", description: "12 classic glazed donuts.", price: 25, image: "https://images.unsplash.com/photo-1551024601-bfc2638fe133?w=600&auto=format&fit=crop", category: "Box", isPopular: true },
      { id: "m18b", name: "Chocolate Frosted", description: "With sprinkles.", price: 3, image: "https://images.unsplash.com/photo-1551106652-a5bcf4b29e5d?w=600&auto=format&fit=crop", category: "Single" },
      { id: "m18c", name: "Boston Cream", description: "Custard filled.", price: 4, image: "https://images.unsplash.com/photo-1533501799273-05b1419736c9?w=600&auto=format&fit=crop", category: "Single" },
      { id: "m18d", name: "Coffee", description: "Black coffee.", price: 5, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m18e", name: "Apple Fritter", description: "Sticky apple pastry.", price: 5, image: "https://images.unsplash.com/photo-1516109968832-72c29c8bd0c8?w=600&auto=format&fit=crop", category: "Pastry" },
      { id: "m18f", name: "Munchkins (20pcs)", description: "Donut holes.", price: 10, image: "https://images.unsplash.com/photo-1598462714214-9989b532729e?w=600&auto=format&fit=crop", category: "Box" },
      { id: "m18g", name: "Jelly Filled", description: "Raspberry filled.", price: 4, image: "https://images.unsplash.com/photo-1551106652-a5bcf4b29e5d?w=600&auto=format&fit=crop", category: "Single" },
      { id: "m18h", name: "Maple Bar", description: "Rich maple glaze bar donut.", price: 4, image: "https://images.unsplash.com/photo-1533501799273-05b1419736c9?w=600&auto=format&fit=crop", category: "Single" },
      { id: "m18i", name: "Donut Sandwich", description: "Glazed donut with egg and crispy bacon.", price: 10, image: "https://images.unsplash.com/photo-1516711345667-8e5d37c3a234?w=600&auto=format&fit=crop", category: "Breakfast" },
      { id: "m18j", name: "Old Fashioned", description: "Cake donut.", price: 3, image: "https://images.unsplash.com/photo-1551106652-a5bcf4b29e5d?w=600&auto=format&fit=crop", category: "Single" },
      { id: "m18k", name: "Latte", description: "Smooth espresso with steamed milk.", price: 8, image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m18l", name: "Bagel with Cream Cheese", description: "Toasted everything bagel with cream cheese.", price: 6, image: "https://images.unsplash.com/photo-1585478402481-3e424a1e9c2e?w=600&auto=format&fit=crop", category: "Breakfast" }
    ]
  },
  // === HEALTHY & VEGAN ===
  {
    id: "r7",
    name: "Green Life",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop",
    cuisine: "Healthy",
    rating: 4.6,
    deliveryTime: "30-45",
    deliveryFee: 0,
    minOrder: 25,
    lat: 32.8760,
    hasOffer: true,
    offerTitle: "Use Code: FREEDEL",
    offerCode: "FREEDEL",
    lng: 13.1810,
    menu: [
      { id: "m71", name: "Quinoa Salad", description: "Red quinoa, avocado, cherry tomatoes.", price: 28, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop", category: "Salads", isPopular: true },
      { id: "m72", name: "Avocado Toast", description: "Sourdough bread topped with fresh avocado.", price: 22, image: "https://images.unsplash.com/photo-1541519663364-40536d716562?w=600&auto=format&fit=crop", category: "Breakfast" },
      { id: "m73", name: "Green Smoothie", description: "Spinach, banana, apple, chia seeds.", price: 15, image: "https://images.unsplash.com/photo-1556881261-2490ccb87232?w=600&auto=format&fit=crop", category: "Smoothies" },
      { id: "m74", name: "Buddha Bowl", description: "Mixed grains and roasted veggies.", price: 30, image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=600&auto=format&fit=crop", category: "Bowls" },
      { id: "m75", name: "Fruit Parfait", description: "Yogurt, berries, granola.", price: 12, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&auto=format&fit=crop", category: "Dessert" },
      { id: "m76", name: "Detox Juice", description: "Lemon, ginger, cayenne.", price: 10, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m77", name: "Vegan Wrap", description: "Hummus and veg wrap.", price: 18, image: "https://images.unsplash.com/photo-1530260626688-d4823261137e?w=600&auto=format&fit=crop", category: "Wraps" },
      { id: "m78", name: "Chia Pudding", description: "Chia seeds in almond milk.", price: 12, image: "https://images.unsplash.com/photo-1514517604298-cf80e0fb7f5e?w=600&auto=format&fit=crop", category: "Dessert" },
      { id: "m79", name: "Acai Bowl", description: "Frozen acai with toppings.", price: 22, image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&auto=format&fit=crop", category: "Bowls" },
      { id: "m79a", name: "Lentil Soup", description: "Hearty red lentil soup with cumin.", price: 12, image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=600&auto=format&fit=crop", category: "Soup" },
      { id: "m79b", name: "Oatmeal", description: "Steel-cut oats with fruit.", price: 10, image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=600&auto=format&fit=crop", category: "Breakfast" },
      { id: "m79c", name: "Poke Bowl", description: "Tofu poke bowl.", price: 28, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop", category: "Bowls" }
    ]
  },
  {
    id: "r19",
    name: "Pure Juice Bar",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=800&auto=format&fit=crop",
    cuisine: "Juice",
    rating: 4.7,
    deliveryTime: "15-25",
    deliveryFee: 3,
    lat: 32.8755,
    lng: 13.1830,
    tags: ["Juice", "Healthy", "Smoothies"],
    menu: [
      { id: "m19a", name: "Orange Zest", description: "Freshly squeezed.", price: 10, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&auto=format&fit=crop", category: "Juice", isPopular: true },
      { id: "m19b", name: "Berry Blast", description: "Mixed berries smoothie.", price: 15, image: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?w=600&auto=format&fit=crop", category: "Smoothie" },
      { id: "m19c", name: "Green Machine", description: "Kale, cucumber, apple.", price: 14, image: "https://images.unsplash.com/photo-1516726368484-913038ce0b09?w=600&auto=format&fit=crop", category: "Juice" },
      { id: "m19d", name: "Acai Bowl", description: "Acai topped with granola.", price: 20, image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&auto=format&fit=crop", category: "Bowl" },
      { id: "m19e", name: "Ginger Shot", description: "Intense immune boost.", price: 5, image: "https://images.unsplash.com/photo-1590005395663-88599426f5e3?w=600&auto=format&fit=crop", category: "Shot" },
      { id: "m19f", name: "Carrot Juice", description: "Pure carrot.", price: 10, image: "https://images.unsplash.com/photo-1605557202138-097824c3f5c4?w=600&auto=format&fit=crop", category: "Juice" },
      { id: "m19g", name: "Watermelon Juice", description: "Refreshing.", price: 12, image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=600&auto=format&fit=crop", category: "Juice" },
      { id: "m19h", name: "Protein Shake", description: "Vanilla whey protein.", price: 18, image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=600&auto=format&fit=crop", category: "Smoothie" },
      { id: "m19i", name: "Celery Juice", description: "Detox celery.", price: 12, image: "https://images.unsplash.com/photo-1610415616866-9ab4738590fb?w=600&auto=format&fit=crop", category: "Juice" },
      { id: "m19j", name: "Pineapple Juice", description: "Sweet pineapple.", price: 12, image: "https://images.unsplash.com/photo-1608755728617-a957ee92524d?w=600&auto=format&fit=crop", category: "Juice" },
      { id: "m19k", name: "Beet Juice", description: "Beetroot and apple.", price: 12, image: "https://images.unsplash.com/photo-1582236809703-a4c330f6d149?w=600&auto=format&fit=crop", category: "Juice" },
      { id: "m19l", name: "Coconut Shake", description: "Creamy coconut.", price: 16, image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=600&auto=format&fit=crop", category: "Smoothie" }
    ]
  },
  // === ITALIAN & PIZZA ===
  {
    id: "r14",
    name: "Roma Pizza",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop",
    cuisine: "Pizza",
    rating: 4.4,
    deliveryTime: "30-45",
    deliveryFee: 5,
    lat: 32.8790,
    lng: 13.1780,
    tags: ["Italian", "Pizza", "Pasta"],
    menu: [
      { id: "m14a", name: "Diavola", description: "Spicy salami pizza.", price: 28, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&auto=format&fit=crop", category: "Pizza", isPopular: true },
      { id: "m14b", name: "Quattro Formaggi", description: "Four cheese blend.", price: 30, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop", category: "Pizza" },
      { id: "m14c", name: "Lasagna", description: "Beef lasagna.", price: 35, image: "https://images.unsplash.com/photo-1574868309219-98e475354986?w=600&auto=format&fit=crop", category: "Pasta" },
      { id: "m14d", name: "Tiramisu", description: "Classic coffee dessert.", price: 15, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&auto=format&fit=crop", category: "Dessert" },
      { id: "m14e", name: "Caprese Salad", description: "Tomato, mozzarella, basil.", price: 20, image: "https://images.unsplash.com/photo-1529312266912-b33cf6227e2f?w=600&auto=format&fit=crop", category: "Salad" },
      { id: "m14f", name: "Spaghetti Carbonara", description: "Bacon, egg, cheese.", price: 32, image: "https://images.unsplash.com/photo-1612874742237-9828671438f4?w=600&auto=format&fit=crop", category: "Pasta" },
      { id: "m14g", name: "Focaccia", description: "Rosemary bread.", price: 8, image: "https://images.unsplash.com/photo-1573140247632-f84660f67627?w=600&auto=format&fit=crop", category: "Appetizers" },
      { id: "m14h", name: "Penne Arrabbiata", description: "Spicy tomato pasta.", price: 25, image: "https://images.unsplash.com/photo-1608835291093-394b0c943a75?w=600&auto=format&fit=crop", category: "Pasta" },
      { id: "m14i", name: "Calamari", description: "Fried squid.", price: 22, image: "https://images.unsplash.com/photo-1599488615731-7e5c547aae2e?w=600&auto=format&fit=crop", category: "Appetizers" },
      { id: "m14j", name: "Risotto", description: "Mushroom risotto.", price: 35, image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=600&auto=format&fit=crop", category: "Main" },
      { id: "m14k", name: "Gelato", description: "Authentic Italian gelato.", price: 10, image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&auto=format&fit=crop", category: "Dessert" },
      { id: "m14l", name: "Espresso", description: "Rich Italian espresso shot.", price: 5, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop", category: "Drinks" }
    ]
  },
  {
    id: "r11",
    name: "Subway",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1555072956-7758afb20e8f?w=800&auto=format&fit=crop",
    cuisine: "Sandwiches",
    rating: 4.3,
    deliveryTime: "20-30",
    deliveryFee: 1,
    lat: 32.8675,
    lng: 13.1875,
    priceRange: "$",
    tags: ["Sandwiches", "Fast Food", "Healthy"],
    menu: [
      { id: "m11a", name: "B.M.T. Footlong", description: "Salami, pepperoni, ham.", price: 22, image: "https://images.unsplash.com/photo-1553909489-cd47e3b44043?w=600&auto=format&fit=crop", category: "Subs", isPopular: true },
      { id: "m11b", name: "Chicken Teriyaki", description: "Sweet onion sauce.", price: 20, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&auto=format&fit=crop", category: "Subs" },
      { id: "m11c", name: "Cookie (2pcs)", description: "Chocolate chip cookies.", price: 5, image: "https://images.unsplash.com/photo-1499636138143-bd649043ea52?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m11d", name: "Veggie Delite", description: "Fresh veggies on wheat.", price: 15, image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=600&auto=format&fit=crop", category: "Subs" },
      { id: "m11e", name: "Lays Chips", description: "Salted chips.", price: 3, image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m11f", name: "Iced Tea", description: "500ml bottle.", price: 3, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m11g", name: "Steak & Cheese", description: "Philly steak.", price: 24, image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&auto=format&fit=crop", category: "Subs" },
      { id: "m11h", name: "Tuna Sub", description: "Classic tuna mayo.", price: 18, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop", category: "Subs" },
      { id: "m11i", name: "Meatball Marinara", description: "Meatballs in tomato sauce.", price: 20, image: "https://images.unsplash.com/photo-1529042410759-befb72002f40?w=600&auto=format&fit=crop", category: "Subs" },
      { id: "m11j", name: "Roast Beef", description: "Sliced roast beef.", price: 22, image: "https://images.unsplash.com/photo-1603048297172-c92544798d5e?w=600&auto=format&fit=crop", category: "Subs" },
      { id: "m11k", name: "Macadamia Cookie", description: "White chocolate and macadamia nut cookie.", price: 3, image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m11l", name: "Vitamin Water", description: "XXX acai-blueberry-pomegranate flavor.", price: 4, image: "https://images.unsplash.com/photo-1564419320496-0260eb749da6?w=600&auto=format&fit=crop", category: "Drinks" }
    ]
  },
  {
    id: "r17",
    name: "Hardee's",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop",
    cuisine: "Burgers",
    rating: 4.2,
    deliveryTime: "30-40",
    deliveryFee: 2,
    lat: 32.8715,
    lng: 13.1855,
    priceRange: "$",
    tags: ["Burgers", "Fast Food"],
    menu: [
      { id: "m17a", name: "Super Star", description: "Double charbroiled beef patty with cheese.", price: 28, image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&auto=format&fit=crop", category: "Burgers", isPopular: true },
      { id: "m17b", name: "Chicken Fillet", description: "Crispy breaded chicken fillet burger.", price: 25, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&auto=format&fit=crop", category: "Burgers" },
      { id: "m17c", name: "Curly Fries", description: "Seasoned curly fries.", price: 9, image: "https://images.unsplash.com/photo-1573080496982-b9418af791d7?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m17d", name: "Chocolate Shake", description: "Thick hand-scooped shake.", price: 15, image: "https://images.unsplash.com/photo-1579954115567-dff2eeb6fdeb?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m17e", name: "Nuggets (9pcs)", description: "Crispy star-shaped nuggets.", price: 15, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m17f", name: "Apple Pie", description: "Fried apple turnover.", price: 6, image: "https://images.unsplash.com/photo-1621245089304-20b12ad33857?w=600&auto=format&fit=crop", category: "Dessert" },
      { id: "m17g", name: "Mushroom Swiss", description: "Burger with mushroom sauce.", price: 26, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop", category: "Burgers" },
      { id: "m17h", name: "Jalapeno Burger", description: "Spicy jalapeno burger.", price: 27, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&auto=format&fit=crop", category: "Burgers" },
      { id: "m17i", name: "Onion Rings", description: "Thick-cut crispy onion rings.", price: 8, image: "https://images.unsplash.com/photo-1573080496982-b9418af791d7?w=600&auto=format&fit=crop", category: "Sides" },
      { id: "m17j", name: "Vanilla Shake", description: "Thick vanilla shake.", price: 15, image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&auto=format&fit=crop", category: "Drinks" },
      { id: "m17k", name: "Santa Fe Chicken", description: "Grilled chicken sandwich.", price: 24, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&auto=format&fit=crop", category: "Sandwiches" },
      { id: "m17l", name: "Cookie", description: "Chocolate chip.", price: 4, image: "https://images.unsplash.com/photo-1499636138143-bd649043ea52?w=600&auto=format&fit=crop", category: "Dessert" }
    ]
  },
  {
    id: "r20",
    name: "Costa Coffee",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&auto=format&fit=crop",
    cuisine: "Cafe",
    rating: 4.6,
    deliveryTime: "20-30",
    deliveryFee: 4,
    lat: 32.8765,
    lng: 13.1885,
    tags: ["Coffee", "Cafe", "Dessert"],
    menu: [
      { id: "m20a", name: "Flat White", description: "Rich espresso with microfoam.", price: 9, image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&auto=format&fit=crop", category: "Coffee", isPopular: true },
      { id: "m20b", name: "Latte", description: "Milky coffee.", price: 10, image: "https://images.unsplash.com/photo-1575037614876-c38a4d44f5b8?w=600&auto=format&fit=crop", category: "Coffee" },
      { id: "m20c", name: "Chocolate Muffin", description: "Double chocolate.", price: 8, image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&auto=format&fit=crop", category: "Food" },
      { id: "m20d", name: "Iced Latte", description: "Cold coffee over ice.", price: 12, image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&auto=format&fit=crop", category: "Iced" },
      { id: "m20e", name: "Croissant", description: "Butter croissant.", price: 6, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop", category: "Food" },
      { id: "m20f", name: "Americano", description: "Black coffee.", price: 7, image: "https://images.unsplash.com/photo-1551033406-611cf9a28f67?w=600&auto=format&fit=crop", category: "Coffee" },
      { id: "m20g", name: "Cortado", description: "Small strong coffee.", price: 8, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop", category: "Coffee" },
      { id: "m20h", name: "Mocha", description: "Chocolate coffee.", price: 11, image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600&auto=format&fit=crop", category: "Coffee" },
      { id: "m20i", name: "Turkey Sandwich", description: "Smoked turkey sandwich.", price: 15, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop", category: "Food" },
      { id: "m20j", name: "Carrot Cake", description: "Slice of carrot cake.", price: 10, image: "https://images.unsplash.com/photo-1615837136007-701de6016145?w=600&auto=format&fit=crop", category: "Food" },
      { id: "m20k", name: "Lemonade", description: "Fresh mint lemonade.", price: 9, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop", category: "Iced" },
      { id: "m20l", name: "Espresso Tonic", description: "Espresso with tonic water.", price: 10, image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&auto=format&fit=crop", category: "Iced" }
    ]
  },
  // === NEW RESTAURANTS ===
  {
    id: "r21",
    name: "Burger House",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&auto=format&fit=crop",
    cuisine: "Burgers",
    rating: 4.3,
    deliveryTime: "25-35",
    deliveryFee: 3,
    lat: 32.8800,
    lng: 13.1900,
    tags: ["Burgers", "Fast Food"],
    priceRange: "$$",
    menu: [
      { id: "m21a", name: "Classic Beef", description: "Juicy beef patty with cheese.", price: 18, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop", category: "Burgers", isPopular: true },
      { id: "m21b", name: "Chicken Burger", description: "Grilled chicken breast.", price: 16, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&auto=format&fit=crop", category: "Burgers" }
    ]
  },
  {
    id: "r22",
    name: "Smash Burger",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&auto=format&fit=crop",
    cuisine: "Burgers",
    rating: 4.6,
    deliveryTime: "20-30",
    deliveryFee: 4,
    lat: 32.8820,
    lng: 13.1920,
    tags: ["Burgers", "Fast Food"],
    priceRange: "$$",
    menu: [
      { id: "m22a", name: "Triple Smash", description: "Three smashed patties.", price: 25, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&auto=format&fit=crop", category: "Burgers", isPopular: true },
      { id: "m22b", name: "Cheesy Fries", description: "Fries with melted cheese.", price: 8, image: "https://images.unsplash.com/photo-1573080496982-b9418af791d7?w=600&auto=format&fit=crop", category: "Sides" }
    ]
  },
  {
    id: "r23",
    name: "Pizza Express",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=800&auto=format&fit=crop",
    cuisine: "Pizza",
    rating: 4.1,
    deliveryTime: "30-45",
    deliveryFee: 5,
    lat: 32.8840,
    lng: 13.1940,
    tags: ["Pizza", "Italian"],
    priceRange: "$$",
    menu: [
      { id: "m23a", name: "Margherita", description: "Tomato and mozzarella.", price: 20, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&auto=format&fit=crop", category: "Pizza", isPopular: true },
      { id: "m23b", name: "Pepperoni", description: "Spicy pepperoni.", price: 24, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&auto=format&fit=crop", category: "Pizza" }
    ]
  },
  {
    id: "r24",
    name: "Dominos",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&auto=format&fit=crop",
    cuisine: "Pizza",
    rating: 4.4,
    deliveryTime: "25-35",
    deliveryFee: 4,
    lat: 32.8860,
    lng: 13.1960,
    tags: ["Pizza", "Fast Food"],
    priceRange: "$",
    menu: [
      { id: "m24a", name: "Extravaganzza", description: "Loaded with toppings.", price: 30, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop", category: "Pizza", isPopular: true },
      { id: "m24b", name: "Chicken Kickers", description: "Spicy chicken bites.", price: 12, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop", category: "Sides" }
    ]
  },
  {
    id: "r25",
    name: "Wok & Roll",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=800&auto=format&fit=crop",
    cuisine: "Asian",
    rating: 4.2,
    deliveryTime: "30-45",
    deliveryFee: 5,
    lat: 32.8880,
    lng: 13.1980,
    tags: ["Asian", "Chinese"],
    priceRange: "$$",
    menu: [
      { id: "m25a", name: "Chow Mein", description: "Stir-fried noodles.", price: 18, image: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=600&auto=format&fit=crop", category: "Noodles", isPopular: true },
      { id: "m25b", name: "Spring Rolls", description: "Crispy vegetable rolls.", price: 8, image: "https://images.unsplash.com/photo-1605658864528-660a13340aec?w=600&auto=format&fit=crop", category: "Appetizers" }
    ]
  },
  {
    id: "r26",
    name: "Sushi Star",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&auto=format&fit=crop",
    cuisine: "Japanese",
    rating: 4.7,
    deliveryTime: "35-50",
    deliveryFee: 6,
    lat: 32.8900,
    lng: 13.2000,
    tags: ["Asian", "Japanese", "Sushi"],
    priceRange: "$$$",
    menu: [
      { id: "m26a", name: "Dragon Roll", description: "Eel and avocado.", price: 30, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop", category: "Rolls", isPopular: true },
      { id: "m26b", name: "Miso Soup", description: "Traditional soup.", price: 8, image: "https://images.unsplash.com/photo-1547592166-23acbe34071b?w=600&auto=format&fit=crop", category: "Soup" }
    ]
  },
  {
    id: "r27",
    name: "Sweet Tooth",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&auto=format&fit=crop",
    cuisine: "Dessert",
    rating: 4.5,
    deliveryTime: "20-30",
    deliveryFee: 3,
    lat: 32.8920,
    lng: 13.2020,
    tags: ["Dessert", "Bakery"],
    priceRange: "$$",
    menu: [
      { id: "m27a", name: "Red Velvet Cake", description: "Slice of red velvet.", price: 12, image: "https://images.unsplash.com/photo-1586788680434-30d32443d465?w=600&auto=format&fit=crop", category: "Cake", isPopular: true },
      { id: "m27b", name: "Macarons", description: "Box of 6.", price: 18, image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&auto=format&fit=crop", category: "Pastry" }
    ]
  },
  {
    id: "r28",
    name: "Espresso Lab",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop",
    cuisine: "Coffee",
    rating: 4.6,
    deliveryTime: "15-25",
    deliveryFee: 2,
    lat: 32.8940,
    lng: 13.2040,
    tags: ["Coffee", "Cafe"],
    priceRange: "$$",
    menu: [
      { id: "m28a", name: "Chemex", description: "Pour over coffee.", price: 12, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop", category: "Coffee", isPopular: true },
      { id: "m28b", name: "Cold Brew", description: "Steeped for 12 hours.", price: 10, image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&auto=format&fit=crop", category: "Coffee" }
    ]
  },
  {
    id: "r29",
    name: "Salad Bar",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop",
    cuisine: "Healthy",
    rating: 4.4,
    deliveryTime: "25-35",
    deliveryFee: 0,
    lat: 32.8960,
    hasOffer: true,
    offerTitle: "20% Off Salads",
    lng: 13.2060,
    tags: ["Healthy", "Vegan"],
    priceRange: "$$",
    menu: [
      { id: "m29a", name: "Caesar Salad", description: "Classic caesar.", price: 15, image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&auto=format&fit=crop", category: "Salad", isPopular: true },
      { id: "m29b", name: "Greek Salad", description: "Feta and olives.", price: 16, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&auto=format&fit=crop", category: "Salad" }
    ]
  },
  {
    id: "r30",
    name: "Protein House",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop",
    cuisine: "Healthy",
    rating: 4.7,
    deliveryTime: "30-40",
    deliveryFee: 4,
    lat: 32.8980,
    lng: 13.2080,
    tags: ["Healthy", "Meals"],
    priceRange: "$$$",
    menu: [
      { id: "m30a", name: "Steak & Rice", description: "Lean steak with brown rice.", price: 35, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop", category: "Meals", isPopular: true },
      { id: "m30b", name: "Salmon Bowl", description: "Grilled salmon and veg.", price: 32, image: "https://images.unsplash.com/photo-1467003909585-2f8a7270028d?w=600&auto=format&fit=crop", category: "Meals" }
    ]
  }
];




