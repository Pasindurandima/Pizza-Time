require('dotenv').config();
const mongoose = require('mongoose');
const Pizza = require('./models/Pizza');
const connectDB = require('./config/db');

const samplePizzas = [
  {
    name: "Margherita Classic",
    description: "Fresh mozzarella, tomato sauce, basil leaves",
    price: "$12.99",
    category: "Classic",
    image: "pizza1.jpeg",
    rating: 4.8,
    ingredients: ["Mozzarella", "Tomato Sauce", "Fresh Basil", "Olive Oil"],
    available: true,
    featured: true
  },
  {
    name: "Pepperoni Supreme",
    description: "Premium pepperoni, mozzarella, signature sauce",
    price: "$15.99",
    category: "Meat Lovers",
    image: "pizza2.jpeg",
    rating: 4.9,
    ingredients: ["Pepperoni", "Mozzarella", "Tomato Sauce", "Italian Herbs"],
    available: true,
    featured: true
  },
  {
    name: "Veggie Delight",
    description: "Bell peppers, mushrooms, olives, onions",
    price: "$14.99",
    category: "Vegetarian",
    image: "pizza3.jpg",
    rating: 4.7,
    ingredients: ["Bell Peppers", "Mushrooms", "Black Olives", "Red Onions", "Mozzarella"],
    available: true,
    featured: true
  },
  {
    name: "Veggie Supreme",
    description: "Bell peppers, mushrooms, olives, onions, artichokes",
    price: "$16.99",
    category: "Vegetarian",
    image: "hero1.jpeg",
    rating: 4.7,
    ingredients: ["Bell Peppers", "Mushrooms", "Olives", "Onions", "Artichokes", "Mozzarella"],
    available: true,
    featured: false
  },
  {
    name: "Margherita Deluxe",
    description: "Double mozzarella, tomato sauce, fresh basil",
    price: "$15.99",
    category: "Classic",
    image: "hero2.jpeg",
    rating: 4.8,
    ingredients: ["Double Mozzarella", "Tomato Sauce", "Fresh Basil", "Extra Virgin Olive Oil"],
    available: true,
    featured: false
  },
  {
    name: "Garden Fresh",
    description: "Bell peppers, mushrooms, olives, onions, spinach",
    price: "$15.99",
    category: "Vegetarian",
    image: "hero3.jpeg",
    rating: 4.6,
    ingredients: ["Bell Peppers", "Mushrooms", "Olives", "Onions", "Spinach", "Mozzarella"],
    available: true,
    featured: false
  },
  {
    name: "Meat Lovers Special",
    description: "Pepperoni, sausage, ham, bacon, ground beef",
    price: "$19.99",
    category: "Meat Lovers",
    image: "category4.jpeg",
    rating: 4.9,
    ingredients: ["Pepperoni", "Italian Sausage", "Ham", "Bacon", "Ground Beef", "Mozzarella"],
    available: true,
    featured: true
  },
  {
    name: "Hawaiian Paradise",
    description: "Ham, pineapple, mozzarella, tomato sauce",
    price: "$16.99",
    category: "Specialty",
    image: "category1.jpeg",
    rating: 4.5,
    ingredients: ["Ham", "Pineapple", "Mozzarella", "Tomato Sauce"],
    available: true,
    featured: false
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    
    // Clear existing pizzas
    await Pizza.deleteMany({});
    console.log('Cleared existing pizzas');
    
    // Insert sample pizzas
    const createdPizzas = await Pizza.insertMany(samplePizzas);
    console.log(`Created ${createdPizzas.length} sample pizzas`);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();