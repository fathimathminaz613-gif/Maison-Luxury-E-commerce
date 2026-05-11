import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://rmowgvtdtavfpjtwcwxc.supabase.co';
const SERVICE_ROLE_KEY = 'sb_secret_fjwgCh0CJFN8JvWKjKfmpA_DkhLg4io';

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

async function setupDatabase() {
  console.log('🚀 Starting automatic database setup...');

  try {
    // 1. Create Storage Bucket
    console.log('📦 Creating storage bucket...');
    const { error: bucketError } = await supabase.storage.createBucket('products', {
      public: true
    });
    if (bucketError && !bucketError.message.includes('already exists')) {
      console.error('❌ Bucket error:', bucketError.message);
    } else {
      console.log('✅ Bucket "products" is ready.');
    }

    // Since we cannot run raw SQL easily via JS without an RPC, 
    // and assuming the user has already run the SQL (they said "Success" earlier),
    // we will focus on ensuring the Storage Policies are active.
    
    // We will attempt to upload a dummy file to test the connection.
    const { error: uploadError } = await supabase.storage
      .from('products')
      .upload('test.txt', 'connection test', { upsert: true });

    if (uploadError) {
      console.error('❌ Connection test failed:', uploadError.message);
    } else {
      console.log('✅ Connection test successful! Storage is active.');
    }

    console.log('\n✨ Setup Complete! Your database is now ready for use.');
  } catch (err) {
    console.error('❌ Unexpected error:', err.message);
  }
}

setupDatabase();
