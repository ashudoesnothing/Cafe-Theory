import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding Cup Theory database with demo cost & financial data...');

  // Clear existing data in dependency order (idempotent, repeatable demo seed)
  await prisma.favorite.deleteMany();
  await prisma.operatingExpense.deleteMany();
  await prisma.productIngredient.deleteMany();
  await prisma.ingredient.deleteMany();
  await prisma.orderStatusHistory.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.offer.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.customer.deleteMany();

  // 1. Seed Categories (8 categories)
  const categoriesData = [
    {
      name: 'Hot Coffee',
      slug: 'hot-coffee',
      description: 'Single-origin espresso, velvety lattes, and timeless hot brews.',
      sortOrder: 1,
    },
    {
      name: 'Cold Coffee',
      slug: 'cold-coffee',
      description: 'Slow-steeped cold brews, iced espressos, and blended frappes.',
      sortOrder: 2,
    },
    {
      name: 'Tea',
      slug: 'tea',
      description: 'Artisanal loose-leaf teas, spiced masala chai, and matcha.',
      sortOrder: 3,
    },
    {
      name: 'Refreshers',
      slug: 'refreshers',
      description: 'Vibrant fruit smoothies, sparkling coolers, and iced teas.',
      sortOrder: 4,
    },
    {
      name: 'Snacks',
      slug: 'snacks',
      description: 'Freshly baked croissants, fries, momos, muffins, and savoury bites.',
      sortOrder: 5,
    },
    {
      name: 'Sandwiches',
      slug: 'sandwiches',
      description: 'Toasted sourdoughs, wraps, and hearty café sandwiches.',
      sortOrder: 6,
    },
    {
      name: 'Desserts',
      slug: 'desserts',
      description: 'Indulgent brownies, cupcakes, tiramisu, cheesecakes, and affogatos.',
      sortOrder: 7,
    },
    {
      name: 'Combos',
      slug: 'combos',
      description: 'Curated café pairings at special combo pricing.',
      sortOrder: 8,
    },
  ];

  const categoryMap: Record<string, string> = {};
  for (const cat of categoriesData) {
    const created = await prisma.category.create({ data: cat });
    categoryMap[cat.slug] = created.id;
  }

  // 2. Seed Products (32 products, selling prices unchanged, simulated demo costPrice)
  const productsData = [
    {
      name: 'Mocha Delight',
      description: 'Rich double-shot espresso folded into dark Belgian chocolate and velvety steamed milk.',
      price: 229,
      costPrice: 74,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: 'Caffè Latte',
      description: 'Smooth house-blend espresso topped with silky steamed milk and delicate microfoam.',
      price: 199,
      costPrice: 62,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: 'Espresso',
      description: 'Bold single-origin Arabica shot extracted with a dense, hazelnut crema.',
      price: 149,
      costPrice: 44,
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Cappuccino',
      description: 'Classic Italian balance of rich espresso, steamed milk, and thick airy foam.',
      price: 189,
      costPrice: 56,
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Classic Cappuccino',
      description: 'Rich espresso topped with perfectly steamed milk and a layer of velvety foam.',
      price: 119,
      costPrice: 35,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Flat White',
      description: 'Double ristretto espresso layered under glossy, textured microfoam.',
      price: 209,
      costPrice: 64,
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Iced Americano',
      description: 'Chilled double-shot espresso poured over crystal ice and filtered cold water.',
      price: 189,
      costPrice: 52,
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'cold-coffee',
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: 'Cold Brew',
      description: 'Slow-steeped for 20 hours for a remarkably smooth, naturally sweet chocolatey finish.',
      price: 219,
      costPrice: 64,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'cold-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Iced Caramel Latte',
      description: 'A refreshing blend of chilled espresso, creamy milk, and rich caramel syrup.',
      price: 149,
      costPrice: 48,
      image: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'cold-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Classic Frappe',
      description: 'Creamy blended iced coffee topped with whipped cream and cocoa dust.',
      price: 249,
      costPrice: 82,
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'cold-coffee',
      isAvailable: false,
      isFeatured: false,
    },
    {
      name: 'Masala Chai',
      description: 'Assam black tea simmered with crushed cardamom, ginger, cinnamon, and whole milk.',
      price: 99,
      costPrice: 28,
      image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'tea',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Matcha Latte',
      description: 'Ceremonial-grade Uji matcha whisked with creamy steamed milk.',
      price: 229,
      costPrice: 82,
      image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'tea',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Earl Grey',
      description: 'Fragrant black tea infused with natural cold-pressed bergamot oil.',
      price: 149,
      costPrice: 42,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'tea',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Peach Mint Fizz',
      description: 'Sparkling white peach cooler muddled with fresh garden mint and lime.',
      price: 179,
      costPrice: 54,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'refreshers',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Mango Smoothie',
      description: 'Alphonso mango puree blended with chilled Greek yogurt and honey.',
      price: 199,
      costPrice: 68,
      image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'refreshers',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Lemon Iced Tea',
      description: 'Freshly brewed black tea shaken with zesty lemon juice over ice.',
      price: 149,
      costPrice: 40,
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'refreshers',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Strawberry Milkshake',
      description: 'A smooth and creamy milkshake blended with sweet strawberries for a fruity treat.',
      price: 129,
      costPrice: 43,
      image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'refreshers',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Chocolate Brownie',
      description: 'A soft, rich, and fudgy chocolate brownie topped with delicious chocolate sauce.',
      price: 99,
      costPrice: 34,
      image: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'desserts',
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: 'Classic French Fries',
      description: 'Crispy golden potato fries, lightly seasoned and served hot.',
      price: 89,
      costPrice: 29,
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'snacks',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Veg Cheese Momos',
      description: 'Delicious dumplings stuffed with a flavourful vegetable and cheese filling.',
      price: 109,
      costPrice: 42,
      image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'snacks',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Butter Croissant',
      description: 'Flaky, golden laminated French pastry baked fresh every morning.',
      price: 129,
      costPrice: 44,
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'snacks',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Blueberry Muffin',
      description: 'Tender vanilla crumb bursting with wild blueberries and cinnamon streusel.',
      price: 139,
      costPrice: 48,
      image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'snacks',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Grilled Paneer Sandwich',
      description: 'Smoky spiced paneer, bell peppers, and mint mayo pressed on artisan sourdough.',
      price: 199,
      costPrice: 74,
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'sandwiches',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Classic Club Sandwich',
      description: 'Triple-decker toasted brioche with herb chicken, cheddar, crisp lettuce, and tomato.',
      price: 249,
      costPrice: 92,
      image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'sandwiches',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Pesto Veggie Wrap',
      description: 'Chargrilled zucchini, sun-dried tomatoes, mozzarella, and basil pesto in a warm wrap.',
      price: 179,
      costPrice: 64,
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'sandwiches',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Classic Tiramisu',
      description: 'Espresso-soaked savoiardi layered with whipped mascarpone and dark cocoa.',
      price: 279,
      costPrice: 102,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'desserts',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Baked Cheesecake',
      description: 'Creamy New York style cheesecake topped with tangy berry compote.',
      price: 259,
      costPrice: 94,
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'desserts',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Affogato',
      description: 'Velvety Madagascar vanilla gelato drowned in a hot shot of single-origin espresso.',
      price: 199,
      costPrice: 68,
      image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'desserts',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Red Velvet Cupcake',
      description: 'A soft and fluffy red velvet cupcake finished with smooth cream cheese frosting.',
      price: 89,
      costPrice: 31,
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'desserts',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Morning Kickstart Combo',
      description: 'Double Espresso paired with a warm, flaky Butter Croissant.',
      price: 229,
      costPrice: 88,
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'combos',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Chill & Munch Combo',
      description: '20-hour Cold Brew paired with our signature Chocolate Brownie.',
      price: 299,
      costPrice: 98,
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'combos',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'High Tea Special',
      description: 'Steaming Masala Chai + Grilled Paneer Sandwich + Blueberry Muffin.',
      price: 369,
      costPrice: 148,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'combos',
      isAvailable: true,
      isFeatured: false,
    },
  ];

  const productMap: Record<string, { id: string; price: number; costPrice: number }> = {};
  for (const prod of productsData) {
    const { categorySlug, ...rest } = prod;
    const created = await prisma.product.create({
      data: {
        ...rest,
        isDemoCost: true,
        categoryId: categoryMap[categorySlug],
      },
    });
    productMap[prod.name] = {
      id: created.id,
      price: created.price,
      costPrice: prod.costPrice,
    };
  }

  // 3. Seed Promotional Offers
  await prisma.offer.createMany({
    data: [
      {
        name: 'Morning Kickstart',
        description: 'Single-origin Espresso + warm French Butter Croissant to power your morning.',
        originalPrice: 278,
        discountedPrice: 229,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80',
        isActive: true,
        productId: productMap['Morning Kickstart Combo'].id,
      },
      {
        name: 'Chill & Munch Deal',
        description: '20-hour Cold Brew + fudgy Dark Chocolate Brownie at an unbeatable combo price.',
        originalPrice: 368,
        discountedPrice: 299,
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80',
        isActive: true,
        productId: productMap['Chill & Munch Combo'].id,
      },
      {
        name: 'High Tea Special',
        description: 'Spiced Masala Chai + Grilled Paneer Sandwich + Blueberry Muffin.',
        originalPrice: 437,
        discountedPrice: 369,
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=80',
        isActive: true,
        productId: productMap['High Tea Special'].id,
      },
    ],
  });

  // 4. Seed 16 Reference Ingredients with Simulated Purchase Costs
  const ingredientsData = [
    { name: 'Coffee Beans', unit: 'kg', purchaseCost: 900, availableQty: 3.5, minStockLevel: 5, dailyUsage: 1.8 },
    { name: 'Milk', unit: 'litre', purchaseCost: 68, availableQty: 9, minStockLevel: 15, dailyUsage: 7.5 },
    { name: 'Sugar', unit: 'kg', purchaseCost: 48, availableQty: 12, minStockLevel: 5, dailyUsage: 1.2 },
    { name: 'Caramel Syrup', unit: 'litre', purchaseCost: 350, availableQty: 1.2, minStockLevel: 2, dailyUsage: 0.5 },
    { name: 'Strawberry Pulp', unit: 'kg', purchaseCost: 220, availableQty: 4.0, minStockLevel: 2.5, dailyUsage: 0.8 },
    { name: 'Chocolate Syrup', unit: 'litre', purchaseCost: 280, availableQty: 3.5, minStockLevel: 2, dailyUsage: 0.6 },
    { name: 'Cocoa Powder', unit: 'kg', purchaseCost: 450, availableQty: 2.5, minStockLevel: 1.5, dailyUsage: 0.4 },
    { name: 'All-purpose Flour', unit: 'kg', purchaseCost: 48, availableQty: 18, minStockLevel: 8, dailyUsage: 2.0 },
    { name: 'Butter', unit: 'kg', purchaseCost: 520, availableQty: 4.5, minStockLevel: 3, dailyUsage: 0.9 },
    { name: 'Cream Cheese', unit: 'kg', purchaseCost: 380, availableQty: 3.2, minStockLevel: 2, dailyUsage: 0.6 },
    { name: 'Potatoes', unit: 'kg', purchaseCost: 35, availableQty: 22, minStockLevel: 10, dailyUsage: 4.0 },
    { name: 'Cooking Oil', unit: 'litre', purchaseCost: 145, availableQty: 14, minStockLevel: 6, dailyUsage: 2.0 },
    { name: 'Cheese', unit: 'kg', purchaseCost: 420, availableQty: 3.0, minStockLevel: 2.5, dailyUsage: 0.8 },
    { name: 'Momos Filling', unit: 'kg', purchaseCost: 180, availableQty: 2.2, minStockLevel: 4, dailyUsage: 1.5 },
    { name: 'Packaging Cups', unit: 'piece', purchaseCost: 3, availableQty: 180, minStockLevel: 200, dailyUsage: 65 },
    { name: 'Paper Bags', unit: 'piece', purchaseCost: 4, availableQty: 240, minStockLevel: 150, dailyUsage: 45 },
  ];

  const ingMap: Record<string, string> = {};
  for (const ing of ingredientsData) {
    const created = await prisma.ingredient.create({
      data: { ...ing, isDemoData: true },
    });
    ingMap[ing.name] = created.id;
  }

  // 5. Seed Recipe Mappings (reconciled to product costPrice)
  const recipes: Array<[string, string, number, string]> = [
    // Iced Caramel Latte (₹48.00)
    ['Iced Caramel Latte', 'Coffee Beans', 0.024, '24 g'],
    ['Iced Caramel Latte', 'Milk', 0.2, '200 ml'],
    ['Iced Caramel Latte', 'Caramel Syrup', 0.028, '28 ml'],
    ['Iced Caramel Latte', 'Packaging Cups', 1, '1 cup'],
    // Strawberry Milkshake (₹42.96 ≈ ₹43)
    ['Strawberry Milkshake', 'Milk', 0.25, '250 ml'],
    ['Strawberry Milkshake', 'Strawberry Pulp', 0.1, '100 g'],
    ['Strawberry Milkshake', 'Sugar', 0.02, '20 g'],
    ['Strawberry Milkshake', 'Packaging Cups', 1, '1 cup'],
    // Classic Cappuccino (₹34.94 ≈ ₹35)
    ['Classic Cappuccino', 'Coffee Beans', 0.02, '20 g'],
    ['Classic Cappuccino', 'Milk', 0.205, '205 ml'],
    ['Classic Cappuccino', 'Packaging Cups', 1, '1 cup'],
    // Classic French Fries (₹28.99 ≈ ₹29)
    ['Classic French Fries', 'Potatoes', 0.25, '250 g'],
    ['Classic French Fries', 'Cooking Oil', 0.112, '112 ml'],
    ['Classic French Fries', 'Paper Bags', 1, '1 bag'],
    // Veg Cheese Momos (₹41.80 ≈ ₹42)
    ['Veg Cheese Momos', 'Momos Filling', 0.14, '140 g'],
    ['Veg Cheese Momos', 'Cheese', 0.03, '30 g'],
    ['Veg Cheese Momos', 'Paper Bags', 1, '1 bag'],
    // Chocolate Brownie (₹34.08 ≈ ₹34)
    ['Chocolate Brownie', 'All-purpose Flour', 0.04, '40 g'],
    ['Chocolate Brownie', 'Butter', 0.025, '25 g'],
    ['Chocolate Brownie', 'Cocoa Powder', 0.02, '20 g'],
    ['Chocolate Brownie', 'Chocolate Syrup', 0.022, '22 ml'],
    ['Chocolate Brownie', 'Paper Bags', 1, '1 bag'],
    // Red Velvet Cupcake (₹31.06 ≈ ₹31)
    ['Red Velvet Cupcake', 'All-purpose Flour', 0.04, '40 g'],
    ['Red Velvet Cupcake', 'Butter', 0.02, '20 g'],
    ['Red Velvet Cupcake', 'Cream Cheese', 0.035, '35 g'],
    ['Red Velvet Cupcake', 'Sugar', 0.03, '30 g'],
    ['Red Velvet Cupcake', 'Paper Bags', 1, '1 bag'],
  ];

  for (const [prodName, ingName, quantity, displayQty] of recipes) {
    await prisma.productIngredient.create({
      data: {
        productId: productMap[prodName].id,
        ingredientId: ingMap[ingName],
        quantity,
        displayQty,
      },
    });
  }

  // 6. Seed Demo Customers & Demo Admin
  const passwordHash = await bcrypt.hash('CupTheory123!', 12);
  const adminHash = await bcrypt.hash('AdminTheory123!', 12);
  await prisma.customer.create({
    data: {
      name: 'Café Administrator',
      email: 'admin@cuptheory.com',
      passwordHash: adminHash,
      role: 'admin',
      phone: '+91 98000 00001',
    },
  });
  const demoCustomer = await prisma.customer.create({
    data: {
      name: 'Coffee Lover',
      email: 'demo@cuptheory.com',
      passwordHash,
      phone: '+91 98765 43210',
    },
  });
  const aarav = await prisma.customer.create({
    data: {
      name: 'Aarav Mehta',
      email: 'aarav@cuptheory.com',
      passwordHash,
      phone: '+91 98111 22334',
    },
  });
  const priya = await prisma.customer.create({
    data: {
      name: 'Priya Nair',
      email: 'priya@cuptheory.com',
      passwordHash,
      phone: '+91 98222 33445',
    },
  });

  // 7. Seed 60 Orders across 90 days with unitCost & costSubtotal snapshots
  const customers = [demoCustomer, aarav, priya];
  const orderBlueprints: Array<{
    daysAgo: number;
    hour: number;
    customerIdx: number;
    orderType: 'dine-in' | 'takeaway';
    paymentMethod: 'upi' | 'card' | 'cash';
    paymentStatus: 'paid' | 'pending';
    status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
    items: Array<[string, number]>;
  }> = [
    // Days 31-89 (historical baseline across 90 days)
    { daysAgo: 88, hour: 10, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 2], ['Chocolate Brownie', 2]] },
    { daysAgo: 85, hour: 14, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Iced Caramel Latte', 2], ['Classic French Fries', 2]] },
    { daysAgo: 82, hour: 18, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Classic Cappuccino', 2], ['Veg Cheese Momos', 2]] },
    { daysAgo: 79, hour: 11, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'cash', paymentStatus: 'paid', status: 'completed', items: [['Caffè Latte', 2], ['Red Velvet Cupcake', 2]] },
    { daysAgo: 76, hour: 16, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Strawberry Milkshake', 2], ['Classic French Fries', 1]] },
    { daysAgo: 73, hour: 9, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Morning Kickstart Combo', 2], ['Espresso', 2]] },
    { daysAgo: 70, hour: 19, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['High Tea Special', 1], ['Classic Tiramisu', 1]] },
    { daysAgo: 67, hour: 12, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Iced Americano', 2], ['Grilled Paneer Sandwich', 2]] },
    { daysAgo: 64, hour: 17, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Cold Brew', 2], ['Chocolate Brownie', 2]] },
    { daysAgo: 61, hour: 15, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Matcha Latte', 2], ['Baked Cheesecake', 1]] },
    { daysAgo: 58, hour: 10, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'cash', paymentStatus: 'paid', status: 'completed', items: [['Classic Cappuccino', 3], ['Butter Croissant', 2]] },
    { daysAgo: 55, hour: 18, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Veg Cheese Momos', 3], ['Lemon Iced Tea', 2]] },
    { daysAgo: 52, hour: 13, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Classic Club Sandwich', 2], ['Iced Caramel Latte', 2]] },
    { daysAgo: 49, hour: 16, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mango Smoothie', 2], ['Red Velvet Cupcake', 2]] },
    { daysAgo: 46, hour: 11, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 3], ['Chocolate Brownie', 2]] },
    { daysAgo: 43, hour: 20, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Chill & Munch Combo', 2]] },
    { daysAgo: 40, hour: 9, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Flat White', 2], ['Classic French Fries', 2]] },
    { daysAgo: 37, hour: 17, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Strawberry Milkshake', 3], ['Veg Cheese Momos', 2]] },
    { daysAgo: 34, hour: 12, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'cash', paymentStatus: 'paid', status: 'completed', items: [['Caffè Latte', 2], ['Pesto Veggie Wrap', 2]] },
    { daysAgo: 32, hour: 18, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Iced Caramel Latte', 3], ['Chocolate Brownie', 2]] },

    // Last 30 days (rich daily & hourly spread)
    { daysAgo: 29, hour: 10, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Classic Cappuccino', 2], ['Red Velvet Cupcake', 2]] },
    { daysAgo: 28, hour: 9, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 2], ['Butter Croissant', 1]] },
    { daysAgo: 27, hour: 15, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Strawberry Milkshake', 2], ['Classic French Fries', 2]] },
    { daysAgo: 26, hour: 11, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Caffè Latte', 2], ['Chocolate Brownie', 2]] },
    { daysAgo: 25, hour: 17, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Veg Cheese Momos', 2], ['Iced Caramel Latte', 2]] },
    { daysAgo: 24, hour: 16, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Iced Americano', 2], ['Grilled Paneer Sandwich', 1]] },
    { daysAgo: 23, hour: 19, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['High Tea Special', 2]] },
    { daysAgo: 22, hour: 10, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'cash', paymentStatus: 'paid', status: 'completed', items: [['Espresso', 2], ['Butter Croissant', 2]] },
    { daysAgo: 21, hour: 14, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Classic Club Sandwich', 2], ['Lemon Iced Tea', 2]] },
    { daysAgo: 20, hour: 17, customerIdx: 1, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Cold Brew', 2], ['Classic Tiramisu', 1]] },
    { daysAgo: 19, hour: 13, customerIdx: 2, orderType: 'takeaway', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Classic Club Sandwich', 1], ['Lemon Iced Tea', 2]] },
    { daysAgo: 18, hour: 18, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 2], ['Red Velvet Cupcake', 2]] },
    { daysAgo: 17, hour: 19, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 2], ['Baked Cheesecake', 1]] },
    { daysAgo: 16, hour: 8, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Morning Kickstart Combo', 2], ['Classic Cappuccino', 2]] },
    { daysAgo: 15, hour: 16, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Classic French Fries', 3], ['Strawberry Milkshake', 2]] },
    { daysAgo: 14, hour: 15, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Matcha Latte', 2], ['Blueberry Muffin', 2]] },
    { daysAgo: 13, hour: 18, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Chill & Munch Combo', 2], ['Cappuccino', 1]] },
    { daysAgo: 12, hour: 10, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'cash', paymentStatus: 'paid', status: 'completed', items: [['Caffè Latte', 2], ['Chocolate Brownie', 2]] },
    { daysAgo: 11, hour: 20, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'cancelled', items: [['Affogato', 1]] },
    { daysAgo: 10, hour: 12, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Iced Caramel Latte', 3], ['Pesto Veggie Wrap', 2]] },
    { daysAgo: 9, hour: 17, customerIdx: 1, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['High Tea Special', 2], ['Masala Chai', 2]] },
    { daysAgo: 8, hour: 9, customerIdx: 2, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Flat White', 2], ['Butter Croissant', 2]] },
    { daysAgo: 7, hour: 14, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Iced Americano', 2], ['Chocolate Brownie', 2]] },
    { daysAgo: 6, hour: 18, customerIdx: 1, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 2], ['Classic Tiramisu', 1]] },
    { daysAgo: 5, hour: 11, customerIdx: 2, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Cold Brew', 2], ['Grilled Paneer Sandwich', 2]] },
    { daysAgo: 4, hour: 16, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'cash', paymentStatus: 'paid', status: 'completed', items: [['Caffè Latte', 2], ['Peach Mint Fizz', 2]] },
    { daysAgo: 3, hour: 10, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Espresso', 2], ['Mocha Delight', 2], ['Chocolate Brownie', 2]] },
    { daysAgo: 2, hour: 17, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Mango Smoothie', 2], ['Classic Club Sandwich', 2]] },
    { daysAgo: 1, hour: 11, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Caffè Latte', 2], ['Chocolate Brownie', 2], ['Veg Cheese Momos', 2]] },
    { daysAgo: 1, hour: 19, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Iced Americano', 2], ['Baked Cheesecake', 1], ['Classic French Fries', 2]] },
    { daysAgo: 0, hour: 9, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 2], ['Butter Croissant', 2]] },
    { daysAgo: 0, hour: 12, customerIdx: 0, orderType: 'takeaway', paymentMethod: 'card', paymentStatus: 'paid', status: 'ready', items: [['Cold Brew', 2], ['Grilled Paneer Sandwich', 2]] },
    { daysAgo: 0, hour: 14, customerIdx: 1, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'pending', status: 'preparing', items: [['Caffè Latte', 2], ['Blueberry Muffin', 2]] },
    { daysAgo: 0, hour: 16, customerIdx: 2, orderType: 'takeaway', paymentMethod: 'cash', paymentStatus: 'pending', status: 'confirmed', items: [['Iced Caramel Latte', 2], ['Chocolate Brownie', 2]] },
    { daysAgo: 0, hour: 18, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'pending', status: 'pending', items: [['Mocha Delight', 2], ['Classic Tiramisu', 1]] },
  ];

  const now = new Date();
  for (let i = 0; i < orderBlueprints.length; i++) {
    const bp = orderBlueprints[i];
    const cust = customers[bp.customerIdx];
    const createdAt = new Date(now);
    createdAt.setDate(createdAt.getDate() - bp.daysAgo);
    createdAt.setHours(bp.hour, (i * 11) % 55, 0, 0);
    if (createdAt > now) {
      createdAt.setTime(now.getTime() - (orderBlueprints.length - i) * 600_000);
    }

    const orderItems = bp.items.map(([name, qty]) => {
      const prod = productMap[name];
      const subtotal = Math.round(prod.price * qty * 100) / 100;
      const costSubtotal = Math.round(prod.costPrice * qty * 100) / 100;
      return {
        productId: prod.id,
        productName: name,
        unitPrice: prod.price,
        unitCost: prod.costPrice,
        quantity: qty,
        subtotal,
        costSubtotal,
      };
    });

    const subtotal = Math.round(
      orderItems.reduce((s, item) => s + item.subtotal, 0) * 100
    ) / 100;
    const tax = Math.round(subtotal * 0.05 * 100) / 100;
    const total = Math.round((subtotal + tax) * 100) / 100;

    await prisma.order.create({
      data: {
        orderNumber: `CT-${100101 + i}`,
        customerId: cust.id,
        subtotal,
        tax,
        total,
        orderType: bp.orderType,
        paymentMethod: bp.paymentMethod,
        paymentStatus: bp.paymentStatus,
        status: bp.status,
        customerName: cust.name,
        customerEmail: cust.email,
        customerPhone: cust.phone,
        createdAt,
        updatedAt: createdAt,
        items: { create: orderItems },
        statusHistory: {
          create: [
            {
              status: bp.status,
              note: `Order ${bp.status} (${bp.orderType})`,
              createdAt,
            },
          ],
        },
      },
    });
  }

  // 8. Seed 90 Days of Prorated Operating Expenses (₹73,000/month total)
  const monthlyExpenses: Array<[string, number]> = [
    ['Shop Rent', 25000],
    ['Employee Salaries', 35000],
    ['Electricity', 5000],
    ['Internet', 1000],
    ['Cleaning & Maintenance', 2000],
    ['Marketing', 3000],
    ['Miscellaneous', 2000],
  ];

  const expenseRows: Array<{
    category: string;
    amount: number;
    expenseDate: Date;
    periodMonth: string;
    note: string;
    isDemoData: boolean;
  }> = [];

  for (let d = 0; d < 90; d++) {
    const day = new Date(now);
    day.setDate(day.getDate() - d);
    day.setHours(12, 0, 0, 0);

    const daysInMonth = new Date(
      day.getFullYear(),
      day.getMonth() + 1,
      0
    ).getDate();
    const periodMonth = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}`;

    for (const [category, monthlyAmount] of monthlyExpenses) {
      expenseRows.push({
        category,
        amount: Math.round((monthlyAmount / daysInMonth) * 100) / 100,
        expenseDate: new Date(day),
        periodMonth,
        note: `Simulated daily allocation of ₹${monthlyAmount.toLocaleString('en-IN')}/mo`,
        isDemoData: true,
      });
    }
  }

  await prisma.operatingExpense.createMany({ data: expenseRows });

  console.log(
    `✅ Seeded 8 categories, ${productsData.length} products (with demo costs), 16 ingredients, ${recipes.length} recipe mappings, ${orderBlueprints.length} orders (90 days), and ${expenseRows.length} prorated operating expense records.`
  );
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
