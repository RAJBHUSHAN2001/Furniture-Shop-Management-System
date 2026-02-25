const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const sampleProducts = [
  {
    name: "Modern Luxury Sofa",
    price: 1299.99,
    category: "Sofas",
    description: "Elegant modern sofa with premium fabric upholstery, perfect for contemporary living rooms. Features deep seats and high-density foam cushions.",
    image: "/uploads/sofa1.jpg",
    stock: 15,
    rating: 4.5,
    reviews: 23
  },
  {
    name: "Classic Leather Recliner",
    price: 899.99,
    category: "Chairs",
    description: "Premium leather recliner with smooth reclining mechanism and plush cushioning. Ultimate comfort for your relaxation time.",
    image: "/uploads/recliner1.jpg",
    stock: 8,
    rating: 4.7,
    reviews: 18
  },
  {
    name: "Oak Wood Dining Table",
    price: 1599.99,
    category: "Tables",
    description: "Solid oak wood dining table seating 6 people. Beautiful natural finish with sturdy construction for family gatherings.",
    image: "/uploads/dining-table1.jpg",
    stock: 5,
    rating: 4.8,
    reviews: 31
  },
  {
    name: "Velvet Accent Chair",
    price: 449.99,
    category: "Chairs",
    description: "Stylish velvet accent chair with gold-finished legs. Perfect addition to bedrooms or living rooms for a touch of elegance.",
    image: "/uploads/accent-chair1.jpg",
    stock: 20,
    rating: 4.3,
    reviews: 12
  },
  {
    name: "Industrial Coffee Table",
    price: 599.99,
    category: "Tables",
    description: "Industrial-style coffee table with metal frame and reclaimed wood top. Perfect for modern loft or urban apartments.",
    image: "/uploads/coffee-table1.jpg",
    stock: 12,
    rating: 4.6,
    reviews: 27
  },
  {
    name: "Sectional Sofa with Chaise",
    price: 1899.99,
    category: "Sofas",
    description: "Spacious L-shaped sectional sofa with built-in chaise lounge. Ideal for large families and entertaining guests.",
    image: "/uploads/sectional1.jpg",
    stock: 6,
    rating: 4.9,
    reviews: 45
  },
  {
    name: "Executive Office Chair",
    price: 799.99,
    category: "Chairs",
    description: "Ergonomic executive office chair with lumbar support and adjustable height. Premium mesh and leather combination.",
    image: "/uploads/office-chair1.jpg",
    stock: 18,
    rating: 4.4,
    reviews: 22
  },
  {
    name: "Marble Top Console Table",
    price: 899.99,
    category: "Tables",
    description: "Luxury console table with genuine marble top and stainless steel legs. Perfect entryway statement piece.",
    image: "/uploads/console1.jpg",
    stock: 4,
    rating: 4.7,
    reviews: 15
  },
  {
    name: "Scandinavian Bed Frame",
    price: 1199.99,
    category: "Bedroom",
    description: "Minimalist Scandinavian-style bed frame with solid wood construction. Includes headboard with built-in nightstands.",
    image: "/uploads/bed1.jpg",
    stock: 9,
    rating: 4.8,
    reviews: 38
  },
  {
    name: "Wardrobe with Sliding Doors",
    price: 1399.99,
    category: "Bedroom",
    description: "Modern wardrobe with sliding mirror doors and ample storage space. Features adjustable shelves and hanging rods.",
    image: "/uploads/wardrobe1.jpg",
    stock: 7,
    rating: 4.5,
    reviews: 19
  },
  {
    name: "Tufted Chesterfield Sofa",
    price: 1699.99,
    category: "Sofas",
    description: "Classic Chesterfield sofa with deep button tufting and rich leather upholstery. Timeless elegance for traditional homes.",
    image: "/uploads/chesterfield1.jpg",
    stock: 3,
    rating: 4.9,
    reviews: 52
  },
  {
    name: "Glass Top Dining Set",
    price: 2199.99,
    category: "Tables",
    description: "Complete dining set with glass top table and 6 matching chairs. Modern design with chrome accents.",
    image: "/uploads/dining-set1.jpg",
    stock: 2,
    rating: 4.6,
    reviews: 28
  },
  {
    name: "Reading Floor Lamp",
    price: 299.99,
    category: "Lighting",
    description: "Adjustable arc floor lamp perfect for reading nooks. Minimalist design with warm LED lighting.",
    image: "/uploads/lamp1.jpg",
    stock: 25,
    rating: 4.2,
    reviews: 16
  },
  {
    name: "6-Drawer Dresser",
    price: 799.99,
    category: "Bedroom",
    description: "Spacious 6-drawer dresser with soft-close mechanisms and modern hardware. Perfect for master bedrooms.",
    image: "/uploads/dresser1.jpg",
    stock: 11,
    rating: 4.4,
    reviews: 21
  },
  {
    name: "Bar Stool Set (4pcs)",
    price: 599.99,
    category: "Chairs",
    description: "Set of 4 modern bar stools with back support and footrests. Perfect for kitchen islands or home bars.",
    image: "/uploads/bar-stools1.jpg",
    stock: 14,
    rating: 4.3,
    reviews: 24
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb+srv://clevindsilva0023:2002@cluster0.nuug6.mongodb.net/furnitureDB?retryWrites=true&w=majority");
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`Successfully inserted ${insertedProducts.length} products`);

    console.log('Sample products added:');
    insertedProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });

    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding products:', error);
    mongoose.connection.close();
  }
}

seedProducts();
