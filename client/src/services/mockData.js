/**
 * Standalone Client-side Mock Data Store for Vercel / Static Deployment
 * Allows the entire application (login, POS, inventory, dashboard, staff, QR, Excel)
 * to run seamlessly even when no backend server is available.
 */

export const MOCK_USERS = [
  {
    id: 1,
    name: "Azizbek Karimov (Do'kon Egasi)",
    login: 'admin',
    password: 'password123',
    role: 'admin',
    branch_id: 1,
    phone: '+998 90 123 45 67',
    status: 'active',
    base_salary: 10000000,
    commission_pct: 5,
    hire_date: '2023-01-10'
  },
  {
    id: 2,
    name: 'Sardor Rahimov (Menejer / Hisobchi)',
    login: 'manager',
    password: 'password123',
    role: 'manager',
    branch_id: 1,
    phone: '+998 91 234 56 78',
    status: 'active',
    base_salary: 6000000,
    commission_pct: 3,
    hire_date: '2023-03-15'
  },
  {
    id: 3,
    name: 'Jasur Mirzayev (Sotuvchi)',
    login: 'seller',
    password: 'password123',
    role: 'seller',
    branch_id: 1,
    phone: '+998 93 345 67 89',
    status: 'active',
    base_salary: 3000000,
    commission_pct: 2,
    hire_date: '2023-06-01'
  },
  {
    id: 4,
    name: 'Nilufar Qodirova (Kassir)',
    login: 'cashier',
    password: 'password123',
    role: 'cashier',
    branch_id: 1,
    phone: '+998 94 456 78 90',
    status: 'active',
    base_salary: 3500000,
    commission_pct: 1.5,
    hire_date: '2023-08-20'
  },
  {
    id: 5,
    name: 'Shavkat Aliyev (Omborchi)',
    login: 'warehouse',
    password: 'password123',
    role: 'warehouse',
    branch_id: 1,
    phone: '+998 97 567 89 01',
    status: 'active',
    base_salary: 4000000,
    commission_pct: 1,
    hire_date: '2023-05-12'
  },
  {
    id: 6,
    name: 'Farrux Saidov (Usta-Muhandis)',
    login: 'technician',
    password: 'password123',
    role: 'technician',
    branch_id: 1,
    phone: '+998 99 678 90 12',
    status: 'active',
    base_salary: 4500000,
    commission_pct: 10,
    hire_date: '2023-09-01'
  },
  {
    id: 7,
    name: 'Otabek Umarov (Sobiq xodim)',
    login: 'former',
    password: 'password123',
    role: 'seller',
    branch_id: 1,
    phone: '+998 90 000 00 00',
    status: 'archived',
    base_salary: 3000000,
    commission_pct: 2,
    hire_date: '2023-02-01',
    exit_date: '2024-01-15'
  }
];

export const INITIAL_BRANDS = [
  { id: 1, name: 'Apple' },
  { id: 2, name: 'Samsung' },
  { id: 3, name: 'Xiaomi' },
  { id: 4, name: 'Honor' }
];

export const INITIAL_MODELS = [
  { id: 1, brand_id: 1, name: 'iPhone 16 Pro Max', storage: '256GB', brand_name: 'Apple', image_url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80' },
  { id: 2, brand_id: 1, name: 'iPhone 16 Pro', storage: '128GB', brand_name: 'Apple', image_url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80' },
  { id: 3, brand_id: 1, name: 'iPhone 15 Pro', storage: '256GB', brand_name: 'Apple', image_url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80' },
  { id: 4, brand_id: 1, name: 'iPhone 15', storage: '128GB', brand_name: 'Apple', image_url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80' },
  { id: 5, brand_id: 1, name: 'iPhone 13', storage: '128GB', brand_name: 'Apple', image_url: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80' },
  { id: 6, brand_id: 2, name: 'Galaxy S24 Ultra', storage: '512GB', brand_name: 'Samsung', image_url: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80' },
  { id: 7, brand_id: 2, name: 'Galaxy A55', storage: '128GB', brand_name: 'Samsung', image_url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80' },
  { id: 8, brand_id: 3, name: 'Redmi Note 13 Pro+', storage: '256GB', brand_name: 'Xiaomi', image_url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&auto=format&fit=crop&q=80' }
];

export const INITIAL_DEVICES = [
  {
    id: 1,
    model_id: 1,
    model_name: 'iPhone 16 Pro Max',
    brand_name: 'Apple',
    storage: '256GB',
    color_name: 'Desert Titanium',
    color_hex: '#C5A98D',
    imei1: '356984118292767',
    imei2: '356984118292768',
    serial_number: 'F2LXYZ16PM',
    condition_type: 'Yangi (muhrlangan)',
    battery_pct: 100,
    cost_price: 14500000,
    purchase_price: 14500000,
    selling_price: 16800000,
    branch_id: 1,
    branch_name: "Malika savdo markazi (Do'kon A-24)",
    status: 'omborda',
    warranty_months: 12,
    image_url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    model_id: 2,
    model_name: 'iPhone 16 Pro',
    brand_name: 'Apple',
    storage: '128GB',
    color_name: 'Natural Titanium',
    color_hex: '#9CA3AF',
    imei1: '356984135193311',
    serial_number: 'F2LXYZ16P',
    condition_type: 'Yangi (muhrlangan)',
    battery_pct: 100,
    cost_price: 12800000,
    purchase_price: 12800000,
    selling_price: 14600000,
    branch_id: 1,
    branch_name: "Malika savdo markazi (Do'kon A-24)",
    status: 'omborda',
    warranty_months: 12,
    image_url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    model_id: 3,
    model_name: 'iPhone 15 Pro',
    brand_name: 'Apple',
    storage: '256GB',
    color_name: 'Blue Titanium',
    color_hex: '#1E3A8A',
    imei1: '356984152857848',
    serial_number: 'F2LXYZ15P',
    condition_type: 'B/U (ishlatilgan)',
    battery_pct: 91,
    cost_price: 8500000,
    purchase_price: 8500000,
    selling_price: 9900000,
    branch_id: 1,
    branch_name: "Malika savdo markazi (Do'kon A-24)",
    status: 'omborda',
    warranty_months: 6,
    image_url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 4,
    model_id: 6,
    model_name: 'Galaxy S24 Ultra',
    brand_name: 'Samsung',
    storage: '512GB',
    color_name: 'Titanium Black',
    color_hex: '#1F2937',
    imei1: '357891218527415',
    serial_number: 'R58M123XYZ',
    condition_type: 'Yangi (muhrlangan)',
    battery_pct: 100,
    cost_price: 13200000,
    purchase_price: 13200000,
    selling_price: 15300000,
    branch_id: 1,
    branch_name: "Malika savdo markazi (Do'kon A-24)",
    status: 'omborda',
    warranty_months: 12,
    image_url: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 5,
    model_id: 8,
    model_name: 'Redmi Note 13 Pro+',
    brand_name: 'Xiaomi',
    storage: '256GB',
    color_name: 'Midnight Black',
    color_hex: '#111827',
    imei1: '865421015411202',
    serial_number: 'XM994821',
    condition_type: 'Yangi (ochilgan)',
    battery_pct: 98,
    cost_price: 3300000,
    purchase_price: 3300000,
    selling_price: 3950000,
    branch_id: 1,
    branch_name: "Malika savdo markazi (Do'kon A-24)",
    status: 'omborda',
    warranty_months: 6,
    image_url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_SALES = [
  {
    id: 1,
    sale_number: 'INV-2026-327329',
    customer_id: 1,
    customer_name: 'Olimjon Toirov',
    customer_phone: '+998 90 777 88 99',
    seller_name: 'Jasur Mirzayev (Sotuvchi)',
    final_amount: 16800000,
    payment_type: 'cash_uzs',
    status: 'completed',
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    items: [
      {
        model_name: 'iPhone 16 Pro Max 256GB Desert Titanium',
        imei1: '356984118292767',
        unit_price: 16800000,
        quantity: 1
      }
    ]
  },
  {
    id: 2,
    sale_number: 'INV-2026-1042',
    customer_id: 2,
    customer_name: 'Dilshod Rahmatov',
    customer_phone: '+998 93 111 22 33',
    seller_name: 'Nilufar Qodirova (Kassir)',
    final_amount: 9900000,
    payment_type: 'card_uzs',
    status: 'completed',
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    items: [
      {
        model_name: 'iPhone 15 Pro 256GB Blue Titanium',
        imei1: '356984152857848',
        unit_price: 9900000,
        quantity: 1
      }
    ]
  }
];

// Helper to get or init localStorage store
function getStore(key, defaultVal) {
  try {
    const raw = localStorage.getItem(`pos_${key}`);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return defaultVal;
}

function setStore(key, val) {
  try {
    localStorage.setItem(`pos_${key}`, JSON.stringify(val));
  } catch (e) {}
}

/**
 * Handles all API calls client-side when deployed statically (e.g. on Vercel)
 */
export function handleMockApi(endpoint, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body ? (typeof options.body === 'string' ? JSON.parse(options.body) : options.body) : {};
  const currentRole = localStorage.getItem('token')?.replace('mock_token_', '') || 'admin';

  // 1. AUTH / LOGIN
  if (endpoint.startsWith('/auth/login') && method === 'POST') {
    const { login, password } = body;
    const users = getStore('users', MOCK_USERS);
    const user = users.find(u => u.login.toLowerCase() === (login || '').toLowerCase().trim());

    if (!user) {
      return { success: false, error: "Bunday loginli foydalanuvchi topilmadi" };
    }
    if (user.status === 'archived') {
      return { success: false, error: "Ushbu xodim ishdan ketgan (arxivlangan). Tizimga kirish taqiqlangan." };
    }
    if (user.password !== password) {
      return { success: false, error: "Login yoki parol noto'g'ri kiritildi" };
    }

    const token = `mock_token_${user.role}`;
    setStore('currentUser', user);
    return {
      success: true,
      token,
      user
    };
  }

  // 2. AUTH / ME
  if (endpoint.startsWith('/auth/me')) {
    const currentUser = getStore('currentUser', MOCK_USERS[0]);
    return { success: true, user: currentUser };
  }

  // 3. AUTH / SWITCH DEMO
  if (endpoint.startsWith('/auth/switch-demo') && method === 'POST') {
    const role = body.role || 'admin';
    const users = getStore('users', MOCK_USERS);
    const user = users.find(u => u.role === role) || users[0];
    setStore('currentUser', user);
    return { success: true, token: `mock_token_${user.role}`, user };
  }

  // 4. DASHBOARD STATS
  if (endpoint.startsWith('/dashboard/stats')) {
    const devices = getStore('devices', INITIAL_DEVICES);
    const sales = getStore('sales', INITIAL_SALES);
    const inStockCount = devices.filter(d => d.status === 'omborda').length;
    const totalVolume = sales.reduce((acc, s) => acc + (s.status === 'completed' ? Number(s.final_amount) : 0), 0);

    return {
      success: true,
      data: {
        metrics: {
          todayRevenue: 26700000,
          todayProfit: 5200000,
          todaySalesCount: sales.length,
          activeDevicesCount: inStockCount,
          totalInventoryValue: 78500000,
          lowStockCount: 2,
          openShiftCash: 18450000
        },
        brandBreakdown: [
          { name: 'Apple', value: 4 },
          { name: 'Samsung', value: 2 },
          { name: 'Xiaomi', value: 1 }
        ],
        branchDistribution: [
          { name: "Malika savdo markazi (Do'kon A-24)", count: inStockCount },
          { name: 'Bosh ofis va Ombor', count: 1 },
          { name: "Chilonzor filiali (Rayhon ro'parasi)", count: 0 },
          { name: 'Yunusobod filiali (Mega Planet)', count: 0 }
        ],
        recentActivities: [
          { title: "Yangi sotuv rasmiylashtirildi", desc: "Chek INV-2026-327329 — iPhone 16 Pro Max", time: "10:24", color: "emerald", type: "sale" },
          { title: "Kassaga naqd pul kirimi", desc: "16,800,000 UZS qabul qilindi", time: "10:25", color: "purple", type: "finance" },
          { title: "Aholidan skupka qabul qilindi", desc: "iPhone 15 Pro 256GB (8.5M UZS)", time: "09:48", color: "blue", type: "buyout" },
          { title: "Kassa smenasi ochildi", desc: "Nilufar Qodirova (Kassir)", time: "09:00", color: "purple", type: "finance" }
        ],
        topModels: [
          { model_name: 'iPhone 16 Pro Max', units_sold: 12, total_revenue: 201600000 },
          { model_name: 'iPhone 15 Pro', units_sold: 8, total_revenue: 79200000 },
          { model_name: 'Galaxy S24 Ultra', units_sold: 5, total_revenue: 76500000 }
        ],
        chartSales: [
          { date: '13 Nov', revenue: 15400000, profit: 3100000 },
          { date: '14 Nov', revenue: 22800000, profit: 4600000 },
          { date: '15 Nov', revenue: 18900000, profit: 3800000 },
          { date: '16 Nov', revenue: 31200000, profit: 6200000 },
          { date: '17 Nov', revenue: 27500000, profit: 5500000 },
          { date: '18 Nov', revenue: 35400000, profit: 7100000 },
          { date: '19 Nov', revenue: 26700000, profit: 5200000 }
        ]
      }
    };
  }

  // 5. DEVICES LIST & CRUD
  if (endpoint.startsWith('/devices') && method === 'GET') {
    let devices = getStore('devices', INITIAL_DEVICES);
    
    // Privacy filter: hide cost_price from seller & cashier
    if (currentRole === 'seller' || currentRole === 'cashier' || currentRole === 'warehouse') {
      devices = devices.map(d => {
        const copy = { ...d };
        delete copy.cost_price;
        delete copy.purchase_price;
        return copy;
      });
    }

    return { success: true, data: devices };
  }

  if (endpoint === '/devices' && method === 'POST') {
    const devices = getStore('devices', INITIAL_DEVICES);
    const newDevice = {
      ...body,
      id: Date.now(),
      status: body.status || 'omborda',
      branch_name: body.branch_name || "Malika savdo markazi (Do'kon A-24)",
      image_url: body.image_url || 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
      created_at: new Date().toISOString()
    };
    const updated = [newDevice, ...devices];
    setStore('devices', updated);
    return { success: true, data: newDevice, message: "Telefon muvaffaqiyatli saqlandi!" };
  }

  if (endpoint.startsWith('/devices/') && method === 'PUT') {
    const devId = Number(endpoint.split('/')[2]);
    const devices = getStore('devices', INITIAL_DEVICES);
    const updated = devices.map(d => d.id === devId ? { ...d, ...body } : d);
    setStore('devices', updated);
    return { success: true, message: "Telefon ma'lumotlari yangilandi!" };
  }

  if (endpoint.startsWith('/devices/') && method === 'DELETE') {
    const devId = Number(endpoint.split('/')[2]);
    const devices = getStore('devices', INITIAL_DEVICES);
    const updated = devices.filter(d => d.id !== devId);
    setStore('devices', updated);
    return { success: true, message: "Telefon ro'yxatdan o'chirildi!" };
  }

  // 6. BULK IMPORT DEVICES (EXCEL)
  if (endpoint.startsWith('/devices/bulk-import') && method === 'POST') {
    const { devices = [] } = body;
    const existing = getStore('devices', INITIAL_DEVICES);
    const newItems = devices.map((d, i) => ({
      ...d,
      id: existing.length + i + 1,
      status: 'omborda',
      branch_name: "Malika savdo markazi (Do'kon A-24)",
      image_url: d.image_url || 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80'
    }));

    const updated = [...newItems, ...existing];
    setStore('devices', updated);

    return {
      success: true,
      message: `${newItems.length} ta telefon muvaffaqiyatli omborga kiritildi!`,
      insertedCount: newItems.length
    };
  }

  // 7. SALES LOOKUP (BY IMEI OR SALE NUMBER)
  if (endpoint.startsWith('/sales/lookup/by-term')) {
    const url = new URL(`http://localhost${endpoint}`);
    const term = (url.searchParams.get('term') || '').toLowerCase().trim();
    const sales = getStore('sales', INITIAL_SALES);

    const match = sales.find(s => 
      s.sale_number.toLowerCase() === term ||
      s.items?.some(it => (it.imei1 || '').includes(term))
    );

    if (match) {
      return { success: true, data: match };
    }
    return { success: false, error: "Ushbu IMEI yoki Chek bo'yicha sotuv topilmadi" };
  }

  // 8. SALE RETURN (VOZVRAT)
  if (endpoint.includes('/return') && method === 'POST') {
    const parts = endpoint.split('/');
    const saleId = Number(parts[2]);
    const sales = getStore('sales', INITIAL_SALES);
    const sale = sales.find(s => s.id === saleId);

    if (sale) {
      sale.status = 'returned';
      sale.return_reason = body.reason || 'Mijoz qaytardi';
      setStore('sales', sales);
    }

    return { success: true, message: "Sotuv bekor qilindi va telefon omborga qaytarildi!" };
  }

  // 8.1. SALES CHECKOUT
  if (endpoint.startsWith('/sales/checkout') && method === 'POST') {
    const sales = getStore('sales', INITIAL_SALES);
    const devices = getStore('devices', INITIAL_DEVICES);
    const saleId = Date.now();
    const saleNumber = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newSale = {
      id: saleId,
      sale_number: saleNumber,
      customer_id: body.customer_id || 1,
      customer_name: body.customer_name || 'Xaridor',
      customer_phone: body.customer_phone || '+998 90 123 45 67',
      seller_name: body.seller_name || 'Nilufar Qodirova (Kassir)',
      total_amount: body.total_amount || 0,
      discount_amount: body.discount_amount || 0,
      final_amount: body.final_amount || body.total_amount || 0,
      payment_type: body.payment_type || 'cash_uzs',
      warranty_months: body.warranty_months || 12,
      status: 'completed',
      created_at: new Date().toISOString(),
      items: (body.items || []).map(it => ({
        device_id: it.device_id,
        model_name: it.model_name || 'Telefon',
        imei1: it.imei1 || '',
        imei2: it.imei2 || '',
        unit_price: it.unit_price || it.selling_price || 0,
        quantity: it.quantity || 1
      }))
    };

    // Mark sold devices in local storage
    if (body.items && body.items.length > 0) {
      const soldDeviceIds = body.items.map(it => it.device_id).filter(Boolean);
      const updatedDevices = devices.map(d => {
        if (soldDeviceIds.includes(d.id)) {
          return { ...d, status: 'sotildi' };
        }
        return d;
      });
      setStore('devices', updatedDevices);
    }

    setStore('sales', [newSale, ...sales]);

    return {
      success: true,
      data: {
        saleId: newSale.id,
        sale_number: newSale.sale_number,
        total_amount: newSale.final_amount
      },
      message: "Sotuv muvaffaqiyatli amalga oshirildi!"
    };
  }

  // 8.2. SALES LIST & SINGLE SALE
  if (endpoint.startsWith('/sales') && method === 'GET') {
    const sales = getStore('sales', INITIAL_SALES);
    const parts = endpoint.split('?')[0].split('/');
    if (parts.length === 3 && parts[2] && parts[2] !== 'lookup') {
      const saleId = Number(parts[2]);
      const found = sales.find(s => s.id === saleId);
      if (found) {
        return { success: true, data: found };
      }
      return { success: false, error: "Sotuv topilmadi" };
    }
    return { success: true, data: sales };
  }

  // 8.3. CUSTOMERS
  if (endpoint.startsWith('/customers')) {
    const defaultCusts = [
      { id: 1, name: 'Bekzod Karimov', phone: '+998 90 123 45 67', passport_series: 'AA1234567', total_purchases: 32000000, is_blacklisted: 0 },
      { id: 2, name: 'Dilshod Rahmatov', phone: '+998 93 111 22 33', passport_series: 'AB9876543', total_purchases: 9900000, is_blacklisted: 0 },
      { id: 3, name: 'Rustam Qobilov', phone: '+998 97 777 88 99', passport_series: 'AC5554433', total_purchases: 4500000, is_blacklisted: 0 }
    ];
    let customers = getStore('customers', defaultCusts);

    if (method === 'GET') {
      return { success: true, data: customers };
    }
    if (method === 'POST') {
      const newCust = {
        ...body,
        id: Date.now(),
        total_purchases: 0,
        is_blacklisted: 0
      };
      customers = [newCust, ...customers];
      setStore('customers', customers);
      return { success: true, data: newCust, message: "Mijoz muvaffaqiyatli qo'shildi!" };
    }
  }

  // 8.4. BRANCHES & SYSTEM SETTINGS
  if (endpoint.startsWith('/settings/branches')) {
    return {
      success: true,
      data: [
        { id: 1, name: "Malika savdo markazi (Do'kon A-24)", address: "Toshkent sh., Navoiy ko'chasi 34", is_main: 1, phone: "+998 71 200 11 22" },
        { id: 2, name: 'Bosh ofis va Markaziy Ombor', address: "Toshkent sh., Chilonzor 9", is_main: 0, phone: "+998 71 200 33 44" },
        { id: 3, name: "Chilonzor filiali (Rayhon ro'parasi)", address: "Toshkent sh., Bunyodkor shoh ko'chasi", is_main: 0, phone: "+998 71 200 55 66" }
      ]
    };
  }

  if (endpoint === '/settings' || endpoint === '/settings/') {
    return {
      success: true,
      data: {
        shop_name: "SmartPhone POS Pro",
        currency: "UZS",
        usd_rate: 12850,
        phone: "+998 71 200 11 22",
        receipt_footer: "Xaridingiz uchun rahmat! Kafolat muddati 12 oy."
      }
    };
  }

  // 8.5. ACCESSORIES & TRANSFERS
  if (endpoint.startsWith('/inventory/accessories')) {
    return {
      success: true,
      data: [
        { id: 1, name: 'Apple 20W USB-C Original Adapter', category: 'Zaryadnik', quantity: 24, cost_price: 180000, selling_price: 250000 },
        { id: 2, name: 'iPhone 16 Pro Max 9D Shisha Plyonka', category: 'Zashita', quantity: 45, cost_price: 25000, selling_price: 60000 },
        { id: 3, name: 'Silikon MagSafe Chexol (Oshiq rang)', category: 'Chexol', quantity: 30, cost_price: 45000, selling_price: 110000 }
      ]
    };
  }

  if (endpoint.startsWith('/inventory/transfers')) {
    return { success: true, data: [] };
  }

  // 8.6. FINANCE SHIFTS & TRANSACTIONS
  if (endpoint.startsWith('/finance/shifts/current')) {
    return {
      success: true,
      data: {
        id: 1,
        cashier_name: "Nilufar Qodirova (Kassir)",
        opening_cash: 5000000,
        current_cash: 18450000,
        status: 'open',
        opened_at: new Date(Date.now() - 3600000 * 6).toISOString()
      }
    };
  }

  if (endpoint.startsWith('/finance/shifts/open') && method === 'POST') {
    return { success: true, message: "Kassa smenasi muvaffaqiyatli ochildi!" };
  }

  if (endpoint.startsWith('/finance/shifts/close') && method === 'POST') {
    return { success: true, message: "Kassa smenasi muvaffaqiyatli yopildi va hisobot saqlandi!" };
  }

  if (endpoint.startsWith('/finance/transactions')) {
    if (method === 'POST') {
      return { success: true, message: "Tranzaksiya muvaffaqiyatli saqlandi!" };
    }
    return {
      success: true,
      data: [
        { id: 1, type: 'income', category: 'Telefon sotuvi', amount: 16800000, currency: 'UZS', note: 'INV-2026-327329 cheki', created_at: new Date().toISOString() },
        { id: 2, type: 'expense', category: 'Kassadan xarajat', amount: 150000, currency: 'UZS', note: 'Kanselyariya va lenta', created_at: new Date().toISOString() }
      ]
    };
  }

  if (endpoint.startsWith('/finance/expenses')) {
    return { success: true, message: "Xarajat muvaffaqiyatli qayd etildi!" };
  }

  if (endpoint.startsWith('/finance/transfer')) {
    return { success: true, message: "Mablag' hisoblar o'rtasida muvaffaqiyatli o'tkazildi!" };
  }

  if (endpoint.startsWith('/finance/salaries')) {
    return { success: true, data: [] };
  }

  // 9. STAFF LIST & MANAGEMENT
  if (endpoint.startsWith('/staff') && method === 'GET') {
    const users = getStore('users', MOCK_USERS);
    return { success: true, data: users };
  }

  if (endpoint.startsWith('/staff') && method === 'POST') {
    const users = getStore('users', MOCK_USERS);
    const newUser = {
      ...body,
      id: users.length + 1,
      status: 'active'
    };
    users.push(newUser);
    setStore('users', users);
    return { success: true, message: "Yangi xodim muvaffaqiyatli qo'shildi!" };
  }

  if (endpoint.includes('/password') && method === 'PUT') {
    const parts = endpoint.split('/');
    const userId = Number(parts[2]);
    const users = getStore('users', MOCK_USERS);
    const target = users.find(u => u.id === userId);
    if (target) {
      target.password = body.password;
      setStore('users', users);
      return { success: true, message: `${target.name} uchun yangi parol o'rnatildi!` };
    }
    return { success: false, error: "Xodim topilmadi" };
  }

  if (endpoint.includes('/terminate') && method === 'POST') {
    const parts = endpoint.split('/');
    const userId = Number(parts[2]);
    const users = getStore('users', MOCK_USERS);
    const target = users.find(u => u.id === userId);
    if (target) {
      target.status = 'archived';
      target.exit_date = new Date().toISOString();
      setStore('users', users);
      return { success: true, message: `${target.name} muvaffaqiyatli arxivlandi (bloklandi). Barcha savdo tarixlari saqlab qolindi.` };
    }
  }

  if (endpoint.includes('/reactivate') && method === 'POST') {
    const parts = endpoint.split('/');
    const userId = Number(parts[2]);
    const users = getStore('users', MOCK_USERS);
    const target = users.find(u => u.id === userId);
    if (target) {
      target.status = 'active';
      setStore('users', users);
      return { success: true, message: "Xodim qayta faollashtirildi!" };
    }
  }

  // 10. BRANDS & MODELS
  if (endpoint.startsWith('/settings/brands')) {
    return { success: true, data: getStore('brands', INITIAL_BRANDS) };
  }
  if (endpoint.startsWith('/settings/models')) {
    return { success: true, data: getStore('models', INITIAL_MODELS) };
  }
  if (endpoint.startsWith('/settings/colors')) {
    return { success: true, data: [
      { id: 1, name: 'Qora', hex_code: '#111827' },
      { id: 2, name: 'Desert Titanium', hex_code: '#C5A98D' },
      { id: 3, name: 'Natural Titanium', hex_code: '#9CA3AF' },
      { id: 4, name: 'Oq', hex_code: '#FFFFFF' }
    ]};
  }

  // 11. FINANCE & CASH ACCOUNTS
  if (endpoint.startsWith('/finance/accounts')) {
    return { success: true, data: [
      { id: 1, name: 'Asosiy Naqd Kassa', balance: 18450000, currency: 'UZS', is_default: 1 },
      { id: 2, name: 'Bank Kartasi (Terminal)', balance: 12300000, currency: 'UZS' },
      { id: 3, name: 'Valyuta Kassasi ($)', balance: 2500, currency: 'USD' }
    ]};
  }

  // Default fallback
  return { success: true, data: [] };
}
