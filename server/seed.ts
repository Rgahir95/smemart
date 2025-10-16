import { db } from "./db";
import { categories, products } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Create categories
  const categoriesData = [
    {
      name: "Electronics",
      slug: "electronics",
      description: "Latest gadgets and electronic devices",
      imageUrl: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400",
    },
    {
      name: "Fashion",
      slug: "fashion",
      description: "Trending fashion and accessories",
      imageUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400",
    },
    {
      name: "Home & Living",
      slug: "home-living",
      description: "Home decor and essentials",
      imageUrl: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400",
    },
    {
      name: "Sports & Fitness",
      slug: "sports-fitness",
      description: "Sports equipment and fitness gear",
      imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
    },
  ];

  const insertedCategories = await db.insert(categories).values(categoriesData).returning();
  console.log(`✓ Created ${insertedCategories.length} categories`);

  // Get category IDs
  const electronicsId = insertedCategories.find(c => c.slug === "electronics")!.id;
  const fashionId = insertedCategories.find(c => c.slug === "fashion")!.id;
  const homeId = insertedCategories.find(c => c.slug === "home-living")!.id;
  const sportsId = insertedCategories.find(c => c.slug === "sports-fitness")!.id;

  // Create sample products
  const productsData = [
    // Electronics
    {
      name: "Wireless Bluetooth Headphones",
      slug: "wireless-bluetooth-headphones",
      description: "Premium noise-cancelling wireless headphones with 30-hour battery life",
      price: "4999.00",
      categoryId: electronicsId,
      brand: "AudioPro",
      stock: 50,
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      featured: true,
    },
    {
      name: "Smart Watch Series 5",
      slug: "smart-watch-series-5",
      description: "Track your fitness and stay connected with this advanced smartwatch",
      price: "12999.00",
      categoryId: electronicsId,
      brand: "TechFit",
      stock: 30,
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      featured: true,
    },
    {
      name: "Laptop Stand Aluminum",
      slug: "laptop-stand-aluminum",
      description: "Ergonomic aluminum laptop stand for better posture",
      price: "1999.00",
      categoryId: electronicsId,
      brand: "ErgoTech",
      stock: 100,
      imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
    },
    {
      name: "Wireless Gaming Mouse",
      slug: "wireless-gaming-mouse",
      description: "High-precision gaming mouse with RGB lighting",
      price: "2499.00",
      categoryId: electronicsId,
      brand: "GamePro",
      stock: 75,
      imageUrl: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
    },
    // Fashion
    {
      name: "Premium Leather Wallet",
      slug: "premium-leather-wallet",
      description: "Handcrafted genuine leather wallet with RFID protection",
      price: "1499.00",
      categoryId: fashionId,
      brand: "LeatherCraft",
      stock: 60,
      imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
    },
    {
      name: "Designer Sunglasses",
      slug: "designer-sunglasses",
      description: "UV protection polarized sunglasses",
      price: "2999.00",
      categoryId: fashionId,
      brand: "StyleVision",
      stock: 45,
      imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
      featured: true,
    },
    {
      name: "Canvas Backpack",
      slug: "canvas-backpack",
      description: "Durable canvas backpack for daily use",
      price: "1799.00",
      categoryId: fashionId,
      brand: "UrbanCarry",
      stock: 80,
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    },
    // Home & Living
    {
      name: "Aromatherapy Diffuser",
      slug: "aromatherapy-diffuser",
      description: "Ultrasonic essential oil diffuser with LED lights",
      price: "1299.00",
      categoryId: homeId,
      brand: "HomeScent",
      stock: 90,
      imageUrl: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
    },
    {
      name: "Smart LED Bulb Set",
      slug: "smart-led-bulb-set",
      description: "WiFi-enabled color-changing LED bulbs (4 pack)",
      price: "2499.00",
      categoryId: homeId,
      brand: "SmartHome",
      stock: 120,
      imageUrl: "https://images.unsplash.com/photo-1550985543-49bee3167284?w=500",
    },
    {
      name: "Coffee Maker Premium",
      slug: "coffee-maker-premium",
      description: "Programmable coffee maker with thermal carafe",
      price: "5999.00",
      categoryId: homeId,
      brand: "BrewMaster",
      stock: 40,
      imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500",
      featured: true,
    },
    // Sports & Fitness
    {
      name: "Yoga Mat Pro",
      slug: "yoga-mat-pro",
      description: "Non-slip premium yoga mat with carrying strap",
      price: "1599.00",
      categoryId: sportsId,
      brand: "FitFlow",
      stock: 85,
      imageUrl: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
    },
    {
      name: "Resistance Bands Set",
      slug: "resistance-bands-set",
      description: "5-piece resistance band set with door anchor",
      price: "999.00",
      categoryId: sportsId,
      brand: "FitGear",
      stock: 150,
      imageUrl: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500",
    },
    {
      name: "Water Bottle Insulated",
      slug: "water-bottle-insulated",
      description: "Stainless steel insulated water bottle 1L",
      price: "799.00",
      categoryId: sportsId,
      brand: "HydroStay",
      stock: 200,
      imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    },
  ];

  const insertedProducts = await db.insert(products).values(productsData).returning();
  console.log(`✓ Created ${insertedProducts.length} products`);

  console.log("Seeding completed!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});
