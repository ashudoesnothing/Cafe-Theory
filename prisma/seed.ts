import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding Cup Theory database...');

  // Clear existing data in dependency order
  await prisma.orderStatusHistory.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.offer.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.customer.deleteMany();

  // 1. Seed Categories (8 categories as required)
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

  // 2. Seed Products
  const productsData = [
    // Hot Coffee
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
      name: 'Flat White',
      description: 'Double ristretto espresso layered under glossy, textured microfoam.',
      price: 209,
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'hot-coffee',
      isAvailable: true,
      isFeatured: false,
    },

    // Cold Coffee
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
      description: 'Espresso over ice with chilled milk and house-made salted caramel drizzle.',
      price: 239,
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

    // Tea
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

    // Refreshers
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

    // Snacks
    {
      name: 'Chocolate Brownie',
      description: 'Dense, fudgy dark-chocolate brownie with a crackly top and roasted walnut crunch.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=600&auto=format&fit=crop&q=80',
      categorySlug: 'snacks',
      isAvailable: true,
      isFeatured: true,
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

    // Sandwiches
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

    // Desserts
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

    // Combos (also linked to Offers)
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

  const productMap: Record<string, string> = {};
  for (const prod of productsData) {
    const { categorySlug, ...rest } = prod;
    const created = await prisma.product.create({
      data: {
        ...rest,
        categoryId: categoryMap[categorySlug],
      },
    });
    productMap[prod.name] = created.id;
  }

  // 3. Seed Promotional Offers (linked to Combo products for Add-to-Cart support)
  await prisma.offer.createMany({
    data: [
      {
        name: 'Morning Kickstart',
        description: 'Single-origin Espresso + warm French Butter Croissant to power your morning.',
        originalPrice: 278,
        discountedPrice: 229,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80',
        isActive: true,
        productId: productMap['Morning Kickstart Combo'],
      },
      {
        name: 'Chill & Munch Deal',
        description: '20-hour Cold Brew + fudgy Dark Chocolate Brownie at an unbeatable combo price.',
        originalPrice: 368,
        discountedPrice: 299,
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80',
        isActive: true,
        productId: productMap['Chill & Munch Combo'],
      },
      {
        name: 'High Tea Special',
        description: 'Spiced Masala Chai + Grilled Paneer Sandwich + Blueberry Muffin.',
        originalPrice: 437,
        discountedPrice: 369,
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=80',
        isActive: true,
        productId: productMap['High Tea Special'],
      },
    ],
  });

  // 4. Seed Demo Customer
  const passwordHash = await bcrypt.hash('CupTheory123!', 12);
  const demoCustomer = await prisma.customer.create({
    data: {
      name: 'Coffee Lover',
      email: 'demo@cuptheory.com',
      passwordHash,
      phone: '+91 98765 43210',
    },
  });

  // 5. Seed a sample completed order for demo customer so Order History has data immediately
  const sampleSubtotal = 229 + 149;
  const sampleTax = Math.round(sampleSubtotal * 0.05 * 100) / 100;
  const sampleTotal = sampleSubtotal + sampleTax;

  await prisma.order.create({
    data: {
      orderNumber: 'CT-100101',
      customerId: demoCustomer.id,
      subtotal: sampleSubtotal,
      tax: sampleTax,
      total: sampleTotal,
      orderType: 'dine-in',
      paymentMethod: 'upi',
      paymentStatus: 'paid',
      status: 'completed',
      customerName: demoCustomer.name,
      customerEmail: demoCustomer.email,
      customerPhone: demoCustomer.phone,
      items: {
        create: [
          {
            productId: productMap['Mocha Delight'],
            productName: 'Mocha Delight',
            unitPrice: 229,
            quantity: 1,
            subtotal: 229,
          },
          {
            productId: productMap['Chocolate Brownie'],
            productName: 'Chocolate Brownie',
            unitPrice: 149,
            quantity: 1,
            subtotal: 149,
          },
        ],
      },
      statusHistory: {
        create: [
          { status: 'pending', note: 'Order placed by customer' },
          { status: 'confirmed', note: 'Order confirmed by barista' },
          { status: 'preparing', note: 'Brewing in progress' },
          { status: 'ready', note: 'Ready at counter' },
          { status: 'completed', note: 'Picked up by customer' },
        ],
      },
    },
  });

  console.log('✅ Seeded 8 categories, 27 products, 3 offers, 1 demo customer, and 1 sample order.');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
