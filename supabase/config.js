// ============================================================================
// Konfigurasi Koneksi Supabase (Terpisah dari logika aplikasi)
// 1. Buka Supabase Dashboard -> Project Settings -> API
// 2. Salin "Project URL" dan "anon public" key ke bawah ini
//    (Atau masukkan langsung melalui menu Pengaturan -> Database Supabase)
// ============================================================================

window.USAHACERDAS_SUPABASE_CONFIG = {
  url: '',      // Contoh: 'https://xxxxxxxxxxxx.supabase.co'
  anonKey: '',  // Contoh: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
  autoSync: true
};
