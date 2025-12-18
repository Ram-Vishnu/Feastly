// backend/src/seed/seedData.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Restaurant from "../models/Restaurant.js";
import MenuItem from "../models/MenuItem.js";

dotenv.config();

const restaurants = [
  {
    name: "Punjabi Spice Kitchen",
    cuisines: "North Indian, Mughlai",
    rating: 4.4,
    eta: 35,
    costForTwo: 400,
    isVeg: false,
    imageUrl: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg",
    offer: "40% OFF up to ₹80",
  },
  {
    name: "South Indian Express",
    cuisines: "South Indian, Breakfast",
    rating: 4.6,
    eta: 25,
    costForTwo: 250,
    isVeg: true,
    imageUrl: "https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg",
    offer: "Free delivery above ₹199",
  },
  {
    name: "Pizza Paradise",
    cuisines: "Italian, Pizza, Pasta",
    rating: 4.2,
    eta: 40,
    costForTwo: 500,
    isVeg: false,
    imageUrl: "https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg",
    offer: "Buy 1 Get 1 Free on Pizzas",
  },
  {
    name: "Burger Bros",
    cuisines: "American, Burgers, Fast Food",
    rating: 4.3,
    eta: 30,
    costForTwo: 350,
    isVeg: false,
    imageUrl: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg",
    offer: "Flat 30% OFF on first order",
  },
  {
    name: "Biryani House",
    cuisines: "Biryani, Hyderabadi, Mughlai",
    rating: 4.7,
    eta: 45,
    costForTwo: 450,
    isVeg: false,
    imageUrl: "https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg",
    offer: "Free dessert with every biryani",
  },
  {
    name: "Chinese Dragon",
    cuisines: "Chinese, Asian, Noodles",
    rating: 4.1,
    eta: 35,
    costForTwo: 400,
    isVeg: false,
    imageUrl: "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg",
    offer: "20% OFF on orders above ₹299",
  },
  {
    name: "Healthy Bowls",
    cuisines: "Healthy, Salads, Smoothies",
    rating: 4.5,
    eta: 20,
    costForTwo: 300,
    isVeg: true,
    imageUrl: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
    offer: "Buy 2 Get 1 Free on smoothies",
  },
  {
    name: "Sweet Tooth Bakery",
    cuisines: "Bakery, Desserts, Cakes",
    rating: 4.4,
    eta: 25,
    costForTwo: 350,
    isVeg: true,
    imageUrl: "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg",
    offer: "10% OFF on birthday cakes",
  },
  {
    name: "Tandoor Nights",
    cuisines: "North Indian, Tandoor, BBQ",
    rating: 4.6,
    eta: 40,
    costForTwo: 550,
    isVeg: false,
    imageUrl: "https://images.pexels.com/photos/3758132/pexels-photo-3758132.jpeg",
    offer: "Combo meals starting at ₹199",
  },
  {
    name: "Street Food Junction",
    cuisines: "Street Food, Chaat, Snacks",
    rating: 4.3,
    eta: 20,
    costForTwo: 200,
    isVeg: true,
    imageUrl: "https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg",
    offer: "Monsoon special - 25% OFF",
  },
];

const menuItemsData = [
  // Punjabi Spice Kitchen
  {
    restaurant: "Punjabi Spice Kitchen",
    items: [
      { name: "Paneer Butter Masala", price: 220, description: "Rich & creamy curry with soft paneer cubes", isVeg: true },
      { name: "Butter Chicken", price: 280, description: "Tender chicken in smooth tomato-butter gravy", isVeg: false },
      { name: "Dal Makhani", price: 180, description: "Creamy black lentils slow-cooked overnight", isVeg: true },
      { name: "Tandoori Chicken", price: 320, description: "Char-grilled chicken marinated in yogurt & spices", isVeg: false },
      { name: "Palak Paneer", price: 200, description: "Cottage cheese in spinach gravy", isVeg: true },
      { name: "Rogan Josh", price: 340, description: "Aromatic lamb curry from Kashmir", isVeg: false },
    ],
  },
  // South Indian Express
  {
    restaurant: "South Indian Express",
    items: [
      { name: "Masala Dosa", price: 120, description: "Crispy dosa with spiced potato filling", isVeg: true },
      { name: "Idli Sambar", price: 80, description: "Soft steamed rice cakes with lentil curry", isVeg: true },
      { name: "Medu Vada", price: 90, description: "Crispy lentil donuts with chutney", isVeg: true },
      { name: "Rava Dosa", price: 130, description: "Crispy semolina crepe", isVeg: true },
      { name: "Pongal", price: 100, description: "Rice & lentil dish with black pepper", isVeg: true },
      { name: "Filter Coffee", price: 40, description: "Authentic South Indian filter coffee", isVeg: true },
    ],
  },
  // Pizza Paradise
  {
    restaurant: "Pizza Paradise",
    items: [
      { name: "Margherita Pizza", price: 350, description: "Classic pizza with mozzarella & basil", isVeg: true },
      { name: "Pepperoni Pizza", price: 450, description: "Loaded with pepperoni & cheese", isVeg: false },
      { name: "Farmhouse Pizza", price: 400, description: "Loaded with fresh vegetables", isVeg: true },
      { name: "Chicken BBQ Pizza", price: 480, description: "BBQ chicken with onions & peppers", isVeg: false },
      { name: "Garlic Breadsticks", price: 120, description: "Crispy breadsticks with garlic butter", isVeg: true },
      { name: "Pasta Alfredo", price: 280, description: "Creamy white sauce pasta", isVeg: true },
    ],
  },
  // Burger Bros
  {
    restaurant: "Burger Bros",
    items: [
      { name: "Classic Beef Burger", price: 220, description: "Juicy beef patty with cheese & veggies", isVeg: false },
      { name: "Veggie Delight Burger", price: 180, description: "Crispy veg patty with fresh toppings", isVeg: true },
      { name: "Chicken Cheese Burger", price: 240, description: "Grilled chicken with melted cheese", isVeg: false },
      { name: "French Fries", price: 100, description: "Crispy golden fries", isVeg: true },
      { name: "Chicken Wings", price: 260, description: "Spicy buffalo wings", isVeg: false },
      { name: "Chocolate Shake", price: 120, description: "Thick chocolate milkshake", isVeg: true },
    ],
  },
  // Biryani House
  {
    restaurant: "Biryani House",
    items: [
      { name: "Hyderabadi Chicken Biryani", price: 280, description: "Aromatic basmati rice with spiced chicken", isVeg: false },
      { name: "Mutton Biryani", price: 350, description: "Tender mutton pieces layered with rice", isVeg: false },
      { name: "Veg Dum Biryani", price: 220, description: "Fragrant rice with mixed vegetables", isVeg: true },
      { name: "Egg Biryani", price: 180, description: "Spiced rice with boiled eggs", isVeg: false },
      { name: "Raita", price: 60, description: "Cooling yogurt with cucumber & spices", isVeg: true },
      { name: "Gulab Jamun", price: 80, description: "Soft milk dumplings in sugar syrup", isVeg: true },
    ],
  },
  // Chinese Dragon
  {
    restaurant: "Chinese Dragon",
    items: [
      { name: "Hakka Noodles", price: 180, description: "Stir-fried noodles with veggies", isVeg: true },
      { name: "Chicken Fried Rice", price: 220, description: "Fried rice tossed with chicken", isVeg: false },
      { name: "Chilli Chicken", price: 260, description: "Spicy Indo-Chinese chicken", isVeg: false },
      { name: "Veg Manchurian", price: 190, description: "Crispy veg balls in tangy sauce", isVeg: true },
      { name: "Spring Rolls", price: 150, description: "Crispy rolls with veggie filling", isVeg: true },
      { name: "Hot & Sour Soup", price: 120, description: "Tangy & spicy soup", isVeg: true },
    ],
  },
  // Healthy Bowls
  {
    restaurant: "Healthy Bowls",
    items: [
      { name: "Greek Salad", price: 240, description: "Fresh veggies with feta & olives", isVeg: true },
      { name: "Quinoa Power Bowl", price: 280, description: "Protein-rich quinoa with roasted veggies", isVeg: true },
      { name: "Avocado Toast", price: 220, description: "Whole grain toast with mashed avocado", isVeg: true },
      { name: "Berry Smoothie", price: 160, description: "Fresh berries blended with yogurt", isVeg: true },
      { name: "Green Detox Juice", price: 140, description: "Spinach, apple & cucumber juice", isVeg: true },
      { name: "Hummus & Pita", price: 180, description: "Chickpea dip with warm pita bread", isVeg: true },
    ],
  },
  // Sweet Tooth Bakery
  {
    restaurant: "Sweet Tooth Bakery",
    items: [
      { name: "Chocolate Truffle Cake", price: 450, description: "Rich chocolate cake with truffle frosting", isVeg: true },
      { name: "Red Velvet Pastry", price: 120, description: "Soft red velvet with cream cheese", isVeg: true },
      { name: "Blueberry Cheesecake", price: 180, description: "Creamy cheesecake with blueberry topping", isVeg: true },
      { name: "Chocolate Chip Cookies", price: 80, description: "Classic cookies with chocolate chips", isVeg: true },
      { name: "Croissant", price: 60, description: "Buttery flaky French pastry", isVeg: true },
      { name: "Tiramisu", price: 200, description: "Italian coffee-flavored dessert", isVeg: true },
    ],
  },
  // Tandoor Nights
  {
    restaurant: "Tandoor Nights",
    items: [
      { name: "Chicken Tikka", price: 280, description: "Marinated chicken chunks grilled in tandoor", isVeg: false },
      { name: "Paneer Tikka", price: 240, description: "Grilled cottage cheese with spices", isVeg: true },
      { name: "Seekh Kebab", price: 300, description: "Minced meat skewers with aromatic spices", isVeg: false },
      { name: "Tandoori Roti", price: 30, description: "Traditional clay oven bread", isVeg: true },
      { name: "Afghani Chicken", price: 320, description: "Creamy white chicken marinade", isVeg: false },
      { name: "Hariyali Kebab", price: 260, description: "Green mint & coriander marinated kebabs", isVeg: false },
    ],
  },
  // Street Food Junction
  {
    restaurant: "Street Food Junction",
    items: [
      { name: "Pani Puri", price: 60, description: "Crispy puris with tangy spiced water", isVeg: true },
      { name: "Vada Pav", price: 40, description: "Spicy potato fritter in bun", isVeg: true },
      { name: "Pav Bhaji", price: 120, description: "Spiced mashed veggies with buttered buns", isVeg: true },
      { name: "Samosa", price: 30, description: "Crispy pastry with spiced potato filling", isVeg: true },
      { name: "Aloo Tikki Chaat", price: 80, description: "Potato patty with yogurt & chutneys", isVeg: true },
      { name: "Dahi Puri", price: 70, description: "Puris topped with yogurt & sweet chutney", isVeg: true },
    ],
  },
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    // Clear existing data
    await Restaurant.deleteMany();
    await MenuItem.deleteMany();
    console.log("🗑️  Cleared old data");

    // Insert restaurants
    const createdRestaurants = await Restaurant.insertMany(restaurants);
    console.log(`✅ ${createdRestaurants.length} Restaurants seeded`);

    // Insert menu items for each restaurant
    const allMenuItems = [];
    createdRestaurants.forEach((restaurant, idx) => {
      const restaurantMenuData = menuItemsData.find(
        (m) => m.restaurant === restaurant.name
      );
      if (restaurantMenuData) {
        restaurantMenuData.items.forEach((item) => {
          allMenuItems.push({
            restaurantId: restaurant._id,
            ...item,
          });
        });
      }
    });

    await MenuItem.insertMany(allMenuItems);
    console.log(`✅ ${allMenuItems.length} Menu items seeded`);

    console.log("🎉 Database seeded successfully!");
    console.log(`📊 Total: ${createdRestaurants.length} restaurants, ${allMenuItems.length} items`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seedDB();
