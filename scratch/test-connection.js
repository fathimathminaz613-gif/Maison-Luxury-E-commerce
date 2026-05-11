import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://rmowgvtdtavfpjtwcwxc.supabase.co';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdWJhc2FzZSIsInJlZiI6InJtb3dndnRkdGF2ZnBqdHdjd3hjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzOTAwNzUsImV4cCI6MjA5Mzk2NjA3NX0.XlZLiq7kC9wUgbyJaTe8Rzqm5m4fwUU4R_wnSH5iewc';

const supabase = createClient(SUPABASE_URL, ANON_KEY);

async function checkConnection() {
  console.log('🔍 Testing Supabase connection...');
  
  try {
    // Attempt to read from products table
    const { data, error } = await supabase
      .from('products')
      .select('count', { count: 'exact', head: true });

    if (error) {
      console.error('❌ Connection Failed:', error.message);
      if (error.message.includes('JWT')) {
        console.log('💡 Tip: This confirms the API key is still being rejected by Supabase.');
      }
    } else {
      console.log('✅ Connection Success! The database is responding correctly.');
    }
  } catch (err) {
    console.error('❌ Unexpected error:', err.message);
  }
}

checkConnection();
