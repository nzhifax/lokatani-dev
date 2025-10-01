import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Auth
      login: 'Login',
      register: 'Register',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      name: 'Name',
      phone: 'Phone',
      address: 'Address',
      role: 'Role',
      farmer: 'Farmer',
      buyer: 'Buyer',
      loginButton: 'Login',
      registerButton: 'Register',
      logout: 'Logout',
      
      // Navigation
      home: 'Home',
      cart: 'Cart',
      profile: 'Profile',
      
      // Home/Marketplace
      searchProducts: 'Search products...',
      categories: 'Categories',
      allCategories: 'All Categories',
      leafyVegetables: 'Leafy Vegetables',
      rootVegetables: 'Root Vegetables',
      flowers: 'Flowers',
      stems: 'Stems',
      pods: 'Pods',
      sortBy: 'Sort by',
      distance: 'Distance',
      price: 'Price',
      newest: 'Newest',
      
      // Product
      productDetails: 'Product Details',
      quantity: 'Quantity',
      addToCart: 'Add to Cart',
      buyNow: 'Buy Now',
      seller: 'Seller',
      location: 'Location',
      
      // Cart
      shoppingCart: 'Shopping Cart',
      subtotal: 'Subtotal',
      checkout: 'Checkout',
      removeItem: 'Remove Item',
      
      // Transaction
      transaction: 'Transaction',
      paymentMethod: 'Payment Method',
      bankTransfer: 'Bank Transfer',
      cod: 'Cash on Delivery',
      orderSummary: 'Order Summary',
      total: 'Total',
      placeOrder: 'Place Order',
      
      // Profile
      editProfile: 'Edit Profile',
      settings: 'Settings',
      theme: 'Theme',
      language: 'Language',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      
      // Validation
      requiredField: 'This field is required',
      invalidEmail: 'Please enter a valid email',
      passwordTooShort: 'Password must be at least 6 characters',
      passwordsDoNotMatch: 'Passwords do not match',
      
      // Status
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      loginSuccess: 'Login successful!',
      registerSuccess: 'Registration successful!',
      loginError: 'Invalid email or password',
      registerError: 'Registration failed. Please try again.',
    }
  },
  id: {
    translation: {
      // Auth
      login: 'Masuk',
      register: 'Daftar',
      email: 'Email',
      password: 'Kata Sandi',
      confirmPassword: 'Konfirmasi Kata Sandi',
      name: 'Nama',
      phone: 'Telepon',
      address: 'Alamat',
      role: 'Peran',
      farmer: 'Petani',
      buyer: 'Pembeli',
      loginButton: 'Masuk',
      registerButton: 'Daftar',
      logout: 'Keluar',
      
      // Navigation
      home: 'Beranda',
      cart: 'Keranjang',
      profile: 'Profil',
      
      // Home/Marketplace
      searchProducts: 'Cari produk...',
      categories: 'Kategori',
      allCategories: 'Semua Kategori',
      leafyVegetables: 'Sayuran Daun',
      rootVegetables: 'Umbi-umbian',
      flowers: 'Bunga',
      stems: 'Batang',
      pods: 'Polong',
      sortBy: 'Urutkan',
      distance: 'Jarak',
      price: 'Harga',
      newest: 'Terbaru',
      
      // Product
      productDetails: 'Detail Produk',
      quantity: 'Jumlah',
      addToCart: 'Tambah ke Keranjang',
      buyNow: 'Beli Sekarang',
      seller: 'Penjual',
      location: 'Lokasi',
      
      // Cart
      shoppingCart: 'Keranjang Belanja',
      subtotal: 'Subtotal',
      checkout: 'Checkout',
      removeItem: 'Hapus Item',
      
      // Transaction
      transaction: 'Transaksi',
      paymentMethod: 'Metode Pembayaran',
      bankTransfer: 'Transfer Bank',
      cod: 'Bayar di Tempat',
      orderSummary: 'Ringkasan Pesanan',
      total: 'Total',
      placeOrder: 'Buat Pesanan',
      
      // Profile
      editProfile: 'Edit Profil',
      settings: 'Pengaturan',
      theme: 'Tema',
      language: 'Bahasa',
      lightMode: 'Mode Terang',
      darkMode: 'Mode Gelap',
      
      // Validation
      requiredField: 'Bidang ini wajib diisi',
      invalidEmail: 'Silakan masukkan email yang valid',
      passwordTooShort: 'Kata sandi harus minimal 6 karakter',
      passwordsDoNotMatch: 'Kata sandi tidak cocok',
      
      // Status
      loading: 'Memuat...',
      error: 'Kesalahan',
      success: 'Berhasil',
      loginSuccess: 'Login berhasil!',
      registerSuccess: 'Pendaftaran berhasil!',
      loginError: 'Email atau kata sandi tidak valid',
      registerError: 'Pendaftaran gagal. Silakan coba lagi.',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;