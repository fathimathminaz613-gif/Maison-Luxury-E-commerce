import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://rmowgvtdtavfpjtwcwxc.supabase.co';
const SERVICE_ROLE_KEY = 'sb_secret_fjwgCh0CJFN8JvWKjKfmpA_DkhLg4io';

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

const sampleProducts = [
  {
    name: 'Silk Evening Gown',
    category: 'Clothing',
    price: 12500,
    img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80',
    tag: 'Best Seller'
  },
  {
    name: 'Diamond Stud Earrings',
    category: 'Jewelry',
    price: 45000,
    img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80',
    tag: 'Limited'
  },
  {
    name: 'Velvet Clutch Bag',
    category: 'Accessories',
    price: 5800,
    img: 'https://images.unsplash.com/photo-1566150905458-1bf1fd143c5f?auto=format&fit=crop&q=80',
    tag: 'New'
  }
];

async function seedData() {
  console.log('🌱 Seeding sample products...');
  const { error } = await supabase.from('products').insert(sampleProducts);
  if (error) {
    console.error('❌ Seeding failed:', error.message);
  } else {
    console.log('✅ Successfully added 3 sample products to your inventory.');
  }
}

seedData();
