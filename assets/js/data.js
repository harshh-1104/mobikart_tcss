/* ============================================
   MobiKart — Mock Product & Site Data
   25 realistic products, brands, categories,
   coupons, banners, and navigation structure.
   ============================================ */

// ---- Price Formatter ----
const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

// ---- Products (25 items) ----
const products = [
  {
    id: 1,
    slug: 'samsung-galaxy-s24-ultra',
    brand: 'Samsung',
    name: 'Samsung Galaxy S24 Ultra 5G',
    category: 'Smartphones',
    subcategory: 'Premium Phones',
    price: 119999,
    originalPrice: 134999,
    discount: 11,
    rating: 4.6,
    reviewCount: 3842,
    stock: 12,
    badge: 'Best Seller',
    network: '5G',
    operatingSystem: 'Android 14',
    processor: 'Snapdragon 8 Gen 3',
    ram: ['12GB'],
    storage: ['256GB', '512GB', '1TB'],
    colors: [
      { name: 'Titanium Black', hex: '#1a1a2e', image: 'assets/images/products/s24-ultra-black.webp' },
      { name: 'Titanium Gray', hex: '#6b7280', image: 'assets/images/products/s24-ultra-gray.webp' },
      { name: 'Titanium Violet', hex: '#8b5cf6', image: 'assets/images/products/s24-ultra-violet.webp' },
      { name: 'Titanium Yellow', hex: '#fbbf24', image: 'assets/images/products/s24-ultra-yellow.webp' }
    ],
    display: '6.8-inch Dynamic AMOLED 2X',
    refreshRate: '120Hz',
    rearCamera: '200MP + 50MP + 12MP + 10MP',
    frontCamera: '12MP',
    battery: '5000mAh',
    charging: '45W Wired',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: true,
    newLaunch: false,
    bestSeller: true,
    trending: true,
    images: [
      'assets/images/products/s24-ultra-1.webp',
      'assets/images/products/s24-ultra-2.webp',
      'assets/images/products/s24-ultra-3.webp',
      'assets/images/products/s24-ultra-4.webp'
    ],
    highlights: [
      'Snapdragon 8 Gen 3 for Galaxy — fastest mobile processor',
      '200MP main camera with advanced AI processing',
      'Built-in S Pen with Air Actions',
      'Titanium frame for exceptional durability',
      '6.8" QHD+ Dynamic AMOLED 2X display'
    ],
    description: 'The Samsung Galaxy S24 Ultra sets a new standard for premium smartphones with its titanium build, integrated S Pen, and groundbreaking 200MP camera system. Powered by the Snapdragon 8 Gen 3 processor, it delivers unparalleled performance for gaming, photography, and multitasking.',
    specifications: {
      General: { 'Brand': 'Samsung', 'Model': 'Galaxy S24 Ultra', 'Launch Date': 'January 2024', 'Form Factor': 'Touchscreen', 'Body Type': 'Glass with Titanium Frame' },
      Display: { 'Size': '6.8 inches', 'Resolution': '3120 x 1440 (QHD+)', 'Type': 'Dynamic AMOLED 2X', 'Refresh Rate': '1-120Hz Adaptive', 'Protection': 'Corning Gorilla Armor' },
      Performance: { 'Processor': 'Snapdragon 8 Gen 3 for Galaxy', 'CPU': 'Octa-core (1x 3.39GHz + 3x 3.1GHz + 4x 2.32GHz)', 'GPU': 'Adreno 750' },
      Memory: { 'RAM': '12GB', 'Internal Storage': '256GB / 512GB / 1TB', 'Expandable': 'No' },
      'Rear Camera': { 'Main': '200MP Wide (f/1.7, OIS)', 'Ultrawide': '12MP (f/2.2)', 'Telephoto 1': '50MP (f/2.4, 5x Optical Zoom)', 'Telephoto 2': '10MP (f/3.4, 3x Optical Zoom)', 'Video': '8K@30fps, 4K@120fps' },
      'Front Camera': { 'Main': '12MP (f/2.2)', 'Video': '4K@60fps' },
      Battery: { 'Capacity': '5000mAh', 'Wired Charging': '45W', 'Wireless Charging': '15W Qi', 'Reverse Wireless': 'Yes' },
      Connectivity: { 'Network': '5G, 4G LTE', 'WiFi': 'Wi-Fi 7', 'Bluetooth': '5.3', 'USB': 'Type-C 3.2', 'NFC': 'Yes' },
      Dimensions: { 'Height': '162.3mm', 'Width': '79.0mm', 'Thickness': '8.6mm', 'Weight': '232g' }
    }
  },
  {
    id: 2,
    slug: 'apple-iphone-15-pro-max',
    brand: 'Apple',
    name: 'Apple iPhone 15 Pro Max',
    category: 'Smartphones',
    subcategory: 'Premium Phones',
    price: 149900,
    originalPrice: 159900,
    discount: 6,
    rating: 4.7,
    reviewCount: 5210,
    stock: 8,
    badge: 'Premium',
    network: '5G',
    operatingSystem: 'iOS 17',
    processor: 'A17 Pro',
    ram: ['8GB'],
    storage: ['256GB', '512GB', '1TB'],
    colors: [
      { name: 'Natural Titanium', hex: '#9a8e7e', image: 'assets/images/products/iphone15pm-natural.webp' },
      { name: 'Blue Titanium', hex: '#394e6a', image: 'assets/images/products/iphone15pm-blue.webp' },
      { name: 'White Titanium', hex: '#f5f0e8', image: 'assets/images/products/iphone15pm-white.webp' },
      { name: 'Black Titanium', hex: '#3c3c3d', image: 'assets/images/products/iphone15pm-black.webp' }
    ],
    display: '6.7-inch Super Retina XDR OLED',
    refreshRate: '120Hz ProMotion',
    rearCamera: '48MP + 12MP + 12MP',
    frontCamera: '12MP TrueDepth',
    battery: '4441mAh',
    charging: '27W Wired',
    warranty: '1 Year Apple Warranty',
    deliveryDays: 1,
    freeDelivery: true,
    featured: true,
    newLaunch: false,
    bestSeller: true,
    trending: true,
    images: [
      'assets/images/products/iphone15pm-1.webp',
      'assets/images/products/iphone15pm-2.webp',
      'assets/images/products/iphone15pm-3.webp',
      'assets/images/products/iphone15pm-4.webp'
    ],
    highlights: [
      'A17 Pro chip — first 3nm chip in any smartphone',
      '5x optical zoom Tetraprism periscope lens',
      'Titanium design — lightest Pro model ever',
      'Action Button for instant access to features',
      'USB-C with USB 3 speeds up to 10Gb/s'
    ],
    description: 'The iPhone 15 Pro Max features a lightweight titanium design, the powerful A17 Pro chip, and a remarkable camera system with 5x optical zoom. It delivers the ultimate iPhone experience with all-day battery life and pro-level creative tools.',
    specifications: {
      General: { 'Brand': 'Apple', 'Model': 'iPhone 15 Pro Max', 'Launch Date': 'September 2023', 'Form Factor': 'Touchscreen', 'Body Type': 'Glass with Titanium Frame' },
      Display: { 'Size': '6.7 inches', 'Resolution': '2796 x 1290', 'Type': 'Super Retina XDR OLED', 'Refresh Rate': '1-120Hz ProMotion', 'Protection': 'Ceramic Shield' },
      Performance: { 'Processor': 'A17 Pro', 'CPU': 'Hexa-core (2x 3.78GHz + 4x 2.11GHz)', 'GPU': 'Apple 6-core GPU' },
      Memory: { 'RAM': '8GB', 'Internal Storage': '256GB / 512GB / 1TB', 'Expandable': 'No' },
      'Rear Camera': { 'Main': '48MP Wide (f/1.78, OIS)', 'Ultrawide': '12MP (f/2.2)', 'Telephoto': '12MP Periscope (f/2.8, 5x Optical Zoom)', 'Video': '4K@60fps Cinematic, ProRes' },
      'Front Camera': { 'Main': '12MP TrueDepth (f/1.9)', 'Video': '4K@60fps' },
      Battery: { 'Capacity': '4441mAh', 'Wired Charging': '27W', 'MagSafe': '15W', 'Qi Wireless': '7.5W' },
      Connectivity: { 'Network': '5G, 4G LTE', 'WiFi': 'Wi-Fi 6E', 'Bluetooth': '5.3', 'USB': 'Type-C (USB 3)', 'NFC': 'Yes' },
      Dimensions: { 'Height': '159.9mm', 'Width': '76.7mm', 'Thickness': '8.25mm', 'Weight': '221g' }
    }
  },
  {
    id: 3,
    slug: 'oneplus-12',
    brand: 'OnePlus',
    name: 'OnePlus 12 5G',
    category: 'Smartphones',
    subcategory: 'Flagship Phones',
    price: 59999,
    originalPrice: 64999,
    discount: 8,
    rating: 4.5,
    reviewCount: 2156,
    stock: 20,
    badge: 'Popular',
    network: '5G',
    operatingSystem: 'Android 14 (OxygenOS 14)',
    processor: 'Snapdragon 8 Gen 3',
    ram: ['12GB', '16GB'],
    storage: ['256GB', '512GB'],
    colors: [
      { name: 'Silky Black', hex: '#0f0f0f', image: 'assets/images/products/oneplus12-black.webp' },
      { name: 'Flowy Emerald', hex: '#047857', image: 'assets/images/products/oneplus12-green.webp' }
    ],
    display: '6.82-inch 2K LTPO AMOLED',
    refreshRate: '120Hz',
    rearCamera: '50MP + 64MP + 48MP',
    frontCamera: '32MP',
    battery: '5400mAh',
    charging: '100W SUPERVOOC',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: true,
    newLaunch: true,
    bestSeller: false,
    trending: true,
    images: ['assets/images/products/oneplus12-1.webp', 'assets/images/products/oneplus12-2.webp', 'assets/images/products/oneplus12-3.webp'],
    highlights: [
      'Snapdragon 8 Gen 3 with advanced cooling',
      'Hasselblad Camera System with 64MP periscope',
      '100W SUPERVOOC fast charging — 0 to 100% in 26 min',
      '2K 120Hz ProXDR Display with 4500 nits peak brightness',
      '5400mAh dual-cell battery'
    ],
    description: 'OnePlus 12 combines top-tier Snapdragon performance with Hasselblad photography expertise. With 100W fast charging and a stunning 2K display, it is designed for users who demand the best.',
    specifications: {
      General: { 'Brand': 'OnePlus', 'Model': 'OnePlus 12', 'Launch Date': 'January 2024' },
      Display: { 'Size': '6.82 inches', 'Resolution': '3168 x 1440 (2K)', 'Type': 'LTPO AMOLED', 'Refresh Rate': '1-120Hz', 'Brightness': '4500 nits peak' },
      Performance: { 'Processor': 'Snapdragon 8 Gen 3', 'GPU': 'Adreno 750' },
      Memory: { 'RAM': '12GB / 16GB LPDDR5X', 'Internal Storage': '256GB / 512GB UFS 4.0' },
      Battery: { 'Capacity': '5400mAh', 'Wired Charging': '100W SUPERVOOC', 'Wireless': '50W AIRVOOC' }
    }
  },
  {
    id: 4,
    slug: 'google-pixel-8-pro',
    brand: 'Google',
    name: 'Google Pixel 8 Pro',
    category: 'Smartphones',
    subcategory: 'Camera Phones',
    price: 89999,
    originalPrice: 106999,
    discount: 16,
    rating: 4.4,
    reviewCount: 1890,
    stock: 6,
    badge: 'Great Deal',
    network: '5G',
    operatingSystem: 'Android 14 (Stock)',
    processor: 'Google Tensor G3',
    ram: ['12GB'],
    storage: ['128GB', '256GB', '512GB'],
    colors: [
      { name: 'Obsidian', hex: '#1a1a1a', image: 'assets/images/products/pixel8pro-black.webp' },
      { name: 'Porcelain', hex: '#f5f0e8', image: 'assets/images/products/pixel8pro-white.webp' },
      { name: 'Bay', hex: '#5b8fa8', image: 'assets/images/products/pixel8pro-bay.webp' }
    ],
    display: '6.7-inch LTPO OLED',
    refreshRate: '120Hz',
    rearCamera: '50MP + 48MP + 48MP',
    frontCamera: '10.5MP',
    battery: '5050mAh',
    charging: '30W Wired',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 3,
    freeDelivery: true,
    featured: true,
    newLaunch: false,
    bestSeller: false,
    trending: true,
    images: ['assets/images/products/pixel8pro-1.webp', 'assets/images/products/pixel8pro-2.webp', 'assets/images/products/pixel8pro-3.webp'],
    highlights: [
      'Google Tensor G3 with on-device AI',
      '7 years of OS and security updates',
      'Pro-level camera with Magic Eraser and Photo Unblur',
      'Temperature sensor for added utility',
      'Best-in-class computational photography'
    ],
    description: 'Google Pixel 8 Pro leverages the Tensor G3 chip for incredible AI-powered features. With the most advanced Pixel camera ever and 7 years of updates, it delivers an unmatched Android experience.',
    specifications: {
      General: { 'Brand': 'Google', 'Model': 'Pixel 8 Pro' },
      Display: { 'Size': '6.7 inches', 'Type': 'LTPO OLED', 'Refresh Rate': '1-120Hz' },
      Performance: { 'Processor': 'Google Tensor G3', 'Co-processor': 'Titan M2 security' },
      Memory: { 'RAM': '12GB', 'Storage': '128GB / 256GB / 512GB' },
      Battery: { 'Capacity': '5050mAh', 'Charging': '30W wired, 23W wireless' }
    }
  },
  {
    id: 5,
    slug: 'nothing-phone-2',
    brand: 'Nothing',
    name: 'Nothing Phone (2)',
    category: 'Smartphones',
    subcategory: 'Mid-Premium Phones',
    price: 39999,
    originalPrice: 44999,
    discount: 11,
    rating: 4.3,
    reviewCount: 1456,
    stock: 18,
    badge: '',
    network: '5G',
    operatingSystem: 'Android 14 (Nothing OS 2.5)',
    processor: 'Snapdragon 8+ Gen 1',
    ram: ['8GB', '12GB'],
    storage: ['128GB', '256GB'],
    colors: [
      { name: 'Dark Grey', hex: '#374151', image: 'assets/images/products/nothing2-grey.webp' },
      { name: 'White', hex: '#f9fafb', image: 'assets/images/products/nothing2-white.webp' }
    ],
    display: '6.7-inch LTPO OLED',
    refreshRate: '120Hz',
    rearCamera: '50MP + 50MP',
    frontCamera: '32MP',
    battery: '4700mAh',
    charging: '45W Wired',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: false,
    newLaunch: false,
    bestSeller: false,
    trending: true,
    images: ['assets/images/products/nothing2-1.webp', 'assets/images/products/nothing2-2.webp'],
    highlights: [
      'Iconic Glyph Interface with 33 LED zones',
      'Snapdragon 8+ Gen 1 flagship performance',
      'Nothing OS — clean, unique, and fast',
      '50MP dual camera with motion capture',
      'Flexible LTPO OLED display with 1-120Hz'
    ],
    description: 'Nothing Phone (2) stands out with its signature Glyph Interface and a clean Nothing OS experience. It offers flagship-level performance at a competitive price.',
    specifications: {
      General: { 'Brand': 'Nothing', 'Model': 'Phone (2)' },
      Display: { 'Size': '6.7 inches', 'Type': 'LTPO OLED', 'Refresh Rate': '1-120Hz' },
      Performance: { 'Processor': 'Snapdragon 8+ Gen 1' },
      Memory: { 'RAM': '8GB / 12GB', 'Storage': '128GB / 256GB' },
      Battery: { 'Capacity': '4700mAh', 'Charging': '45W wired, 15W wireless' }
    }
  },
  {
    id: 6,
    slug: 'samsung-galaxy-a55-5g',
    brand: 'Samsung',
    name: 'Samsung Galaxy A55 5G',
    category: 'Smartphones',
    subcategory: 'Mid-Range Phones',
    price: 26999,
    originalPrice: 29999,
    discount: 10,
    rating: 4.2,
    reviewCount: 2890,
    stock: 35,
    badge: '',
    network: '5G',
    operatingSystem: 'Android 14 (One UI 6.1)',
    processor: 'Exynos 1480',
    ram: ['8GB'],
    storage: ['128GB', '256GB'],
    colors: [
      { name: 'Awesome Iceblue', hex: '#87ceeb', image: 'assets/images/products/a55-blue.webp' },
      { name: 'Awesome Lilac', hex: '#c4a7d7', image: 'assets/images/products/a55-lilac.webp' },
      { name: 'Awesome Navy', hex: '#1e3a5f', image: 'assets/images/products/a55-navy.webp' }
    ],
    display: '6.6-inch Super AMOLED',
    refreshRate: '120Hz',
    rearCamera: '50MP + 12MP + 5MP',
    frontCamera: '32MP',
    battery: '5000mAh',
    charging: '25W Fast Charging',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: true,
    newLaunch: true,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/a55-1.webp', 'assets/images/products/a55-2.webp'],
    highlights: [
      'Super AMOLED display with Vision Booster',
      'Metal frame with Gorilla Glass Victus+',
      '50MP OIS camera for stable photography',
      '4 generations of OS updates + 5 years security',
      'IP67 water and dust resistance'
    ],
    description: 'The Samsung Galaxy A55 5G brings premium features to the mid-range segment with its stunning AMOLED display, durable metal-glass construction, and Samsung\'s long-term software support promise.',
    specifications: {
      General: { 'Brand': 'Samsung', 'Model': 'Galaxy A55 5G' },
      Display: { 'Size': '6.6 inches', 'Type': 'Super AMOLED', 'Refresh Rate': '120Hz' },
      Performance: { 'Processor': 'Exynos 1480' },
      Memory: { 'RAM': '8GB', 'Storage': '128GB / 256GB', 'Expandable': 'Yes (microSD up to 1TB)' },
      Battery: { 'Capacity': '5000mAh', 'Charging': '25W Fast Charging' }
    }
  },
  {
    id: 7,
    slug: 'xiaomi-14',
    brand: 'Xiaomi',
    name: 'Xiaomi 14 5G',
    category: 'Smartphones',
    subcategory: 'Flagship Phones',
    price: 64999,
    originalPrice: 69999,
    discount: 7,
    rating: 4.4,
    reviewCount: 987,
    stock: 10,
    badge: 'New',
    network: '5G',
    operatingSystem: 'Android 14 (HyperOS)',
    processor: 'Snapdragon 8 Gen 3',
    ram: ['12GB'],
    storage: ['256GB', '512GB'],
    colors: [
      { name: 'Black', hex: '#111827', image: 'assets/images/products/xiaomi14-black.webp' },
      { name: 'White', hex: '#f9fafb', image: 'assets/images/products/xiaomi14-white.webp' },
      { name: 'Green', hex: '#166534', image: 'assets/images/products/xiaomi14-green.webp' }
    ],
    display: '6.36-inch LTPO AMOLED',
    refreshRate: '120Hz',
    rearCamera: '50MP Leica + 50MP + 50MP',
    frontCamera: '32MP',
    battery: '4610mAh',
    charging: '90W HyperCharge',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: true,
    newLaunch: true,
    bestSeller: false,
    trending: true,
    images: ['assets/images/products/xiaomi14-1.webp', 'assets/images/products/xiaomi14-2.webp'],
    highlights: [
      'Leica Summilux camera system with all 50MP lenses',
      'Compact flagship at 6.36 inches',
      'Snapdragon 8 Gen 3 — top-tier performance',
      '90W HyperCharge: full in 31 minutes',
      'IP68 dust and water resistant'
    ],
    description: 'Xiaomi 14 combines Leica\'s legendary optics with Snapdragon 8 Gen 3 power in a compact, premium form factor. It\'s the ultimate pocket flagship.',
    specifications: {
      General: { 'Brand': 'Xiaomi', 'Model': 'Xiaomi 14' },
      Display: { 'Size': '6.36 inches', 'Type': 'LTPO AMOLED', 'Refresh Rate': '1-120Hz' },
      Performance: { 'Processor': 'Snapdragon 8 Gen 3' },
      Memory: { 'RAM': '12GB', 'Storage': '256GB / 512GB' },
      Battery: { 'Capacity': '4610mAh', 'Charging': '90W wired, 50W wireless' }
    }
  },
  {
    id: 8,
    slug: 'redmi-note-13-pro-plus',
    brand: 'Redmi',
    name: 'Redmi Note 13 Pro+ 5G',
    category: 'Smartphones',
    subcategory: 'Mid-Range Phones',
    price: 27999,
    originalPrice: 31999,
    discount: 13,
    rating: 4.3,
    reviewCount: 4567,
    stock: 42,
    badge: 'Best Seller',
    network: '5G',
    operatingSystem: 'Android 13 (MIUI 14)',
    processor: 'MediaTek Dimensity 7200',
    ram: ['8GB', '12GB'],
    storage: ['128GB', '256GB', '512GB'],
    colors: [
      { name: 'Midnight Black', hex: '#111827', image: 'assets/images/products/rn13pp-black.webp' },
      { name: 'Fusion Purple', hex: '#7c3aed', image: 'assets/images/products/rn13pp-purple.webp' },
      { name: 'Fusion White', hex: '#f1f5f9', image: 'assets/images/products/rn13pp-white.webp' }
    ],
    display: '6.67-inch AMOLED',
    refreshRate: '120Hz',
    rearCamera: '200MP + 8MP + 2MP',
    frontCamera: '16MP',
    battery: '5000mAh',
    charging: '120W HyperCharge',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: true,
    newLaunch: false,
    bestSeller: true,
    trending: true,
    images: ['assets/images/products/rn13pp-1.webp', 'assets/images/products/rn13pp-2.webp'],
    highlights: [
      '200MP main camera — unmatched in this segment',
      '120W HyperCharge: full in 19 minutes',
      '120Hz curved AMOLED display',
      'IP68 water and dust resistant',
      '5G powered by Dimensity 7200'
    ],
    description: 'The Redmi Note 13 Pro+ 5G brings flagship features to the mid-range with a 200MP camera, 120W ultra-fast charging, and a gorgeous curved AMOLED display.',
    specifications: {
      General: { 'Brand': 'Redmi', 'Model': 'Note 13 Pro+ 5G' },
      Display: { 'Size': '6.67 inches', 'Type': 'Curved AMOLED', 'Refresh Rate': '120Hz' },
      Performance: { 'Processor': 'MediaTek Dimensity 7200 Ultra' },
      Memory: { 'RAM': '8GB / 12GB', 'Storage': '128GB / 256GB / 512GB' },
      Battery: { 'Capacity': '5000mAh', 'Charging': '120W HyperCharge' }
    }
  },
  {
    id: 9,
    slug: 'realme-gt-5-pro',
    brand: 'Realme',
    name: 'Realme GT 5 Pro 5G',
    category: 'Smartphones',
    subcategory: 'Performance Phones',
    price: 33999,
    originalPrice: 37999,
    discount: 11,
    rating: 4.4,
    reviewCount: 1342,
    stock: 22,
    badge: '',
    network: '5G',
    operatingSystem: 'Android 14 (Realme UI 5.0)',
    processor: 'Snapdragon 8 Gen 3',
    ram: ['8GB', '12GB'],
    storage: ['128GB', '256GB'],
    colors: [
      { name: 'Adventure Grey', hex: '#4b5563', image: 'assets/images/products/gt5pro-grey.webp' },
      { name: 'Bright Moon', hex: '#e2e8f0', image: 'assets/images/products/gt5pro-white.webp' }
    ],
    display: '6.78-inch AMOLED',
    refreshRate: '144Hz',
    rearCamera: '50MP + 8MP + 50MP',
    frontCamera: '32MP',
    battery: '5400mAh',
    charging: '100W SuperVOOC',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 3,
    freeDelivery: true,
    featured: false,
    newLaunch: true,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/gt5pro-1.webp', 'assets/images/products/gt5pro-2.webp'],
    highlights: [
      'Snapdragon 8 Gen 3 at an unbeatable price',
      '144Hz AMOLED display for ultra-smooth gaming',
      '100W fast charging with 5400mAh battery',
      'Sony IMX890 50MP OIS primary sensor',
      'Corning Gorilla Glass Victus 2'
    ],
    description: 'Realme GT 5 Pro delivers flagship Snapdragon 8 Gen 3 performance at a mid-range price point, making it the value king of its segment.',
    specifications: {
      General: { 'Brand': 'Realme', 'Model': 'GT 5 Pro' },
      Display: { 'Size': '6.78 inches', 'Type': 'AMOLED', 'Refresh Rate': '144Hz' },
      Performance: { 'Processor': 'Snapdragon 8 Gen 3' },
      Memory: { 'RAM': '8GB / 12GB', 'Storage': '128GB / 256GB' },
      Battery: { 'Capacity': '5400mAh', 'Charging': '100W SuperVOOC' }
    }
  },
  {
    id: 10,
    slug: 'motorola-edge-50-pro',
    brand: 'Motorola',
    name: 'Motorola Edge 50 Pro 5G',
    category: 'Smartphones',
    subcategory: 'Mid-Range Phones',
    price: 31999,
    originalPrice: 35999,
    discount: 11,
    rating: 4.2,
    reviewCount: 876,
    stock: 15,
    badge: 'New Launch',
    network: '5G',
    operatingSystem: 'Android 14 (Hello UI)',
    processor: 'Snapdragon 7 Gen 3',
    ram: ['8GB', '12GB'],
    storage: ['256GB'],
    colors: [
      { name: 'Moonlight Pearl', hex: '#e5e7eb', image: 'assets/images/products/edge50pro-pearl.webp' },
      { name: 'Black Beauty', hex: '#111827', image: 'assets/images/products/edge50pro-black.webp' },
      { name: 'Luxe Lavender', hex: '#a78bfa', image: 'assets/images/products/edge50pro-lavender.webp' }
    ],
    display: '6.7-inch pOLED',
    refreshRate: '144Hz',
    rearCamera: '50MP + 13MP + 10MP',
    frontCamera: '50MP',
    battery: '4500mAh',
    charging: '125W TurboPower',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: false,
    newLaunch: true,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/edge50pro-1.webp', 'assets/images/products/edge50pro-2.webp'],
    highlights: [
      '125W TurboPower — full charge in under 20 min',
      'Vegan leather or glass finish options',
      '50MP front camera for stunning selfies',
      '144Hz pOLED display with HDR10+',
      'IP68 water resistant with MIL-STD-810H'
    ],
    description: 'The Motorola Edge 50 Pro combines premium design with 125W turbo charging, a 50MP selfie camera, and a vibrant 144Hz display.',
    specifications: {
      General: { 'Brand': 'Motorola', 'Model': 'Edge 50 Pro' },
      Display: { 'Size': '6.7 inches', 'Type': 'pOLED', 'Refresh Rate': '144Hz' },
      Performance: { 'Processor': 'Snapdragon 7 Gen 3' },
      Memory: { 'RAM': '8GB / 12GB', 'Storage': '256GB' },
      Battery: { 'Capacity': '4500mAh', 'Charging': '125W TurboPower' }
    }
  },
  {
    id: 11,
    slug: 'vivo-v30-pro',
    brand: 'Vivo',
    name: 'Vivo V30 Pro 5G',
    category: 'Smartphones',
    subcategory: 'Camera Phones',
    price: 35999,
    originalPrice: 39999,
    discount: 10,
    rating: 4.3,
    reviewCount: 1023,
    stock: 19,
    badge: '',
    network: '5G',
    operatingSystem: 'Android 14 (Funtouch OS 14)',
    processor: 'MediaTek Dimensity 8200',
    ram: ['8GB', '12GB'],
    storage: ['128GB', '256GB'],
    colors: [
      { name: 'Peacock Green', hex: '#065f46', image: 'assets/images/products/v30pro-green.webp' },
      { name: 'Classic Black', hex: '#1f2937', image: 'assets/images/products/v30pro-black.webp' }
    ],
    display: '6.78-inch AMOLED',
    refreshRate: '120Hz',
    rearCamera: '50MP ZEISS + 50MP + 8MP',
    frontCamera: '50MP AF',
    battery: '5000mAh',
    charging: '80W FlashCharge',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: false,
    newLaunch: false,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/v30pro-1.webp', 'assets/images/products/v30pro-2.webp'],
    highlights: [
      'ZEISS optics for studio-quality portraits',
      '50MP autofocus front camera for group selfies',
      'Aura Light for natural-looking night selfies',
      '80W FlashCharge with 5000mAh battery',
      '3D Curved AMOLED display'
    ],
    description: 'Vivo V30 Pro is a photography-focused smartphone with ZEISS optics, delivering stunning portraits and selfies with professional-grade bokeh.',
    specifications: {
      General: { 'Brand': 'Vivo', 'Model': 'V30 Pro' },
      Display: { 'Size': '6.78 inches', 'Type': '3D Curved AMOLED', 'Refresh Rate': '120Hz' },
      Performance: { 'Processor': 'MediaTek Dimensity 8200' },
      Memory: { 'RAM': '8GB / 12GB', 'Storage': '128GB / 256GB' },
      Battery: { 'Capacity': '5000mAh', 'Charging': '80W FlashCharge' }
    }
  },
  {
    id: 12,
    slug: 'iqoo-12',
    brand: 'iQOO',
    name: 'iQOO 12 5G',
    category: 'Smartphones',
    subcategory: 'Gaming Phones',
    price: 46999,
    originalPrice: 52999,
    discount: 11,
    rating: 4.5,
    reviewCount: 1567,
    stock: 14,
    badge: 'Gaming',
    network: '5G',
    operatingSystem: 'Android 14 (Funtouch OS 14)',
    processor: 'Snapdragon 8 Gen 3',
    ram: ['12GB', '16GB'],
    storage: ['256GB', '512GB'],
    colors: [
      { name: 'Legend', hex: '#1e3a8a', image: 'assets/images/products/iqoo12-legend.webp' },
      { name: 'Alpha', hex: '#111827', image: 'assets/images/products/iqoo12-alpha.webp' }
    ],
    display: '6.78-inch LTPO AMOLED',
    refreshRate: '144Hz',
    rearCamera: '50MP VCS + 50MP + 64MP',
    frontCamera: '16MP',
    battery: '5000mAh',
    charging: '120W FlashCharge',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 3,
    freeDelivery: true,
    featured: true,
    newLaunch: false,
    bestSeller: true,
    trending: true,
    images: ['assets/images/products/iqoo12-1.webp', 'assets/images/products/iqoo12-2.webp'],
    highlights: [
      'Snapdragon 8 Gen 3 — ultimate gaming beast',
      '144Hz E7 LTPO AMOLED display',
      '120W fast charge: 0-100% in 25 min',
      '64MP periscope telephoto with 3x zoom',
      'Vapor chamber liquid cooling'
    ],
    description: 'iQOO 12 is a gaming powerhouse with Snapdragon 8 Gen 3, vapor chamber cooling, and a 144Hz display designed for competitive mobile gaming.',
    specifications: {
      General: { 'Brand': 'iQOO', 'Model': 'iQOO 12' },
      Display: { 'Size': '6.78 inches', 'Type': 'LTPO AMOLED', 'Refresh Rate': '144Hz' },
      Performance: { 'Processor': 'Snapdragon 8 Gen 3' },
      Memory: { 'RAM': '12GB / 16GB', 'Storage': '256GB / 512GB' },
      Battery: { 'Capacity': '5000mAh', 'Charging': '120W FlashCharge' }
    }
  },
  {
    id: 13,
    slug: 'oppo-reno-11-pro',
    brand: 'Oppo',
    name: 'Oppo Reno 11 Pro 5G',
    category: 'Smartphones',
    subcategory: 'Mid-Range Phones',
    price: 33499,
    originalPrice: 36999,
    discount: 9,
    rating: 4.2,
    reviewCount: 789,
    stock: 16,
    badge: '',
    network: '5G',
    operatingSystem: 'Android 14 (ColorOS 14)',
    processor: 'MediaTek Dimensity 8200',
    ram: ['12GB'],
    storage: ['256GB'],
    colors: [
      { name: 'Pearl White', hex: '#f1f5f9', image: 'assets/images/products/reno11pro-white.webp' },
      { name: 'Rock Grey', hex: '#6b7280', image: 'assets/images/products/reno11pro-grey.webp' }
    ],
    display: '6.7-inch AMOLED',
    refreshRate: '120Hz',
    rearCamera: '50MP + 8MP + 32MP',
    frontCamera: '32MP',
    battery: '4600mAh',
    charging: '80W SUPERVOOC',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: false,
    newLaunch: false,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/reno11pro-1.webp', 'assets/images/products/reno11pro-2.webp'],
    highlights: [
      '32MP telephoto portrait lens with 2x optical zoom',
      '80W SUPERVOOC fast charging',
      'Ultra-slim design at 7.56mm',
      '120Hz 3D curved AMOLED display',
      'AI-powered portrait mode'
    ],
    description: 'Oppo Reno 11 Pro offers studio-quality portraits with its dedicated 32MP telephoto lens and ultra-slim premium design.',
    specifications: {
      General: { 'Brand': 'Oppo', 'Model': 'Reno 11 Pro' },
      Display: { 'Size': '6.7 inches', 'Type': 'AMOLED', 'Refresh Rate': '120Hz' },
      Performance: { 'Processor': 'MediaTek Dimensity 8200' },
      Memory: { 'RAM': '12GB', 'Storage': '256GB' },
      Battery: { 'Capacity': '4600mAh', 'Charging': '80W SUPERVOOC' }
    }
  },
  {
    id: 14,
    slug: 'samsung-galaxy-m35-5g',
    brand: 'Samsung',
    name: 'Samsung Galaxy M35 5G',
    category: 'Smartphones',
    subcategory: 'Budget Phones',
    price: 15499,
    originalPrice: 17999,
    discount: 14,
    rating: 4.1,
    reviewCount: 3456,
    stock: 50,
    badge: 'Value Pick',
    network: '5G',
    operatingSystem: 'Android 14 (One UI 6.1)',
    processor: 'Exynos 1380',
    ram: ['6GB', '8GB'],
    storage: ['128GB', '256GB'],
    colors: [
      { name: 'Moonlight Blue', hex: '#3b82f6', image: 'assets/images/products/m35-blue.webp' },
      { name: 'Thunder Grey', hex: '#4b5563', image: 'assets/images/products/m35-grey.webp' },
      { name: 'Berry Red', hex: '#dc2626', image: 'assets/images/products/m35-red.webp' }
    ],
    display: '6.6-inch Super AMOLED',
    refreshRate: '120Hz',
    rearCamera: '50MP + 8MP + 2MP',
    frontCamera: '13MP',
    battery: '6000mAh',
    charging: '25W Fast Charging',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: true,
    newLaunch: false,
    bestSeller: true,
    trending: false,
    images: ['assets/images/products/m35-1.webp', 'assets/images/products/m35-2.webp'],
    highlights: [
      'Massive 6000mAh battery — lasts 2 days',
      '120Hz Super AMOLED display',
      'Vapour cooling for sustained performance',
      'Samsung Knox security',
      '4 OS upgrades + 5 years security updates'
    ],
    description: 'The Samsung Galaxy M35 5G is a battery champion with a massive 6000mAh cell, delivering up to 2-day battery life with a stunning AMOLED display.',
    specifications: {
      General: { 'Brand': 'Samsung', 'Model': 'Galaxy M35 5G' },
      Display: { 'Size': '6.6 inches', 'Type': 'Super AMOLED', 'Refresh Rate': '120Hz' },
      Performance: { 'Processor': 'Exynos 1380' },
      Memory: { 'RAM': '6GB / 8GB', 'Storage': '128GB / 256GB' },
      Battery: { 'Capacity': '6000mAh', 'Charging': '25W Fast Charging' }
    }
  },
  {
    id: 15,
    slug: 'redmi-13c',
    brand: 'Redmi',
    name: 'Redmi 13C',
    category: 'Smartphones',
    subcategory: 'Budget Phones',
    price: 7499,
    originalPrice: 8999,
    discount: 17,
    rating: 4.0,
    reviewCount: 6789,
    stock: 100,
    badge: 'Budget Pick',
    network: '4G',
    operatingSystem: 'Android 13 (MIUI 14)',
    processor: 'MediaTek Helio G85',
    ram: ['4GB', '6GB'],
    storage: ['64GB', '128GB'],
    colors: [
      { name: 'Starshine Green', hex: '#22c55e', image: 'assets/images/products/redmi13c-green.webp' },
      { name: 'Stardust Black', hex: '#111827', image: 'assets/images/products/redmi13c-black.webp' }
    ],
    display: '6.74-inch HD+ IPS LCD',
    refreshRate: '60Hz',
    rearCamera: '50MP + 2MP',
    frontCamera: '5MP',
    battery: '5000mAh',
    charging: '10W Charging',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 3,
    freeDelivery: true,
    featured: false,
    newLaunch: false,
    bestSeller: true,
    trending: false,
    images: ['assets/images/products/redmi13c-1.webp', 'assets/images/products/redmi13c-2.webp'],
    highlights: [
      'Best budget phone under ₹10,000',
      '50MP AI camera for sharp photos',
      '5000mAh all-day battery',
      '6.74" large HD+ display',
      'Expandable storage up to 1TB'
    ],
    description: 'Redmi 13C offers incredible value with a 50MP camera, large display, and all-day battery at an unbeatable price point.',
    specifications: {
      General: { 'Brand': 'Redmi', 'Model': '13C' },
      Display: { 'Size': '6.74 inches', 'Type': 'IPS LCD', 'Refresh Rate': '60Hz' },
      Performance: { 'Processor': 'MediaTek Helio G85' },
      Memory: { 'RAM': '4GB / 6GB', 'Storage': '64GB / 128GB', 'Expandable': 'Yes (up to 1TB)' },
      Battery: { 'Capacity': '5000mAh', 'Charging': '10W' }
    }
  },
  {
    id: 16,
    slug: 'samsung-galaxy-f15',
    brand: 'Samsung',
    name: 'Samsung Galaxy F15 5G',
    category: 'Smartphones',
    subcategory: 'Budget Phones',
    price: 9999,
    originalPrice: 11999,
    discount: 17,
    rating: 4.0,
    reviewCount: 2345,
    stock: 60,
    badge: '',
    network: '5G',
    operatingSystem: 'Android 14 (One UI 6.1)',
    processor: 'MediaTek Dimensity 6100+',
    ram: ['4GB', '6GB'],
    storage: ['128GB'],
    colors: [
      { name: 'Ash Black', hex: '#1f2937', image: 'assets/images/products/f15-black.webp' },
      { name: 'Groovy Violet', hex: '#7c3aed', image: 'assets/images/products/f15-violet.webp' },
      { name: 'Jazz Teal', hex: '#0d9488', image: 'assets/images/products/f15-teal.webp' }
    ],
    display: '6.5-inch Super AMOLED',
    refreshRate: '90Hz',
    rearCamera: '50MP + 5MP + 2MP',
    frontCamera: '13MP',
    battery: '6000mAh',
    charging: '25W Fast Charging',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: false,
    newLaunch: false,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/f15-1.webp', 'assets/images/products/f15-2.webp'],
    highlights: [
      '6000mAh mega battery for 2-day usage',
      'Super AMOLED display at budget price',
      '5G connectivity with Dimensity 6100+',
      '2 OS + 4 years security updates',
      'Samsung Knox security'
    ],
    description: 'Samsung Galaxy F15 5G brings 5G connectivity and AMOLED display to the budget segment with Samsung\'s trademark reliability.',
    specifications: {
      General: { 'Brand': 'Samsung', 'Model': 'Galaxy F15 5G' },
      Display: { 'Size': '6.5 inches', 'Type': 'Super AMOLED', 'Refresh Rate': '90Hz' },
      Performance: { 'Processor': 'MediaTek Dimensity 6100+' },
      Memory: { 'RAM': '4GB / 6GB', 'Storage': '128GB' },
      Battery: { 'Capacity': '6000mAh', 'Charging': '25W' }
    }
  },
  {
    id: 17,
    slug: 'nokia-105-classic',
    brand: 'Nokia',
    name: 'Nokia 105 Classic',
    category: 'Feature Phones',
    subcategory: 'Feature Phones',
    price: 1399,
    originalPrice: 1599,
    discount: 13,
    rating: 4.1,
    reviewCount: 12450,
    stock: 200,
    badge: '',
    network: '2G',
    operatingSystem: 'S30+',
    processor: 'Unisoc',
    ram: ['4MB'],
    storage: ['4MB'],
    colors: [
      { name: 'Charcoal', hex: '#374151', image: 'assets/images/products/nokia105-charcoal.webp' },
      { name: 'Blue', hex: '#2563eb', image: 'assets/images/products/nokia105-blue.webp' }
    ],
    display: '1.77-inch QQVGA TFT',
    refreshRate: '-',
    rearCamera: 'No Camera',
    frontCamera: 'No Camera',
    battery: '1000mAh',
    charging: 'Micro USB',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 3,
    freeDelivery: false,
    featured: false,
    newLaunch: false,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/nokia105-1.webp'],
    highlights: [
      'Up to 18 hours talk time',
      'Classic T9 keypad',
      'Built-in torch and FM radio',
      'Dust and splash resistant (IP52)',
      'Up to 4 weeks standby'
    ],
    description: 'The Nokia 105 Classic is the ultimate backup phone with exceptional battery life, rugged build, and a classic keypad design.',
    specifications: {
      General: { 'Brand': 'Nokia', 'Model': '105 Classic' },
      Display: { 'Size': '1.77 inches', 'Type': 'TFT' },
      Battery: { 'Capacity': '1000mAh', 'Talk Time': 'Up to 18 hours' }
    }
  },
  {
    id: 18,
    slug: 'boat-airdopes-141',
    brand: 'boAt',
    name: 'boAt Airdopes 141 Bluetooth Earbuds',
    category: 'Earphones',
    subcategory: 'True Wireless',
    price: 1099,
    originalPrice: 2499,
    discount: 56,
    rating: 3.9,
    reviewCount: 34567,
    stock: 150,
    badge: 'Hot Deal',
    network: '-',
    operatingSystem: '-',
    processor: '-',
    ram: ['-'],
    storage: ['-'],
    colors: [
      { name: 'Active Black', hex: '#111827', image: 'assets/images/products/airdopes141-black.webp' },
      { name: 'Cyan Cider', hex: '#06b6d4', image: 'assets/images/products/airdopes141-cyan.webp' },
      { name: 'Cherry Blossom', hex: '#fb7185', image: 'assets/images/products/airdopes141-pink.webp' }
    ],
    display: '-',
    refreshRate: '-',
    rearCamera: '-',
    frontCamera: '-',
    battery: '42 Hours Total Playback',
    charging: 'Type-C',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: true,
    newLaunch: false,
    bestSeller: true,
    trending: true,
    images: ['assets/images/products/airdopes141-1.webp', 'assets/images/products/airdopes141-2.webp'],
    highlights: [
      '42 hours total playback time',
      '8mm drivers for deep bass',
      'IPX4 water and sweat resistant',
      'ENx noise cancellation for calls',
      'BEAST Mode with low latency for gaming'
    ],
    description: 'boAt Airdopes 141 delivers powerful bass-heavy audio with marathon battery life at an unbeatable price — India\'s #1 selling earbuds.',
    specifications: {
      General: { 'Brand': 'boAt', 'Model': 'Airdopes 141', 'Type': 'True Wireless Earbuds' },
      Audio: { 'Driver Size': '8mm', 'Frequency': '20Hz - 20kHz', 'Bluetooth': '5.1' },
      Battery: { 'Earbud': '50mAh each', 'Case': '500mAh', 'Total Playback': '42 Hours' }
    }
  },
  {
    id: 19,
    slug: 'sony-wh-1000xm5',
    brand: 'Sony',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    category: 'Headphones',
    subcategory: 'Over-Ear Headphones',
    price: 24990,
    originalPrice: 29990,
    discount: 17,
    rating: 4.7,
    reviewCount: 2890,
    stock: 7,
    badge: 'Premium',
    network: '-',
    operatingSystem: '-',
    processor: '-',
    ram: ['-'],
    storage: ['-'],
    colors: [
      { name: 'Black', hex: '#111827', image: 'assets/images/products/xm5-black.webp' },
      { name: 'Silver', hex: '#d1d5db', image: 'assets/images/products/xm5-silver.webp' }
    ],
    display: '-',
    refreshRate: '-',
    rearCamera: '-',
    frontCamera: '-',
    battery: '30 Hours Playback',
    charging: 'Type-C (Quick Charge)',
    warranty: '1 Year Sony India Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: true,
    newLaunch: false,
    bestSeller: true,
    trending: false,
    images: ['assets/images/products/xm5-1.webp', 'assets/images/products/xm5-2.webp'],
    highlights: [
      'Industry-leading noise cancellation',
      '30 hours battery with quick charge',
      'Auto NC Optimizer adapts to environment',
      'Crystal clear hands-free calling',
      'Multipoint connection — 2 devices at once'
    ],
    description: 'Sony WH-1000XM5 headphones offer industry-leading noise cancellation, exceptional sound quality, and 30-hour battery life in a lightweight, comfortable design.',
    specifications: {
      General: { 'Brand': 'Sony', 'Model': 'WH-1000XM5', 'Type': 'Over-Ear Wireless' },
      Audio: { 'Driver Size': '30mm', 'Frequency': '4Hz - 40kHz', 'ANC': 'Adaptive + 8 Microphones', 'Codec': 'LDAC, AAC, SBC' },
      Battery: { 'Playback': '30 Hours', 'Quick Charge': '3 min = 3 hours' }
    }
  },
  {
    id: 20,
    slug: 'apple-watch-se-2nd-gen',
    brand: 'Apple',
    name: 'Apple Watch SE (2nd Gen) GPS 40mm',
    category: 'Smartwatches',
    subcategory: 'Smartwatches',
    price: 26900,
    originalPrice: 29900,
    discount: 10,
    rating: 4.5,
    reviewCount: 1567,
    stock: 11,
    badge: '',
    network: 'Bluetooth + WiFi',
    operatingSystem: 'watchOS 10',
    processor: 'Apple S8 SiP',
    ram: ['-'],
    storage: ['32GB'],
    colors: [
      { name: 'Midnight', hex: '#1a1a2e', image: 'assets/images/products/watchse-midnight.webp' },
      { name: 'Starlight', hex: '#fef3c7', image: 'assets/images/products/watchse-starlight.webp' },
      { name: 'Silver', hex: '#e5e7eb', image: 'assets/images/products/watchse-silver.webp' }
    ],
    display: '40mm Retina LTPO OLED',
    refreshRate: '-',
    rearCamera: '-',
    frontCamera: '-',
    battery: '18 Hours',
    charging: 'Magnetic Fast Charging',
    warranty: '1 Year Apple Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: true,
    newLaunch: false,
    bestSeller: false,
    trending: true,
    images: ['assets/images/products/watchse-1.webp', 'assets/images/products/watchse-2.webp'],
    highlights: [
      'Crash Detection and Emergency SOS',
      'Advanced health sensors — heart rate, sleep, workout',
      'Swim-proof design (WR50)',
      'Seamless iPhone integration',
      'Customizable watch faces and bands'
    ],
    description: 'Apple Watch SE 2nd Gen offers essential Apple Watch features including health monitoring, fitness tracking, and safety features at an accessible price.',
    specifications: {
      General: { 'Brand': 'Apple', 'Model': 'Watch SE (2nd Gen)', 'Case Size': '40mm' },
      Display: { 'Type': 'Retina LTPO OLED', 'Resolution': '324 x 394' },
      Health: { 'Heart Rate': 'Optical', 'Crash Detection': 'Yes', 'Fall Detection': 'Yes' },
      Battery: { 'Life': 'Up to 18 hours', 'Charging': 'Magnetic fast charging' }
    }
  },
  {
    id: 21,
    slug: 'samsung-galaxy-watch-6',
    brand: 'Samsung',
    name: 'Samsung Galaxy Watch 6 40mm',
    category: 'Smartwatches',
    subcategory: 'Smartwatches',
    price: 23999,
    originalPrice: 28999,
    discount: 17,
    rating: 4.3,
    reviewCount: 1234,
    stock: 14,
    badge: '',
    network: 'Bluetooth + WiFi',
    operatingSystem: 'Wear OS 4 (One UI Watch 5)',
    processor: 'Exynos W930',
    ram: ['2GB'],
    storage: ['16GB'],
    colors: [
      { name: 'Graphite', hex: '#374151', image: 'assets/images/products/gw6-graphite.webp' },
      { name: 'Gold', hex: '#d4a574', image: 'assets/images/products/gw6-gold.webp' }
    ],
    display: '1.3-inch Super AMOLED',
    refreshRate: '-',
    rearCamera: '-',
    frontCamera: '-',
    battery: '300mAh (Up to 40 hours)',
    charging: 'WPC Wireless',
    warranty: '1 Year Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: false,
    newLaunch: false,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/gw6-1.webp', 'assets/images/products/gw6-2.webp'],
    highlights: [
      'BioActive Sensor for heart, body composition, sleep',
      'Sapphire crystal display',
      'Slimmest Galaxy Watch bezel',
      'IP68 + 5ATM + MIL-STD-810H',
      'Google Maps, Google Wallet, Google Assistant'
    ],
    description: 'Samsung Galaxy Watch 6 combines comprehensive health tracking with a premium sapphire crystal display and the Wear OS 4 ecosystem.',
    specifications: {
      General: { 'Brand': 'Samsung', 'Model': 'Galaxy Watch 6', 'Case Size': '40mm' },
      Display: { 'Type': 'Super AMOLED', 'Resolution': '432 x 432' },
      Health: { 'Sensors': 'BioActive (Optical Heart Rate, Electrical Heart, Bioelectrical Impedance)' },
      Battery: { 'Capacity': '300mAh', 'Life': 'Up to 40 hours' }
    }
  },
  {
    id: 22,
    slug: 'anker-powercore-20000',
    brand: 'Anker',
    name: 'Anker PowerCore 20000mAh Power Bank',
    category: 'Power Banks',
    subcategory: 'Power Banks',
    price: 2799,
    originalPrice: 3999,
    discount: 30,
    rating: 4.4,
    reviewCount: 5678,
    stock: 45,
    badge: 'Deal',
    network: '-',
    operatingSystem: '-',
    processor: '-',
    ram: ['-'],
    storage: ['-'],
    colors: [
      { name: 'Black', hex: '#111827', image: 'assets/images/products/anker-pb-black.webp' },
      { name: 'White', hex: '#f9fafb', image: 'assets/images/products/anker-pb-white.webp' }
    ],
    display: '-',
    refreshRate: '-',
    rearCamera: '-',
    frontCamera: '-',
    battery: '20000mAh',
    charging: '22.5W Fast Charging',
    warranty: '18 Months Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: false,
    newLaunch: false,
    bestSeller: true,
    trending: false,
    images: ['assets/images/products/anker-pb-1.webp'],
    highlights: [
      '20000mAh — charges iPhone 15 over 4 times',
      '22.5W fast output + 20W USB-C PD input',
      'MultiProtect safety system',
      'LED battery indicator',
      'Dual USB output (A + C)'
    ],
    description: 'Anker PowerCore 20000mAh delivers massive portable power with fast charging support in a compact and durable package.',
    specifications: {
      General: { 'Brand': 'Anker', 'Model': 'PowerCore 20000', 'Type': 'Power Bank' },
      Battery: { 'Capacity': '20000mAh / 74Wh', 'Input': '20W USB-C', 'Output': '22.5W (USB-A), 20W (USB-C)' },
      Dimensions: { 'Weight': '345g', 'Size': '158 x 74 x 19.5mm' }
    }
  },
  {
    id: 23,
    slug: 'samsung-25w-charger',
    brand: 'Samsung',
    name: 'Samsung 25W Super Fast Charger (Type-C)',
    category: 'Chargers',
    subcategory: 'Chargers',
    price: 1499,
    originalPrice: 1999,
    discount: 25,
    rating: 4.3,
    reviewCount: 4321,
    stock: 80,
    badge: '',
    network: '-',
    operatingSystem: '-',
    processor: '-',
    ram: ['-'],
    storage: ['-'],
    colors: [
      { name: 'Black', hex: '#111827', image: 'assets/images/products/samsung-charger-black.webp' }
    ],
    display: '-',
    refreshRate: '-',
    rearCamera: '-',
    frontCamera: '-',
    battery: '-',
    charging: '25W PD 3.0',
    warranty: '6 Months Manufacturer Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: false,
    newLaunch: false,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/samsung-charger-1.webp'],
    highlights: [
      '25W Super Fast Charging (PD 3.0)',
      'Compatible with Galaxy S24/S23/S22/A series',
      'Type-C to Type-C cable included',
      'BIS certified for India',
      'Compact travel-friendly design'
    ],
    description: 'Official Samsung 25W Super Fast Charger for Galaxy smartphones with USB-C PD 3.0 support and cable included.',
    specifications: {
      General: { 'Brand': 'Samsung', 'Type': 'Wall Charger' },
      Specs: { 'Output': '25W PD 3.0', 'Input': '100-240V', 'Port': 'USB-C', 'Cable': 'Type-C to Type-C (1m)' }
    }
  },
  {
    id: 24,
    slug: 'spigen-ultra-hybrid-iphone15',
    brand: 'Spigen',
    name: 'Spigen Ultra Hybrid Case — iPhone 15',
    category: 'Mobile Covers',
    subcategory: 'Cases & Covers',
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    rating: 4.5,
    reviewCount: 2345,
    stock: 70,
    badge: '',
    network: '-',
    operatingSystem: '-',
    processor: '-',
    ram: ['-'],
    storage: ['-'],
    colors: [
      { name: 'Crystal Clear', hex: '#f0f9ff', image: 'assets/images/products/spigen-clear.webp' },
      { name: 'Matte Black', hex: '#111827', image: 'assets/images/products/spigen-black.webp' }
    ],
    display: '-',
    refreshRate: '-',
    rearCamera: '-',
    frontCamera: '-',
    battery: '-',
    charging: '-',
    warranty: 'Spigen Lifetime Warranty',
    deliveryDays: 2,
    freeDelivery: true,
    featured: false,
    newLaunch: false,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/spigen-1.webp'],
    highlights: [
      'Air Cushion Technology for shock absorption',
      'Anti-yellowing PC back panel',
      'Raised bezels protect camera and screen',
      'Wireless charging compatible',
      'Precise cutouts for all ports'
    ],
    description: 'Spigen Ultra Hybrid case for iPhone 15 offers military-grade drop protection with a crystal-clear back that showcases your phone\'s design.',
    specifications: {
      General: { 'Brand': 'Spigen', 'Model': 'Ultra Hybrid', 'Compatibility': 'iPhone 15' },
      Material: { 'Back': 'Polycarbonate', 'Bumper': 'TPU', 'Drop Test': 'MIL-STD-810G' }
    }
  },
  {
    id: 25,
    slug: 'tempered-glass-galaxy-s24',
    brand: 'MobiKart',
    name: 'Premium Tempered Glass — Samsung Galaxy S24',
    category: 'Screen Protectors',
    subcategory: 'Screen Protectors',
    price: 499,
    originalPrice: 999,
    discount: 50,
    rating: 4.0,
    reviewCount: 1890,
    stock: 120,
    badge: '50% Off',
    network: '-',
    operatingSystem: '-',
    processor: '-',
    ram: ['-'],
    storage: ['-'],
    colors: [
      { name: 'Clear', hex: '#f0f9ff', image: 'assets/images/products/tg-s24-clear.webp' }
    ],
    display: '-',
    refreshRate: '-',
    rearCamera: '-',
    frontCamera: '-',
    battery: '-',
    charging: '-',
    warranty: '30-Day Replacement Guarantee',
    deliveryDays: 3,
    freeDelivery: true,
    featured: false,
    newLaunch: false,
    bestSeller: false,
    trending: false,
    images: ['assets/images/products/tg-s24-1.webp'],
    highlights: [
      '9H hardness tempered glass',
      'Edge-to-edge full coverage',
      'Fingerprint scanner compatible',
      'Anti-fingerprint oleophobic coating',
      'Easy bubble-free installation with guide frame'
    ],
    description: 'MobiKart Premium Tempered Glass for Samsung Galaxy S24 provides 9H hardness protection with full-screen coverage and fingerprint sensor compatibility.',
    specifications: {
      General: { 'Brand': 'MobiKart', 'Compatibility': 'Samsung Galaxy S24' },
      Material: { 'Type': 'Tempered Glass', 'Hardness': '9H', 'Thickness': '0.33mm', 'Pack': '2 pieces' }
    }
  }
];

// ---- Brands ----
const brands = [
  { id: 1, name: 'Apple', slug: 'apple', logo: 'assets/images/brands/apple.svg', productCount: 2 },
  { id: 2, name: 'Samsung', slug: 'samsung', logo: 'assets/images/brands/samsung.svg', productCount: 5 },
  { id: 3, name: 'OnePlus', slug: 'oneplus', logo: 'assets/images/brands/oneplus.svg', productCount: 1 },
  { id: 4, name: 'Xiaomi', slug: 'xiaomi', logo: 'assets/images/brands/xiaomi.svg', productCount: 1 },
  { id: 5, name: 'Redmi', slug: 'redmi', logo: 'assets/images/brands/redmi.svg', productCount: 2 },
  { id: 6, name: 'Realme', slug: 'realme', logo: 'assets/images/brands/realme.svg', productCount: 1 },
  { id: 7, name: 'Motorola', slug: 'motorola', logo: 'assets/images/brands/motorola.svg', productCount: 1 },
  { id: 8, name: 'Nothing', slug: 'nothing', logo: 'assets/images/brands/nothing.svg', productCount: 1 },
  { id: 9, name: 'Vivo', slug: 'vivo', logo: 'assets/images/brands/vivo.svg', productCount: 1 },
  { id: 10, name: 'Oppo', slug: 'oppo', logo: 'assets/images/brands/oppo.svg', productCount: 1 },
  { id: 11, name: 'Google', slug: 'google', logo: 'assets/images/brands/google.svg', productCount: 1 },
  { id: 12, name: 'iQOO', slug: 'iqoo', logo: 'assets/images/brands/iqoo.svg', productCount: 1 },
  { id: 13, name: 'Nokia', slug: 'nokia', logo: 'assets/images/brands/nokia.svg', productCount: 1 },
  { id: 14, name: 'Sony', slug: 'sony', logo: 'assets/images/brands/sony.svg', productCount: 1 },
  { id: 15, name: 'boAt', slug: 'boat', logo: 'assets/images/brands/boat.svg', productCount: 1 },
  { id: 16, name: 'Anker', slug: 'anker', logo: 'assets/images/brands/anker.svg', productCount: 1 },
  { id: 17, name: 'Spigen', slug: 'spigen', logo: 'assets/images/brands/spigen.svg', productCount: 1 }
];

// ---- Categories ----
const categories = [
  { id: 1, name: 'Smartphones', slug: 'smartphones', icon: 'fa-mobile-screen-button', image: 'assets/images/categories/smartphones.webp', count: 16 },
  { id: 2, name: 'Feature Phones', slug: 'feature-phones', icon: 'fa-mobile', image: 'assets/images/categories/feature-phones.webp', count: 1 },
  { id: 3, name: '5G Phones', slug: '5g-phones', icon: 'fa-signal', image: 'assets/images/categories/5g-phones.webp', count: 14 },
  { id: 4, name: 'Gaming Phones', slug: 'gaming-phones', icon: 'fa-gamepad', image: 'assets/images/categories/gaming-phones.webp', count: 3 },
  { id: 5, name: 'Camera Phones', slug: 'camera-phones', icon: 'fa-camera', image: 'assets/images/categories/camera-phones.webp', count: 4 },
  { id: 6, name: 'Budget Phones', slug: 'budget-phones', icon: 'fa-indian-rupee-sign', image: 'assets/images/categories/budget-phones.webp', count: 4 },
  { id: 7, name: 'Premium Phones', slug: 'premium-phones', icon: 'fa-crown', image: 'assets/images/categories/premium-phones.webp', count: 3 },
  { id: 8, name: 'Earphones', slug: 'earphones', icon: 'fa-headphones', image: 'assets/images/categories/earphones.webp', count: 1 },
  { id: 9, name: 'Headphones', slug: 'headphones', icon: 'fa-headphones-simple', image: 'assets/images/categories/headphones.webp', count: 1 },
  { id: 10, name: 'Smartwatches', slug: 'smartwatches', icon: 'fa-clock', image: 'assets/images/categories/smartwatches.webp', count: 2 },
  { id: 11, name: 'Power Banks', slug: 'power-banks', icon: 'fa-battery-full', image: 'assets/images/categories/power-banks.webp', count: 1 },
  { id: 12, name: 'Chargers', slug: 'chargers', icon: 'fa-plug', image: 'assets/images/categories/chargers.webp', count: 1 },
  { id: 13, name: 'Mobile Covers', slug: 'mobile-covers', icon: 'fa-shield-halved', image: 'assets/images/categories/mobile-covers.webp', count: 1 },
  { id: 14, name: 'Screen Protectors', slug: 'screen-protectors', icon: 'fa-layer-group', image: 'assets/images/categories/screen-protectors.webp', count: 1 }
];

// ---- Budget Ranges ----
const budgetRanges = [
  { label: 'Under ₹10,000', min: 0, max: 10000, slug: 'under-10000' },
  { label: '₹10,000 – ₹15,000', min: 10000, max: 15000, slug: '10000-15000' },
  { label: '₹15,000 – ₹20,000', min: 15000, max: 20000, slug: '15000-20000' },
  { label: '₹20,000 – ₹30,000', min: 20000, max: 30000, slug: '20000-30000' },
  { label: '₹30,000 – ₹50,000', min: 30000, max: 50000, slug: '30000-50000' },
  { label: 'Above ₹50,000', min: 50000, max: Infinity, slug: 'above-50000' }
];

// ---- Coupons ----
const coupons = [
  { code: 'WELCOME10', description: '10% off on your first order', discountType: 'percentage', discountValue: 10, minOrder: 999, maxDiscount: 2000, expiresAt: '2026-12-31' },
  { code: 'MOBIKART500', description: 'Flat ₹500 off on orders above ₹5,000', discountType: 'flat', discountValue: 500, minOrder: 5000, maxDiscount: 500, expiresAt: '2026-12-31' },
  { code: 'PHONE15', description: '15% off on Smartphones', discountType: 'percentage', discountValue: 15, minOrder: 10000, maxDiscount: 5000, expiresAt: '2026-12-31' },
  { code: 'ACCESSORY20', description: '20% off on Accessories', discountType: 'percentage', discountValue: 20, minOrder: 499, maxDiscount: 1000, expiresAt: '2026-12-31' },
  { code: 'SUMMER2026', description: 'Summer Special: Flat ₹1,000 off on orders above ₹15,000', discountType: 'flat', discountValue: 1000, minOrder: 15000, maxDiscount: 1000, expiresAt: '2026-08-31' }
];

// ---- Announcement Messages ----
const announcements = [
  { icon: '🚚', text: 'Free Delivery on orders above ₹999' },
  { icon: '💳', text: 'No-Cost EMI available on select phones' },
  { icon: '🔒', text: '100% Secure Payments — Shop with confidence' },
  { icon: '🔄', text: '7-Day Easy Replacement Policy' },
  { icon: '🎉', text: 'Summer Sale 2026: Up to 40% off on Smartphones!' }
];

// ---- Hero Banner Slides ----
const heroSlides = [
  {
    id: 1,
    title: 'Samsung Galaxy S24 Ultra',
    subtitle: 'The Ultimate Flagship Experience',
    description: '200MP camera, S Pen, Titanium build. Redefine what a phone can do.',
    price: 119999,
    discount: '11% Off',
    cta: 'Shop Now',
    ctaLink: 'product-details.html?id=1',
    image: 'assets/images/banners/hero-s24-ultra.webp',
    bgColor: '#0f172a'
  },
  {
    id: 2,
    title: 'iPhone 15 Pro Max',
    subtitle: 'Titanium. So Strong. So Light.',
    description: 'A17 Pro chip. 5x zoom. Action button. The most powerful iPhone ever.',
    price: 149900,
    discount: '₹10,000 Off',
    cta: 'Explore Now',
    ctaLink: 'product-details.html?id=2',
    image: 'assets/images/banners/hero-iphone15pm.webp',
    bgColor: '#1a1a2e'
  },
  {
    id: 3,
    title: 'Summer Sale 2026',
    subtitle: 'Up to 40% Off on Top Brands',
    description: 'Samsung, Apple, OnePlus, Xiaomi and more. Limited time offer!',
    price: null,
    discount: 'Up to 40% Off',
    cta: 'View All Deals',
    ctaLink: 'deals.html',
    image: 'assets/images/banners/hero-summer-sale.webp',
    bgColor: '#1e3a5f'
  },
  {
    id: 4,
    title: 'OnePlus 12 5G',
    subtitle: 'Performance Meets Precision',
    description: 'Hasselblad cameras. 100W charging. Snapdragon 8 Gen 3.',
    price: 59999,
    discount: '8% Off',
    cta: 'Buy Now',
    ctaLink: 'product-details.html?id=3',
    image: 'assets/images/banners/hero-oneplus12.webp',
    bgColor: '#14532d'
  }
];

// ---- Homepage Phase 2 Data ----
const homepageData = {
  heroSlides: [
    {
      id: 'premium-flagship',
      badge: 'Flagship Fest',
      title: 'Premium phones built for everything',
      shortTitle: 'Flagship Phone Deals',
      description: 'Shop powerful 5G flagships with pro cameras, vivid displays, and flexible payment options.',
      pricePrefix: 'Starting at',
      price: 59999,
      originalPrice: 69999,
      discountText: 'Save up to Rs 10,000',
      primaryCta: 'Shop Flagships',
      primaryLink: 'products.html?subcategory=premium-phones',
      secondaryCta: 'Compare Models',
      secondaryLink: 'compare.html',
      image: 'assets/images/banners/hero-flagship-phone.webp',
      alt: 'Premium 5G smartphone promotion',
      icon: 'fa-mobile-screen-button',
      accent: 'from-slate-950 via-blue-950 to-blue-700'
    },
    {
      id: 'midrange-5g',
      badge: '5G Value Picks',
      title: 'Fast 5G phones without the flagship price',
      shortTitle: 'Smart 5G Deals',
      description: 'Find smooth-display 5G phones with dependable battery life for everyday work, study, and streaming.',
      pricePrefix: 'From',
      price: 14999,
      originalPrice: 18999,
      discountText: 'Up to 25% off',
      primaryCta: 'Explore 5G Phones',
      primaryLink: 'products.html?subcategory=5g-phones',
      secondaryCta: 'Under Rs 20,000',
      secondaryLink: 'products.html?minPrice=15000&maxPrice=20000',
      image: 'assets/images/banners/hero-midrange-5g.webp',
      alt: 'Mid-range 5G phone offer',
      icon: 'fa-signal',
      accent: 'from-blue-700 via-sky-700 to-cyan-600'
    },
    {
      id: 'camera-phone',
      badge: 'Camera Specials',
      title: 'Capture sharper nights and brighter portraits',
      shortTitle: 'Camera Phone Deals',
      description: 'Browse camera-focused phones with OIS, high-resolution sensors, and creator-friendly storage choices.',
      pricePrefix: 'Camera picks from',
      price: 27999,
      originalPrice: 34999,
      discountText: 'Extra bank offers',
      primaryCta: 'Shop Camera Phones',
      primaryLink: 'products.html?subcategory=camera-phones',
      secondaryCta: 'Buying Guide',
      secondaryLink: '#shop-categories',
      image: 'assets/images/banners/hero-camera-phone.webp',
      alt: 'Camera-focused smartphone promotion',
      icon: 'fa-camera',
      accent: 'from-slate-900 via-indigo-800 to-blue-700'
    },
    {
      id: 'accessory-sale',
      badge: 'Accessory Week',
      title: 'Complete your setup for less',
      shortTitle: 'Accessory Sale',
      description: 'Pick chargers, earbuds, power banks, cases, and screen protection for your new phone.',
      pricePrefix: 'Accessories from',
      price: 499,
      originalPrice: 999,
      discountText: 'Up to 50% off',
      primaryCta: 'Shop Accessories',
      primaryLink: 'products.html?category=mobile-accessories',
      secondaryCta: 'Power Deals',
      secondaryLink: 'products.html?category=power-banks',
      image: 'assets/images/banners/hero-accessories-sale.webp',
      alt: 'Mobile accessories sale promotion',
      icon: 'fa-headphones-simple',
      accent: 'from-slate-900 via-emerald-800 to-blue-700'
    }
  ],
  serviceHighlights: [
    { icon: 'fa-truck-fast', title: 'Free delivery', text: 'On orders above Rs 999' },
    { icon: 'fa-shield-halved', title: 'Genuine products', text: 'Trusted demo catalogue' },
    { icon: 'fa-rotate-left', title: 'Easy returns', text: '7-day replacement flow' },
    { icon: 'fa-lock', title: 'Secure payments', text: 'Encrypted checkout UI' },
    { icon: 'fa-credit-card', title: 'No-cost EMI', text: 'Flexible payment demos' },
    { icon: 'fa-headset', title: 'Support', text: 'Help across shopping steps' }
  ],
  featuredCategorySlugs: [
    'smartphones',
    '5g-phones',
    'gaming-phones',
    'camera-phones',
    'budget-phones',
    'premium-phones',
    'refurbished-phones',
    'feature-phones',
    'smartwatches',
    'earphones',
    'power-banks',
    'mobile-accessories'
  ],
  extraCategories: [
    { id: 101, name: 'Refurbished Phones', slug: 'refurbished-phones', icon: 'fa-certificate', count: 3 },
    { id: 102, name: 'Wireless Earbuds', slug: 'wireless-earbuds', icon: 'fa-ear-listen', count: 6 },
    { id: 103, name: 'Mobile Accessories', slug: 'mobile-accessories', icon: 'fa-plug-circle-bolt', count: 12 }
  ],
  budgetRanges: [
    { label: 'Under Rs 10,000', min: 0, max: 10000, text: 'Starter phones and dependable basics', icon: 'fa-indian-rupee-sign' },
    { label: 'Rs 10,000 - Rs 15,000', min: 10000, max: 15000, text: 'Balanced picks for daily use', icon: 'fa-mobile-screen' },
    { label: 'Rs 15,000 - Rs 20,000', min: 15000, max: 20000, text: 'Affordable 5G and better cameras', icon: 'fa-signal' },
    { label: 'Rs 20,000 - Rs 30,000', min: 20000, max: 30000, text: 'AMOLED displays and fast charging', icon: 'fa-bolt' },
    { label: 'Rs 30,000 - Rs 50,000', min: 30000, max: 50000, text: 'Performance phones for creators', icon: 'fa-microchip' },
    { label: 'Above Rs 50,000', min: 50000, max: null, text: 'Flagship cameras and premium design', icon: 'fa-crown' }
  ],
  popularBrandSlugs: [
    'apple',
    'samsung',
    'oneplus',
    'xiaomi',
    'redmi',
    'realme',
    'motorola',
    'nothing',
    'google',
    'vivo',
    'oppo',
    'iqoo'
  ]
};

// ---- Navigation Structure ----
const megaMenuData = {
  smartphones: {
    title: 'Smartphones',
    groups: [
      {
        heading: 'By Type',
        links: [
          { name: '5G Phones', url: 'products.html?subcategory=5g-phones' },
          { name: 'Gaming Phones', url: 'products.html?subcategory=gaming-phones' },
          { name: 'Camera Phones', url: 'products.html?subcategory=camera-phones' },
          { name: 'Budget Phones', url: 'products.html?subcategory=budget-phones' },
          { name: 'Premium Phones', url: 'products.html?subcategory=premium-phones' },
          { name: 'Foldable Phones', url: 'products.html?subcategory=foldable-phones' }
        ]
      },
      {
        heading: 'By Brand',
        links: [
          { name: 'Apple', url: 'products.html?brand=apple' },
          { name: 'Samsung', url: 'products.html?brand=samsung' },
          { name: 'OnePlus', url: 'products.html?brand=oneplus' },
          { name: 'Xiaomi', url: 'products.html?brand=xiaomi' },
          { name: 'Google', url: 'products.html?brand=google' },
          { name: 'Nothing', url: 'products.html?brand=nothing' }
        ]
      }
    ]
  },
  accessories: {
    title: 'Accessories',
    groups: [
      {
        heading: 'Protection',
        links: [
          { name: 'Cases & Covers', url: 'products.html?category=mobile-covers' },
          { name: 'Screen Protectors', url: 'products.html?category=screen-protectors' },
          { name: 'Camera Lens Protectors', url: 'products.html?subcategory=lens-protectors' }
        ]
      },
      {
        heading: 'Power & Cables',
        links: [
          { name: 'Chargers', url: 'products.html?category=chargers' },
          { name: 'Power Banks', url: 'products.html?category=power-banks' },
          { name: 'Cables & Adapters', url: 'products.html?subcategory=cables' },
          { name: 'Car Chargers', url: 'products.html?subcategory=car-chargers' }
        ]
      }
    ]
  },
  audio: {
    title: 'Audio & Wearables',
    groups: [
      {
        heading: 'Audio',
        links: [
          { name: 'True Wireless Earbuds', url: 'products.html?category=earphones' },
          { name: 'Over-Ear Headphones', url: 'products.html?category=headphones' },
          { name: 'Neckbands', url: 'products.html?subcategory=neckbands' },
          { name: 'Bluetooth Speakers', url: 'products.html?subcategory=speakers' }
        ]
      },
      {
        heading: 'Wearables',
        links: [
          { name: 'Smartwatches', url: 'products.html?category=smartwatches' },
          { name: 'Fitness Bands', url: 'products.html?subcategory=fitness-bands' },
          { name: 'Smart Rings', url: 'products.html?subcategory=smart-rings' }
        ]
      }
    ]
  },
  deals: {
    title: 'Deals & Offers',
    groups: [
      {
        heading: 'Special Deals',
        links: [
          { name: "Today's Deals", url: 'deals.html' },
          { name: 'Flash Sale', url: 'deals.html#flash-sale' },
          { name: 'Clearance Sale', url: 'deals.html#clearance' },
          { name: 'Exchange Offers', url: 'deals.html#exchange' },
          { name: 'Refurbished Phones', url: 'products.html?subcategory=refurbished' },
          { name: 'No-Cost EMI', url: 'deals.html#emi' }
        ]
      }
    ]
  }
};

// ---- Sample Reviews ----
const sampleReviews = [
  { id: 1, productId: 1, userName: 'Rajesh K.', rating: 5, title: 'Absolutely stunning phone!', text: 'The camera is incredible and battery lasts all day. S Pen is super useful for notes. Best Samsung ever!', date: '2026-05-15', verified: true, helpful: 45, images: [] },
  { id: 2, productId: 1, userName: 'Priya M.', rating: 4, title: 'Great but expensive', text: 'Everything about this phone is top-notch but the price is hard to justify. Performance and display are unmatched though.', date: '2026-04-20', verified: true, helpful: 32, images: [] },
  { id: 3, productId: 2, userName: 'Amit S.', rating: 5, title: 'Best iPhone yet', text: 'The titanium design feels amazing. Camera with 5x zoom is a game changer. Battery easily lasts a full day of heavy use.', date: '2026-06-01', verified: true, helpful: 67, images: [] },
  { id: 4, productId: 8, userName: 'Sneha R.', rating: 4, title: 'Unbelievable camera at this price', text: 'The 200MP camera takes incredibly detailed photos. 120W charging is insanely fast. Good value for money!', date: '2026-03-10', verified: true, helpful: 28, images: [] },
  { id: 5, productId: 14, userName: 'Vikram T.', rating: 5, title: 'Battery beast!', text: 'The 6000mAh battery literally lasts 2 days with normal usage. AMOLED display is beautiful at this price. Highly recommend!', date: '2026-05-22', verified: true, helpful: 51, images: [] }
];

// ---- Trending Searches ----
const trendingSearches = [
  'Samsung Galaxy S24', 'iPhone 15', 'OnePlus 12', '5G Phone Under 20000',
  'Wireless Earbuds', 'Smartwatch', 'Phone Case', 'Fast Charger',
  'Best Camera Phone 2026', 'Budget 5G Phone'
];

// ---- Deal of the Day (Product ID + timer end) ----
const dealOfTheDay = {
  productId: 4,
  endTime: new Date(new Date().getTime() + 8 * 60 * 60 * 1000).toISOString() // 8 hours from now
};

// ---- Customer Benefits ----
const customerBenefits = [
  { icon: 'fa-truck-fast', title: 'Free & Fast Delivery', description: 'Free delivery on orders above ₹999. Express delivery available.' },
  { icon: 'fa-shield-halved', title: '100% Authentic', description: 'All products are genuine with manufacturer warranty.' },
  { icon: 'fa-rotate-left', title: '7-Day Replacement', description: 'Easy replacement within 7 days if product is defective.' },
  { icon: 'fa-lock', title: 'Secure Payments', description: 'All transactions are encrypted and PCI-DSS compliant.' },
  { icon: 'fa-headset', title: '24/7 Support', description: 'Get help anytime via chat, email, or phone.' },
  { icon: 'fa-money-bill-wave', title: 'No-Cost EMI', description: 'Buy now, pay later with easy installment plans.' }
];
