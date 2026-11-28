import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding Cup Theory database...');

  // Clear existing data in dependency order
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
      description: 'Freshly baked croissants, fudgy brownies, muffins, and cookies.',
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
      description: 'Indulgent cakes, tiramisu, cheesecakes, and affogatos.',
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

  // 2. Seed Products (27 products)
  const productsData = [
    {
      name: 'Mocha Delight',
      description: 'Rich double-shot espresso folded into dark Belgian chocolate and velvety steamed milk.',
      price: 229,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: 'Caffè Latte',
      description: 'Smooth house-blend espresso topped with silky steamed milk and delicate microfoam.',
      price: 199,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: 'Espresso',
      description: 'Bold single-origin Arabica shot extracted with a dense, hazelnut crema.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Cappuccino',
      description: 'Classic Italian balance of rich espresso, steamed milk, and thick airy foam.',
      price: 189,
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Classic Cappuccino',
      description: 'Rich espresso topped with perfectly steamed milk and a layer of velvety foam.',
      price: 119,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Flat White',
      description: 'Double ristretto espresso layered under glossy, textured microfoam.',
      price: 209,
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Iced Americano',
      description: 'Chilled double-shot espresso poured over crystal ice and filtered cold water.',
      price: 189,
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'cold-coffee',
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: 'Cold Brew',
      description: 'Slow-steeped for 20 hours for a remarkably smooth, naturally sweet chocolatey finish.',
      price: 219,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'cold-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Iced Caramel Latte',
      description: 'A refreshing blend of chilled espresso, creamy milk, and rich caramel syrup.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'cold-coffee',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Classic Frappe',
      description: 'Creamy blended iced coffee topped with whipped cream and cocoa dust.',
      price: 249,
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'cold-coffee',
      isAvailable: false,
      isFeatured: false,
    },
    {
      name: 'Masala Chai',
      description: 'Assam black tea simmered with crushed cardamom, ginger, cinnamon, and whole milk.',
      price: 99,
      image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'tea',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Matcha Latte',
      description: 'Ceremonial-grade Uji matcha whisked with creamy steamed milk.',
      price: 229,
      image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'tea',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Earl Grey',
      description: 'Fragrant black tea infused with natural cold-pressed bergamot oil.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'tea',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Peach Mint Fizz',
      description: 'Sparkling white peach cooler muddled with fresh garden mint and lime.',
      price: 179,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'refreshers',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Mango Smoothie',
      description: 'Alphonso mango puree blended with chilled Greek yogurt and honey.',
      price: 199,
      image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'refreshers',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Lemon Iced Tea',
      description: 'Freshly brewed black tea shaken with zesty lemon juice over ice.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'refreshers',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Strawberry Milkshake',
      description: 'A smooth and creamy milkshake blended with sweet strawberries for a fruity treat.',
      price: 129,
      image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'refreshers',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Chocolate Brownie',
      description: 'A soft, rich, and fudgy chocolate brownie topped with delicious chocolate sauce.',
      price: 99,
      image: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'desserts',
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: 'Classic French Fries',
      description: 'Crispy golden potato fries, lightly seasoned and served hot.',
      price: 89,
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'snacks',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Veg Cheese Momos',
      description: 'Delicious dumplings stuffed with a flavourful vegetable and cheese filling.',
      price: 109,
      image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'snacks',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Butter Croissant',
      description: 'Flaky, golden laminated French pastry baked fresh every morning.',
      price: 129,
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'snacks',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Blueberry Muffin',
      description: 'Tender vanilla crumb bursting with wild blueberries and cinnamon streusel.',
      price: 139,
      image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'snacks',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Grilled Paneer Sandwich',
      description: 'Smoky spiced paneer, bell peppers, and mint mayo pressed on artisan sourdough.',
      price: 199,
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'sandwiches',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Classic Club Sandwich',
      description: 'Triple-decker toasted brioche with herb chicken, cheddar, crisp lettuce, and tomato.',
      price: 249,
      image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'sandwiches',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Pesto Veggie Wrap',
      description: 'Chargrilled zucchini, sun-dried tomatoes, mozzarella, and basil pesto in a warm wrap.',
      price: 179,
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'sandwiches',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Classic Tiramisu',
      description: 'Espresso-soaked savoiardi layered with whipped mascarpone and dark cocoa.',
      price: 279,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'desserts',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Baked Cheesecake',
      description: 'Creamy New York style cheesecake topped with tangy berry compote.',
      price: 259,
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'desserts',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Affogato',
      description: 'Velvety Madagascar vanilla gelato drowned in a hot shot of single-origin espresso.',
      price: 199,
      image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'desserts',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Red Velvet Cupcake',
      description: 'A soft and fluffy red velvet cupcake finished with smooth cream cheese frosting.',
      price: 89,
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'desserts',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Morning Kickstart Combo',
      description: 'Double Espresso paired with a warm, flaky Butter Croissant.',
      price: 229,
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'combos',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'Chill & Munch Combo',
      description: '20-hour Cold Brew paired with our signature Chocolate Brownie.',
      price: 299,
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'combos',
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: 'High Tea Special',
      description: 'Steaming Masala Chai + Grilled Paneer Sandwich + Blueberry Muffin.',
      price: 369,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'combos',
      isAvailable: true,
      isFeatured: false,
    },
  ];

  const productMap: Record<string, { id: string; price: number }> = {};
  for (const prod of productsData) {
    const { categorySlug, ...rest } = prod;
    const created = await prisma.product.create({
      data: {
        ...rest,
        categoryId: categoryMap[categorySlug],
      },
    });
    productMap[prod.name] = { id: created.id, price: created.price };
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

  // 4. Seed Demo Customers
  const passwordHash = await bcrypt.hash('CupTheory123!', 12);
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

  // 5. Seed 28 Realistic Orders across the last 30 days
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
    { daysAgo: 28, hour: 9, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 2], ['Butter Croissant', 1]] },
    { daysAgo: 26, hour: 11, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Caffè Latte', 1], ['Chocolate Brownie', 1]] },
    { daysAgo: 24, hour: 16, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Iced Americano', 2], ['Grilled Paneer Sandwich', 1]] },
    { daysAgo: 22, hour: 10, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'cash', paymentStatus: 'paid', status: 'completed', items: [['Espresso', 2], ['Butter Croissant', 2]] },
    { daysAgo: 20, hour: 17, customerIdx: 1, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Cold Brew', 1], ['Classic Tiramisu', 1]] },
    { daysAgo: 19, hour: 13, customerIdx: 2, orderType: 'takeaway', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Classic Club Sandwich', 1], ['Lemon Iced Tea', 1]] },
    { daysAgo: 17, hour: 19, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 1], ['Baked Cheesecake', 1]] },
    { daysAgo: 16, hour: 8, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Morning Kickstart Combo', 2]] },
    { daysAgo: 14, hour: 15, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Matcha Latte', 1], ['Blueberry Muffin', 2]] },
    { daysAgo: 13, hour: 18, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Chill & Munch Combo', 1], ['Cappuccino', 1]] },
    { daysAgo: 12, hour: 10, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'cash', paymentStatus: 'paid', status: 'completed', items: [['Caffè Latte', 2], ['Chocolate Brownie', 2]] },
    { daysAgo: 11, hour: 20, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'cancelled', items: [['Affogato', 1]] },
    { daysAgo: 10, hour: 12, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Iced Caramel Latte', 2], ['Pesto Veggie Wrap', 1]] },
    { daysAgo: 9, hour: 17, customerIdx: 1, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['High Tea Special', 1], ['Masala Chai', 1]] },
    { daysAgo: 8, hour: 9, customerIdx: 2, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Flat White', 2], ['Butter Croissant', 1]] },
    { daysAgo: 7, hour: 14, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Iced Americano', 2], ['Chocolate Brownie', 1]] },
    { daysAgo: 6, hour: 18, customerIdx: 1, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 2], ['Classic Tiramisu', 1]] },
    { daysAgo: 5, hour: 11, customerIdx: 2, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Cold Brew', 2], ['Grilled Paneer Sandwich', 1]] },
    { daysAgo: 4, hour: 16, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'cash', paymentStatus: 'paid', status: 'completed', items: [['Caffè Latte', 2], ['Peach Mint Fizz', 1]] },
    { daysAgo: 3, hour: 10, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Espresso', 1], ['Mocha Delight', 1], ['Chocolate Brownie', 1]] },
    { daysAgo: 2, hour: 17, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'card', paymentStatus: 'paid', status: 'completed', items: [['Mango Smoothie', 2], ['Classic Club Sandwich', 1]] },
    { daysAgo: 1, hour: 11, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Caffè Latte', 1], ['Chocolate Brownie', 2]] },
    { daysAgo: 1, hour: 19, customerIdx: 1, orderType: 'takeaway', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Iced Americano', 1], ['Baked Cheesecake', 1]] },
    { daysAgo: 0, hour: 9, customerIdx: 2, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'paid', status: 'completed', items: [['Mocha Delight', 2], ['Butter Croissant', 2]] },
    { daysAgo: 0, hour: 12, customerIdx: 0, orderType: 'takeaway', paymentMethod: 'card', paymentStatus: 'paid', status: 'ready', items: [['Cold Brew', 1], ['Grilled Paneer Sandwich', 1]] },
    { daysAgo: 0, hour: 14, customerIdx: 1, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'pending', status: 'preparing', items: [['Caffè Latte', 2], ['Blueberry Muffin', 1]] },
    { daysAgo: 0, hour: 16, customerIdx: 2, orderType: 'takeaway', paymentMethod: 'cash', paymentStatus: 'pending', status: 'confirmed', items: [['Iced Caramel Latte', 1], ['Chocolate Brownie', 1]] },
    { daysAgo: 0, hour: 18, customerIdx: 0, orderType: 'dine-in', paymentMethod: 'upi', paymentStatus: 'pending', status: 'pending', items: [['Mocha Delight', 1], ['Classic Tiramisu', 1]] },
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
      return {
        productId: prod.id,
        productName: name,
        unitPrice: prod.price,
        quantity: qty,
        subtotal,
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

  // 6. Seed Café Inventory Ingredients
  await prisma.ingredient.createMany({
    data: [
      { name: 'Arabica Espresso Beans', unit: 'kg', availableQty: 3.5, minStockLevel: 5, dailyUsage: 1.8 },
      { name: 'Whole Milk', unit: 'L', availableQty: 8, minStockLevel: 15, dailyUsage: 7.5 },
      { name: 'Oat Milk', unit: 'L', availableQty: 2, minStockLevel: 6, dailyUsage: 2.0 },
      { name: 'Belgian Dark Chocolate', unit: 'kg', availableQty: 4.5, minStockLevel: 3, dailyUsage: 0.9 },
      { name: 'Salted Caramel Syrup', unit: 'L', availableQty: 1.2, minStockLevel: 2, dailyUsage: 0.5 },
      { name: 'Ceremonial Matcha Powder', unit: 'kg', availableQty: 1.8, minStockLevel: 1, dailyUsage: 0.25 },
      { name: 'Strawberry Puree', unit: 'L', availableQty: 4.0, minStockLevel: 2.5, dailyUsage: 0.8 },
      { name: 'Frozen Potato Fries', unit: 'kg', availableQty: 12, minStockLevel: 6, dailyUsage: 2.5 },
      { name: 'Veg Cheese Momos (Pack)', unit: 'packs', availableQty: 9, minStockLevel: 10, dailyUsage: 4.0 },
      { name: 'Cream Cheese Frosting', unit: 'kg', availableQty: 3.2, minStockLevel: 2, dailyUsage: 0.6 },
    ],
  });

  console.log(
    `✅ Seeded 8 categories, ${productsData.length} products, 3 offers, 3 customers, 28 orders, and 10 ingredients.`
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
