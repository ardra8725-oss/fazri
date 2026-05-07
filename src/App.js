
import { useState, useEffect, useRef, useCallback } from "react";
import {
  ShoppingCart, X, Plus, Minus, Star, ChevronDown, ChevronUp,
  Leaf, Heart, Zap, Shield, Search, Filter, Sun, Moon,
  Phone, Mail, MapPin, Instagram, MessageCircle, Package,
  CheckCircle, ArrowRight, Truck, Clock, Award, Users,
  Sparkles, Menu, Bell, ChevronRight, Eye, Flame
} from "lucide-react";

// ─── CONFIG ───────────────────────────────────────────────────────────────────
const BUSINESS = {
  name: "Verdura",
  tagline: "Fresh Living Microgreens",
  whatsapp: "6281234567890",
  instagram: "verdura.microgreens",
  shopee: "https://shopee.co.id/verdura_microgreens",
  tokopedia: "https://tokopedia.com/verdura-microgreens",
  address: "Cisauk, Tangerang Selatan, Banten",
  email: "hello@verdura.id",
  maps: "https://maps.google.com",
};

const PRODUCTS = [
  {
    id: 1, name: "Broccoli Microgreens", category: "cruciferous",
    price: 25000, originalPrice: 32000,
    weight: "100g", rating: 4.9, reviews: 214, sold: 1240,
    badge: "Best Seller",
    color: "from-emerald-400 to-green-600",
    emoji: "🥦",
    description: "Kaya sulforaphane & antioksidan kuat. Rasa segar ringan dengan nutrisi 40x lebih tinggi dari brokoli dewasa.",
    benefits: ["Antioksidan tinggi", "Anti-inflamasi", "Detox alami"],
    nutrients: { protein: "3.5g", fiber: "2.1g", vitC: "93mg", vitK: "45µg" },
    tags: ["Populer", "Detox", "Antioksidan"],
  },
  {
    id: 2, name: "Sunflower Shoots", category: "seeds",
    price: 22000, originalPrice: null,
    weight: "100g", rating: 4.8, reviews: 178, sold: 890,
    badge: "Favorit",
    color: "from-yellow-400 to-amber-500",
    emoji: "🌻",
    description: "Biji matahari muda yang renyah dan gurih. Tinggi protein nabati dan vitamin E untuk kesehatan kulit.",
    benefits: ["Protein nabati", "Vitamin E", "Renyah & gurih"],
    nutrients: { protein: "5.5g", fiber: "3.2g", vitE: "8mg", magnesium: "58mg" },
    tags: ["Protein", "Kulit Sehat"],
  },
  {
    id: 3, name: "Radish Microgreens", category: "cruciferous",
    price: 20000, originalPrice: null,
    weight: "100g", rating: 4.7, reviews: 142, sold: 672,
    badge: null,
    color: "from-pink-400 to-red-500",
    emoji: "🌱",
    description: "Rasa pedas segar yang unik. Tinggi vitamin C dan folat untuk sistem imun optimal.",
    benefits: ["Imun booster", "Tinggi folat", "Rasa unik"],
    nutrients: { protein: "2.9g", vitC: "75mg", folate: "68µg", calcium: "35mg" },
    tags: ["Imunitas", "Pedas"],
  },
  {
    id: 4, name: "Pea Shoots", category: "legumes",
    price: 23000, originalPrice: 28000,
    weight: "100g", rating: 4.9, reviews: 203, sold: 1105,
    badge: "Promo",
    color: "from-lime-400 to-green-500",
    emoji: "🫛",
    description: "Tunas kacang polong yang manis dan renyah. Sempurna untuk salad, smoothie, dan topping makanan sehat.",
    benefits: ["Manis alami", "Folat tinggi", "Serbaguna"],
    nutrients: { protein: "4.8g", vitA: "180µg", vitC: "55mg", folate: "90µg" },
    tags: ["Salad", "Smoothie", "Manis"],
  },
  {
    id: 5, name: "Wheatgrass", category: "grains",
    price: 28000, originalPrice: null,
    weight: "100g", rating: 4.6, reviews: 97, sold: 445,
    badge: "Premium",
    color: "from-green-500 to-teal-600",
    emoji: "🌾",
    description: "Rumput gandum segar untuk juice detox. Klorofil super tinggi untuk alkalinisasi tubuh dan energi.",
    benefits: ["Detox klorofil", "Energi alami", "Alkaline"],
    nutrients: { chlorophyll: "70mg", vitA: "420µg", vitE: "15mg", iron: "4.2mg" },
    tags: ["Juice", "Detox", "Premium"],
  },
  {
    id: 6, name: "Amaranth Microgreens", category: "leafy",
    price: 26000, originalPrice: 30000,
    weight: "100g", rating: 4.8, reviews: 88, sold: 320,
    badge: "Baru",
    color: "from-purple-400 to-pink-500",
    emoji: "💜",
    description: "Microgreens ungu eksotis kaya betasianin dan lisin. Cocok untuk garnish dan bowls premium.",
    benefits: ["Antioksidan ungu", "Lisin lengkap", "Estetik"],
    nutrients: { protein: "3.8g", lysine: "0.9g", betacyanin: "high", vitK: "52µg" },
    tags: ["Premium", "Garnish", "Estetik"],
  },
];

const PLANS = [
  {
    id: "weekly", name: "Langganan Mingguan", icon: "🌿",
    price: 85000, original: 110000, period: "/ minggu",
    features: ["3 jenis microgreens", "Panen segar setiap Senin", "Free ongkir Cisauk & sekitar", "Panduan resep mingguan"],
    popular: false,
  },
  {
    id: "biweekly", name: "Langganan 2x Seminggu", icon: "🌱",
    price: 150000, original: 200000, period: "/ minggu",
    features: ["5 jenis microgreens", "Pengiriman Senin & Kamis", "Free ongkir se-Tangsel", "Panduan nutrisi & resep", "Prioritas pre-order varian baru"],
    popular: true,
  },
  {
    id: "monthly", name: "Paket Bulanan", icon: "🥗",
    price: 290000, original: 400000, period: "/ bulan",
    features: ["Semua varian tersedia", "Pengiriman 3x seminggu", "Free ongkir Jabodetabek", "Konsultasi nutrisi 1x", "Diskon 15% pembelian extra", "Gift box eksklusif"],
    popular: false,
  },
];

const TESTIMONIALS = [
  { name: "Siti Rahayu", role: "Ahli Gizi", avatar: "SR", rating: 5, text: "Kualitas microgreens Verdura konsisten banget! Sudah 3 bulan berlangganan dan setiap pengiriman selalu segar. Sangat recommended buat yang mau mulai hidup sehat.", location: "Serpong, Tangsel" },
  { name: "Ahmad Fauzi", role: "Personal Trainer", avatar: "AF", rating: 5, text: "Sebagai trainer, saya rekomendasikan Verdura ke semua klien saya. Broccoli microgreens-nya luar biasa untuk recovery setelah workout. Pengiriman tepat waktu!", location: "Bintaro, Tangsel" },
  { name: "Diana Putri", role: "Food Blogger", avatar: "DP", rating: 5, text: "Pea shoots dari Verdura bikin foto makanan makin cantik dan tetap sehat! Followers saya langsung tanya belinya dimana. Packaging-nya juga super cute dan eco-friendly.", location: "Pamulang, Tangsel" },
  { name: "Rizky Pratama", role: "Dokter", avatar: "RP", rating: 4, text: "Dari sisi medis, kandungan nutrisi microgreens memang jauh di atas sayuran biasa. Verdura menyediakan produk yang terpercaya dengan harga yang sangat terjangkau.", location: "Pondok Aren, Tangsel" },
];

const FAQS = [
  { q: "Apa itu microgreens dan bedanya dengan sprout?", a: "Microgreens adalah tanaman muda yang dipanen setelah kotiledon (daun benih) tumbuh penuh, biasanya 7-14 hari setelah tanam. Berbeda dengan sprout yang dipanen lebih awal (2-5 hari), microgreens ditanam di media tanam dan mengandung nutrisi jauh lebih tinggi karena sudah ada proses fotosintesis." },
  { q: "Berapa lama microgreens tahan setelah diterima?", a: "Microgreens segar dari Verdura tahan 5-7 hari di lemari es dalam kondisi packaging tertutup. Untuk hasil terbaik, jangan cuci sebelum disimpan. Jika ingin lebih tahan lama, simpan dengan sedikit kertas dapur untuk menyerap kelembaban berlebih." },
  { q: "Bagaimana cara order dan apakah bisa request varian khusus?", a: "Order bisa melalui WhatsApp, Shopee, atau Tokopedia kami. Untuk varian khusus atau jumlah besar (catering, hotel, restoran), silakan DM Instagram atau WhatsApp kami minimal 3 hari sebelum pengiriman. Kami melayani wholesale dengan harga spesial." },
  { q: "Apakah microgreens bisa dikirim ke luar Tangsel?", a: "Saat ini pengiriman reguler mencakup area Jabodetabek. Untuk luar Jabodetabek, tersedia pengiriman via JNE/J&T dengan packaging khusus berpendingin. Estimasi pengiriman 1-2 hari dan kami pastikan microgreens tetap segar saat tiba." },
  { q: "Apakah produk sudah bersertifikat organik?", a: "Produk kami ditanam dengan metode organik: tanpa pestisida, pupuk kimia, atau GMO. Kami menggunakan media tanam coconut coir organik dan benih non-GMO premium. Proses sertifikasi organik resmi sedang dalam tahap pengajuan." },
];

// ─── UTILS ────────────────────────────────────────────────────────────────────
const formatRupiah = (n) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

const waMessage = (product) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
    `Halo Verdura! 🌱\n\nSaya ingin memesan:\n*${product.name}* (${product.weight})\nHarga: ${formatRupiah(product.price)}\n\nMohon info ketersediaan dan jadwal pengiriman. Terima kasih!`
  )}`;

const waGeneral = () =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Halo Verdura! 🌱 Saya ingin tahu lebih lanjut tentang produk microgreens kalian.")}`;

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function StarRating({ rating, size = 14 }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={size} className={i <= Math.floor(rating) ? "text-amber-400 fill-amber-400" : "text-gray-300"} />
      ))}
    </div>
  );
}

function Badge({ text, color = "green" }) {
  const colors = {
    green: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-700",
    red: "bg-red-100 text-red-700",
    purple: "bg-purple-100 text-purple-700",
    blue: "bg-blue-100 text-blue-700",
  };
  return (
    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${colors[color] || colors.green}`}>{text}</span>
  );
}

function ProductCard({ product, onAddCart, darkMode }) {
  const [showDetail, setShowDetail] = useState(false);
  const [qty, setQty] = useState(1);
  const badgeColor = product.badge === "Promo" ? "red" : product.badge === "Premium" ? "purple" : product.badge === "Baru" ? "blue" : "green";

  return (
    <>
      <div
        className={`group relative rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl cursor-pointer
          ${darkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-100"}`}
        style={{ boxShadow: darkMode ? "0 4px 24px rgba(0,0,0,0.4)" : "0 4px 24px rgba(0,0,0,0.08)" }}
      >
        {/* Image area */}
        <div className={`relative h-48 bg-gradient-to-br ${product.color} flex items-center justify-center overflow-hidden`}>
          <span className="text-7xl select-none group-hover:scale-110 transition-transform duration-500">{product.emoji}</span>
          {product.originalPrice && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </div>
          )}
          {product.badge && (
            <div className="absolute top-3 right-3">
              <Badge text={product.badge} color={badgeColor} />
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-1">
            <h3 className={`font-bold text-base leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}>{product.name}</h3>
            <span className={`text-xs ml-2 mt-0.5 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{product.weight}</span>
          </div>

          <div className="flex items-center gap-1.5 mb-2">
            <StarRating rating={product.rating} size={12} />
            <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>({product.reviews}) · {product.sold}+ terjual</span>
          </div>

          <p className={`text-xs leading-relaxed mb-3 line-clamp-2 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{product.description}</p>

          <div className="flex flex-wrap gap-1 mb-3">
            {product.benefits.map(b => (
              <span key={b} className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-100">{b}</span>
            ))}
          </div>

          <div className="flex items-center justify-between mb-3">
            <div>
              <span className={`text-lg font-extrabold ${darkMode ? "text-emerald-400" : "text-emerald-600"}`}>{formatRupiah(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through ml-1">{formatRupiah(product.originalPrice)}</span>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onAddCart(product)}
              className="flex items-center justify-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 rounded-2xl transition-all duration-200 active:scale-95"
            >
              <ShoppingCart size={13} /> Keranjang
            </button>
            <button
              onClick={() => setShowDetail(true)}
              className={`flex items-center justify-center gap-1 text-xs font-bold py-2.5 rounded-2xl border transition-all duration-200 active:scale-95
                ${darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"}`}
            >
              <Eye size={13} /> Detail
            </button>
          </div>

          {/* Platform buttons */}
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <a
              href={waMessage(product)} target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-1 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold py-2 rounded-xl transition-all duration-200"
            >
              <MessageCircle size={11} /> WhatsApp
            </a>
            <a
              href={BUSINESS.shopee} target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-1 bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold py-2 rounded-xl transition-all duration-200"
            >
              🛍 Shopee
            </a>
          </div>
        </div>
      </div>

      {/* Product detail modal */}
      {showDetail && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={() => setShowDetail(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div
            className={`relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto ${darkMode ? "bg-gray-900" : "bg-white"}`}
            onClick={e => e.stopPropagation()}
            style={{ animation: "modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}
          >
            <div className={`h-52 bg-gradient-to-br ${product.color} flex items-center justify-center relative`}>
              <span className="text-8xl">{product.emoji}</span>
              <button onClick={() => setShowDetail(false)} className="absolute top-4 right-4 bg-white/20 backdrop-blur text-white rounded-full p-2 hover:bg-white/40 transition">
                <X size={18} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h2 className={`text-xl font-extrabold ${darkMode ? "text-white" : "text-gray-900"}`}>{product.name}</h2>
                {product.badge && <Badge text={product.badge} color={badgeColor} />}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <StarRating rating={product.rating} size={14} />
                <span className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{product.rating} ({product.reviews} ulasan)</span>
              </div>
              <p className={`text-sm leading-relaxed mb-4 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>{product.description}</p>

              {/* Nutrition */}
              <div className={`rounded-2xl p-4 mb-4 ${darkMode ? "bg-gray-800" : "bg-emerald-50"}`}>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${darkMode ? "text-emerald-400" : "text-emerald-700"}`}>Profil Nutrisi per 100g</h4>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(product.nutrients).map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className={`text-xs capitalize ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{k}</span>
                      <span className={`text-xs font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className={`flex items-center gap-2 rounded-xl border ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
                  <button onClick={() => setQty(q => Math.max(1, q-1))} className={`p-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}><Minus size={14}/></button>
                  <span className={`w-8 text-center font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{qty}</span>
                  <button onClick={() => setQty(q => q+1)} className={`p-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}><Plus size={14}/></button>
                </div>
                <div>
                  <div className={`text-xl font-extrabold ${darkMode ? "text-emerald-400" : "text-emerald-600"}`}>{formatRupiah(product.price * qty)}</div>
                  {product.originalPrice && <div className="text-xs text-gray-400 line-through">{formatRupiah(product.originalPrice * qty)}</div>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <button onClick={() => { onAddCart(product, qty); setShowDetail(false); }}
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl transition-all">
                  <ShoppingCart size={16} /> Tambah ke Keranjang
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <a href={waMessage(product)} target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 rounded-xl text-sm transition-all">
                    <MessageCircle size={14} /> WhatsApp
                  </a>
                  <a href={BUSINESS.shopee} target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-xl text-sm transition-all">
                    🛍 Shopee
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a href={BUSINESS.tokopedia} target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-1 bg-green-700 hover:bg-green-800 text-white font-semibold py-2.5 rounded-xl text-sm transition-all">
                    🏪 Tokopedia
                  </a>
                  <a href={`https://instagram.com/${BUSINESS.instagram}`} target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-2.5 rounded-xl text-sm transition-all">
                    <Instagram size={14} /> Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function CartDrawer({ cart, onClose, onUpdateQty, onRemove, darkMode }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartMsg = () => {
    const items = cart.map(i => `• ${i.name} x${i.qty} = ${formatRupiah(i.price * i.qty)}`).join("\n");
    return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Halo Verdura! 🌱 Saya ingin memesan:\n\n${items}\n\n*Total: ${formatRupiah(total)}*\n\nMohon konfirmasi ketersediaan. Terima kasih!`)}`;
  };

  return (
    <div className="fixed inset-0 z-[150] flex justify-end" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className={`relative w-full max-w-sm h-full flex flex-col shadow-2xl ${darkMode ? "bg-gray-900" : "bg-white"}`}
        style={{ animation: "slideInRight 0.35s cubic-bezier(0.34,1.56,0.64,1)" }}
        onClick={e => e.stopPropagation()}
      >
        <div className={`flex items-center justify-between p-5 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
          <div className="flex items-center gap-2">
            <ShoppingCart size={20} className="text-emerald-600" />
            <h2 className={`font-bold text-lg ${darkMode ? "text-white" : "text-gray-900"}`}>Keranjang</h2>
            {cart.length > 0 && <span className="bg-emerald-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{cart.reduce((s,i) => s+i.qty, 0)}</span>}
          </div>
          <button onClick={onClose} className={`p-2 rounded-xl hover:bg-gray-100 transition ${darkMode ? "hover:bg-gray-800 text-gray-300" : "text-gray-600"}`}><X size={18}/></button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🛒</div>
              <p className={`font-semibold ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Keranjang kosong</p>
              <p className={`text-sm mt-1 ${darkMode ? "text-gray-500" : "text-gray-400"}`}>Tambahkan produk microgreens segarmu!</p>
              <button onClick={onClose} className="mt-4 bg-emerald-600 text-white px-6 py-2 rounded-2xl text-sm font-bold hover:bg-emerald-700 transition">Lihat Produk</button>
            </div>
          ) : cart.map(item => (
            <div key={item.id} className={`flex items-center gap-3 p-3 rounded-2xl ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}>
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl flex-shrink-0`}>{item.emoji}</div>
              <div className="flex-1 min-w-0">
                <p className={`font-semibold text-sm truncate ${darkMode ? "text-white" : "text-gray-900"}`}>{item.name}</p>
                <p className={`text-xs ${darkMode ? "text-emerald-400" : "text-emerald-600"} font-bold`}>{formatRupiah(item.price)}</p>
                <div className={`flex items-center gap-2 mt-1.5 rounded-lg w-fit border ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
                  <button onClick={() => onUpdateQty(item.id, item.qty - 1)} className="px-2 py-0.5 text-gray-500 hover:text-gray-700"><Minus size={12}/></button>
                  <span className={`text-xs font-bold w-4 text-center ${darkMode ? "text-white" : "text-gray-900"}`}>{item.qty}</span>
                  <button onClick={() => onUpdateQty(item.id, item.qty + 1)} className="px-2 py-0.5 text-gray-500 hover:text-gray-700"><Plus size={12}/></button>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{formatRupiah(item.price * item.qty)}</p>
                <button onClick={() => onRemove(item.id)} className="mt-2 text-red-400 hover:text-red-600 transition"><X size={14}/></button>
              </div>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div className={`p-5 border-t ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
            <div className="flex justify-between mb-4">
              <span className={darkMode ? "text-gray-300" : "text-gray-600"}>Subtotal ({cart.reduce((s,i)=>s+i.qty,0)} item)</span>
              <span className={`font-extrabold text-lg ${darkMode ? "text-emerald-400" : "text-emerald-600"}`}>{formatRupiah(total)}</span>
            </div>
            <a href={cartMsg()} target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 rounded-2xl transition-all mb-2">
              <MessageCircle size={18} /> Order via WhatsApp
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a href={BUSINESS.shopee} target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl text-sm transition-all">
                🛍 Shopee
              </a>
              <a href={BUSINESS.tokopedia} target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-1 bg-green-700 hover:bg-green-800 text-white font-bold py-2.5 rounded-xl text-sm transition-all">
                🏪 Tokopedia
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function FloatingContact({ darkMode }) {
  const [open, setOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(null);

  const buttons = [
    { label: "WhatsApp", badge: "Fast Response", icon: "💬", color: "bg-green-500 hover:bg-green-600", href: waGeneral() },
    { label: "Instagram", badge: "Katalog Produk", icon: "📷", color: "bg-gradient-to-br from-purple-500 to-pink-500", href: `https://instagram.com/${BUSINESS.instagram}` },
    { label: "Shopee", badge: "Official Store", icon: "🛍", color: "bg-orange-500 hover:bg-orange-600", href: BUSINESS.shopee },
    { label: "Tokopedia", badge: "Official Store", icon: "🏪", color: "bg-green-700 hover:bg-green-800", href: BUSINESS.tokopedia },
  ];

  return (
    <>
      <div className="fixed bottom-6 right-4 z-[120] flex flex-col items-end gap-2.5">
        {open && buttons.map((btn, i) => (
          <div key={btn.label} className="flex items-center gap-2" style={{ animation: `floatUp 0.3s ${i * 0.05}s both cubic-bezier(0.34,1.56,0.64,1)` }}>
            <div className={`text-xs font-bold px-2.5 py-1 rounded-full shadow text-white ${darkMode ? "bg-gray-700" : "bg-gray-800"}`}>
              <span className="text-gray-400 mr-1">{btn.badge}</span>{btn.label}
            </div>
            <button onClick={() => setShowConfirm(btn)}
              className={`w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-xl transition-all duration-200 hover:scale-110 text-white ${btn.color}`}>
              {btn.icon}
            </button>
          </div>
        ))}

        {/* Online indicator */}
        <div className="flex items-center gap-2">
          {open && (
            <div className="text-xs font-semibold text-white bg-gray-800 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /> Admin Online
            </div>
          )}
          <button
            onClick={() => setOpen(o => !o)}
            className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 ${open ? "bg-gray-700 rotate-45" : "bg-emerald-600 hover:bg-emerald-700"}`}
          >
            {open ? <X size={22} className="text-white" /> : <MessageCircle size={22} className="text-white" />}
          </button>
        </div>
      </div>

      {/* Confirm modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={() => setShowConfirm(null)}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div className={`relative rounded-3xl p-6 w-full max-w-xs shadow-2xl text-center ${darkMode ? "bg-gray-900" : "bg-white"}`}
            onClick={e => e.stopPropagation()} style={{ animation: "modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}>
            <div className="text-4xl mb-3">{showConfirm.icon}</div>
            <h3 className={`font-bold text-lg mb-1 ${darkMode ? "text-white" : "text-gray-900"}`}>Lanjut ke {showConfirm.label}?</h3>
            <p className={`text-sm mb-5 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Kamu akan diarahkan ke {showConfirm.label} untuk melanjutkan pembelian.</p>
            <div className="flex gap-2">
              <button onClick={() => setShowConfirm(null)} className={`flex-1 py-2.5 rounded-xl border font-semibold text-sm transition ${darkMode ? "border-gray-700 text-gray-300 hover:bg-gray-800" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>Batal</button>
              <a href={showConfirm.href} target="_blank" rel="noreferrer" onClick={() => setShowConfirm(null)}
                className={`flex-1 py-2.5 rounded-xl text-white font-bold text-sm transition text-center ${showConfirm.color}`}>
                Lanjutkan
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AdminPanel({ products, onClose, darkMode }) {
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState({});
  const [tab, setTab] = useState("products");

  const startEdit = (p) => { setEditProduct(p.id); setForm({ ...p }); };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur" />
      <div className={`relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col ${darkMode ? "bg-gray-900" : "bg-white"}`}
        onClick={e => e.stopPropagation()} style={{ animation: "modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}>
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-5 flex items-center justify-between">
          <div>
            <h2 className="text-white font-bold text-lg">🌿 Verdura Admin</h2>
            <p className="text-emerald-200 text-xs">Dashboard Manajemen Produk</p>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white p-2 rounded-xl hover:bg-white/10 transition"><X size={20} /></button>
        </div>

        {/* Tabs */}
        <div className={`flex border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
          {["products", "orders", "settings"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-3 text-sm font-semibold capitalize transition ${tab === t ? "text-emerald-600 border-b-2 border-emerald-600" : darkMode ? "text-gray-400" : "text-gray-500"}`}>
              {t === "products" ? "Produk" : t === "orders" ? "Pesanan" : "Pengaturan"}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {tab === "products" && (
            <div className="space-y-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className={`font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>Daftar Produk ({products.length})</h3>
                <button className="bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-xl hover:bg-emerald-700 transition flex items-center gap-1">
                  <Plus size={12} /> Tambah Produk
                </button>
              </div>
              {products.map(p => (
                <div key={p.id} className={`flex items-center gap-3 p-3 rounded-2xl border ${darkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-100"}`}>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center text-lg flex-shrink-0`}>{p.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-bold text-sm ${darkMode ? "text-white" : "text-gray-900"}`}>{p.name}</p>
                    <p className={`text-xs ${darkMode ? "text-emerald-400" : "text-emerald-600"} font-semibold`}>{formatRupiah(p.price)}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-gray-400">{p.sold} terjual</span>
                    <button onClick={() => startEdit(p)} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-lg font-semibold hover:bg-blue-200 transition">Edit</button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab === "orders" && (
            <div className="text-center py-12">
              <div className="text-4xl mb-3">📦</div>
              <p className={`font-bold ${darkMode ? "text-white" : "text-gray-700"}`}>Integrasi Pesanan</p>
              <p className={`text-sm mt-1 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Pesanan dari WhatsApp, Shopee & Tokopedia akan tampil di sini</p>
              <div className="mt-4 space-y-2">
                {["WA #001 - Broccoli 3x", "Shopee #XA924 - Pea Shoots", "Tokopedia #TK882 - Starter Pack"].map(o => (
                  <div key={o} className={`flex items-center gap-2 p-3 rounded-xl text-left ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}>
                    <span className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-700"}`}>{o}</span>
                    <span className="ml-auto text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">Baru</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === "settings" && (
            <div className="space-y-4">
              <h3 className={`font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>Konfigurasi Bisnis</h3>
              {[
                { label: "Nomor WhatsApp", value: BUSINESS.whatsapp, type: "tel" },
                { label: "Username Instagram", value: BUSINESS.instagram, type: "text" },
                { label: "Link Shopee", value: BUSINESS.shopee, type: "url" },
                { label: "Link Tokopedia", value: BUSINESS.tokopedia, type: "url" },
              ].map(f => (
                <div key={f.label}>
                  <label className={`text-xs font-bold block mb-1 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{f.label}</label>
                  <input type={f.type} defaultValue={f.value}
                    className={`w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition ${darkMode ? "bg-gray-800 border-gray-700 text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`} />
                </div>
              ))}
              <button className="w-full bg-emerald-600 text-white font-bold py-3 rounded-2xl hover:bg-emerald-700 transition mt-2">Simpan Pengaturan</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);
  const [promoBanner, setPromoBanner] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const addCart = useCallback((product, qty = 1) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, qty }];
    });
  }, []);

  const updateQty = (id, qty) => {
    if (qty < 1) { setCart(prev => prev.filter(i => i.id !== id)); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const removeItem = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const filtered = PRODUCTS.filter(p =>
    (category === "all" || p.category === category) &&
    (search === "" || p.name.toLowerCase().includes(search.toLowerCase()))
  );

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  const cats = ["all", "cruciferous", "seeds", "legumes", "grains", "leafy"];
  const catLabel = { all: "Semua", cruciferous: "Cruciferous", seeds: "Biji-bijian", legumes: "Legum", grains: "Biji Gandum", leafy: "Daun" };

  const bg = darkMode ? "bg-gray-950 text-white" : "bg-stone-50 text-gray-900";
  const card = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";

  return (
    <div className={`min-h-screen ${bg} font-sans transition-colors duration-500`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        h1,h2,h3,.syne { font-family: 'Syne', sans-serif; }
        .hero-text { background: linear-gradient(135deg, #065f46 0%, #10b981 50%, #6ee7b7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        @keyframes modalIn { from { opacity:0; transform: scale(0.85) translateY(20px); } to { opacity:1; transform: scale(1) translateY(0); } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes floatUp { from { opacity:0; transform: translateY(20px) scale(0.8); } to { opacity:1; transform: translateY(0) scale(1); } }
        @keyframes fadeIn { from { opacity:0; transform: translateY(24px); } to { opacity:1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes leafFloat { 0%,100%{transform:translateY(0) rotate(-5deg);} 50%{transform:translateY(-20px) rotate(5deg);} }
        .fade-in { animation: fadeIn 0.8s ease both; }
        .leaf-float { animation: leafFloat 6s ease-in-out infinite; }
        .leaf-float-2 { animation: leafFloat 8s ease-in-out infinite reverse; }
        .leaf-float-3 { animation: leafFloat 5s ease-in-out infinite; animation-delay: 1s; }
        .card-hover { transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .card-hover:hover { transform: translateY(-6px) scale(1.01); }
        .glass { background: rgba(255,255,255,0.12); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.2); }
        .glass-dark { background: rgba(0,0,0,0.25); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); }
        .mesh-bg { background: radial-gradient(ellipse at 20% 20%, #d1fae5 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, #fef3c7 0%, transparent 60%), radial-gradient(ellipse at 50% 50%, #f0fdf4 0%, transparent 70%); }
        .mesh-bg-dark { background: radial-gradient(ellipse at 20% 20%, #064e3b 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, #1c1917 0%, transparent 60%); }
        .btn-primary { background: linear-gradient(135deg, #059669 0%, #10b981 100%); transition: all 0.25s; }
        .btn-primary:hover { background: linear-gradient(135deg, #047857 0%, #059669 100%); transform: translateY(-1px); box-shadow: 0 8px 20px rgba(16,185,129,0.4); }
        .noise::after { content:''; position:absolute; inset:0; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E"); opacity:.4; pointer-events:none; }
        ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:#10b981;border-radius:8px}
        .line-clamp-2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
      `}</style>

      {/* ── PROMO BANNER ── */}
      {promoBanner && (
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 text-white py-2.5 px-4 flex items-center justify-center gap-3 relative text-sm">
          <Flame size={14} className="flex-shrink-0" />
          <span className="font-semibold">🎉 PROMO SPESIAL: Diskon 25% paket langganan mingguan + FREE ongkir area Tangsel hari ini!</span>
          <button onClick={() => setPromoBanner(false)} className="absolute right-3 text-white/70 hover:text-white"><X size={16}/></button>
        </div>
      )}

      {/* ── NAVBAR ── */}
      <nav className={`sticky top-0 z-[100] transition-all duration-500 ${
        scrolled
          ? darkMode ? "bg-gray-900/95 shadow-xl backdrop-blur-xl border-b border-gray-800" : "bg-white/95 shadow-lg backdrop-blur-xl border-b border-emerald-50"
          : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("home")}>
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow">
              <Leaf size={16} className="text-white" />
            </div>
            <span className="syne font-extrabold text-xl tracking-tight text-emerald-700 dark:text-emerald-400">Verdura</span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {[["Produk","products"],["Manfaat","benefits"],["Langganan","subscription"],["Tentang","about"]].map(([l,s]) => (
              <button key={s} onClick={() => scrollTo(s)}
                className={`text-sm font-semibold transition-all hover:text-emerald-600 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                {l}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button onClick={() => setDarkMode(d => !d)} className={`p-2 rounded-xl transition ${darkMode ? "bg-gray-800 text-yellow-400 hover:bg-gray-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
              {darkMode ? <Sun size={17}/> : <Moon size={17}/>}
            </button>
            <button onClick={() => setAdminOpen(true)} className={`hidden md:flex p-2 rounded-xl transition ${darkMode ? "bg-gray-800 text-gray-400 hover:bg-gray-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
              <Shield size={17}/>
            </button>
            <button onClick={() => setCartOpen(true)} className="relative p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 transition">
              <ShoppingCart size={17} className="text-white"/>
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>}
            </button>
            <button onClick={() => setMobileMenu(m => !m)} className={`md:hidden p-2 rounded-xl ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
              {mobileMenu ? <X size={17}/> : <Menu size={17}/>}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenu && (
          <div className={`md:hidden border-t px-4 py-3 space-y-1 ${darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"}`}>
            {[["Produk","products"],["Manfaat","benefits"],["Langganan","subscription"],["Tentang","about"],["Admin","admin"]].map(([l,s]) => (
              <button key={s} onClick={s === "admin" ? () => { setAdminOpen(true); setMobileMenu(false); } : () => scrollTo(s)}
                className={`w-full text-left py-2.5 px-3 rounded-xl text-sm font-semibold transition ${darkMode ? "text-gray-300 hover:bg-gray-800" : "text-gray-700 hover:bg-gray-50"}`}>
                {l}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="home" className={`relative min-h-screen flex items-center overflow-hidden ${darkMode ? "mesh-bg-dark" : "mesh-bg"} noise`}>
        {/* Floating decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="leaf-float absolute top-16 right-12 text-6xl opacity-20">🌱</div>
          <div className="leaf-float-2 absolute top-32 left-8 text-4xl opacity-15">🥦</div>
          <div className="leaf-float-3 absolute bottom-24 right-24 text-5xl opacity-10">🌿</div>
          <div className="leaf-float absolute bottom-16 left-16 text-3xl opacity-20">✨</div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Panen Segar Setiap Hari
            </div>
            <h1 className="syne text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-6">
              <span className="hero-text">Fresh Living</span>
              <br />
              <span className={darkMode ? "text-white" : "text-gray-900"}>Microgreens</span>
              <br />
              <span className={`text-3xl md:text-4xl font-bold ${darkMode ? "text-gray-300" : "text-gray-500"}`}>Delivered Daily</span>
            </h1>
            <p className={`text-lg leading-relaxed mb-8 max-w-lg ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
              Microgreens premium ditanam organik tanpa pestisida langsung dari kebun ke meja makanmu. Nutrisi 40× lebih tinggi, rasa segar, dan siap antar setiap hari.
            </p>

            {/* Stats row */}
            <div className="flex gap-6 mb-8">
              {[["1000+","Pelanggan Sehat"],["40×","Nutrisi Lebih Tinggi"],["7","Hari Tahan Segar"]].map(([n,l]) => (
                <div key={l}>
                  <div className="syne text-2xl font-extrabold text-emerald-600">{n}</div>
                  <div className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{l}</div>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <button onClick={() => scrollTo("products")} className="btn-primary text-white font-bold px-7 py-3.5 rounded-2xl text-base shadow-lg flex items-center gap-2">
                <Leaf size={18}/> Lihat Produk
              </button>
              <button onClick={() => scrollTo("subscription")} className={`px-7 py-3.5 rounded-2xl font-bold text-base border-2 transition-all hover:-translate-y-0.5 flex items-center gap-2 ${darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-800" : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"}`}>
                <Package size={18}/> Langganan Mingguan
              </button>
              <a href={waGeneral()} target="_blank" rel="noreferrer"
                className="px-6 py-3.5 rounded-2xl font-bold text-base bg-green-500 hover:bg-green-600 text-white transition-all hover:-translate-y-0.5 flex items-center gap-2 shadow">
                <MessageCircle size={18}/> Order Now
              </a>
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-md">
              {/* Main card */}
              <div className={`rounded-[2.5rem] overflow-hidden shadow-2xl ${darkMode ? "glass-dark" : "glass"} border border-emerald-100/50`}>
                <div className="h-64 bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-9xl opacity-50 leaf-float">🌿</div>
                  </div>
                  <div className="relative text-center">
                    <div className="text-8xl mb-2 leaf-float-2">🥦</div>
                    <div className="text-white font-bold text-lg">Broccoli Microgreens</div>
                    <div className="text-emerald-200 text-sm">Panen hari ini</div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className={`font-extrabold text-xl syne ${darkMode ? "text-white" : "text-gray-900"}`}>{formatRupiah(25000)}</div>
                      <div className="text-xs text-gray-400 line-through">{formatRupiah(32000)}</div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 justify-end"><StarRating rating={4.9} size={13}/></div>
                      <div className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>4.9 · 214 ulasan</div>
                    </div>
                  </div>
                  <button onClick={() => addCart(PRODUCTS[0])} className="w-full btn-primary text-white font-bold py-3 rounded-2xl flex items-center justify-center gap-2">
                    <ShoppingCart size={16}/> Tambah ke Keranjang
                  </button>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-4 glass rounded-2xl px-3 py-2 shadow-lg" style={{ animation: "floatUp 1s 0.3s both" }}>
                <div className="flex items-center gap-2">
                  <span className="text-lg">✅</span>
                  <div>
                    <div className="text-xs font-bold text-gray-800">100% Organik</div>
                    <div className="text-xs text-gray-500">Non-GMO</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-3 py-2 shadow-lg" style={{ animation: "floatUp 1s 0.5s both" }}>
                <div className="flex items-center gap-2">
                  <span className="text-lg">🚚</span>
                  <div>
                    <div className="text-xs font-bold text-gray-800">Free Ongkir</div>
                    <div className="text-xs text-gray-500">Area Tangsel</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50">
          <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Scroll untuk lihat produk</span>
          <ChevronDown size={18} className={`animate-bounce ${darkMode ? "text-gray-400" : "text-gray-400"}`}/>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className={`py-20 ${darkMode ? "bg-gray-900" : "bg-white"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-1.5 rounded-full mb-3">Cara Kerja</div>
            <h2 className={`syne text-4xl font-extrabold ${darkMode ? "text-white" : "text-gray-900"}`}>Dari Kebun ke Mejamu<br/>dalam 3 Langkah</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "🛒", step: "01", title: "Pilih & Pesan", desc: "Pilih microgreens favoritmu, tentukan jumlah, dan order via WhatsApp, Shopee, atau Tokopedia kapan saja." },
              { icon: "🌱", step: "02", title: "Kami Panen Segar", desc: "Tim kami memanen microgreens segar di pagi hari sesuai pesanan. Tidak ada stok lama — semua dipanen hari itu." },
              { icon: "🚚", step: "03", title: "Antar ke Pintu", desc: "Dikemas khusus agar tetap segar, dikirim langsung ke rumahmu. Estimasi tiba 2-4 jam setelah pemesanan." },
            ].map((step, i) => (
              <div key={i} className={`relative text-center p-8 rounded-3xl border card-hover ${darkMode ? "bg-gray-800 border-gray-700" : "bg-stone-50 border-stone-100"}`}>
                <div className="text-5xl mb-4">{step.icon}</div>
                <div className="text-emerald-500 font-extrabold text-sm mb-2 syne">{step.step}</div>
                <h3 className={`syne text-xl font-bold mb-3 ${darkMode ? "text-white" : "text-gray-900"}`}>{step.title}</h3>
                <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{step.desc}</p>
                {i < 2 && <div className="hidden md:block absolute top-1/3 -right-4 text-2xl z-10 opacity-40">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BANNER ── */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 py-12">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {[["1000+","Pelanggan Puas"],["6","Varian Tersedia"],["40×","Lebih Bergizi"],["100%","Organik & Fresh"]].map(([n,l]) => (
            <div key={l}>
              <div className="syne text-4xl font-extrabold mb-1">{n}</div>
              <div className="text-emerald-200 text-sm">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── BENEFITS ── */}
      <section id="benefits" className={`py-20 ${darkMode ? "bg-gray-950" : "bg-stone-50"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-1.5 rounded-full mb-3">Manfaat Kesehatan</div>
            <h2 className={`syne text-4xl font-extrabold ${darkMode ? "text-white" : "text-gray-900"}`}>Mengapa Microgreens?</h2>
            <p className={`mt-3 max-w-2xl mx-auto ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Penelitian membuktikan microgreens mengandung nutrisi 4-40× lebih tinggi dibanding sayuran dewasa.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: <Zap size={24}/>, title: "Energi & Stamina", desc: "Kaya enzim aktif dan klorofil yang meningkatkan produksi energi seluler secara alami.", color: "text-yellow-600 bg-yellow-50" },
              { icon: <Shield size={24}/>, title: "Imun Tubuh", desc: "Flavonoid, vitamin C, dan zinc dalam konsentrasi tinggi memperkuat sistem pertahanan tubuh.", color: "text-blue-600 bg-blue-50" },
              { icon: <Heart size={24}/>, title: "Jantung Sehat", desc: "Sulforaphane dan polifenol aktif membantu mengontrol kolesterol dan tekanan darah.", color: "text-red-600 bg-red-50" },
              { icon: <Leaf size={24}/>, title: "Detoks Alami", desc: "Klorofil super tinggi membantu tubuh membuang racun dan membersihkan darah secara alami.", color: "text-emerald-600 bg-emerald-50" },
              { icon: <Sparkles size={24}/>, title: "Kulit Glowing", desc: "Vitamin E, beta-karoten, dan antioksidan kuat memperlambat penuaan dan mencerahkan kulit.", color: "text-purple-600 bg-purple-50" },
              { icon: <Award size={24}/>, title: "Nutrisi Padat", desc: "Kandungan protein, vitamin, mineral, dan serat dalam paket kecil yang luar biasa efisien.", color: "text-amber-600 bg-amber-50" },
            ].map((b, i) => (
              <div key={i} className={`flex gap-4 p-5 rounded-2xl border card-hover ${darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"}`}>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${b.color}`}>{b.icon}</div>
                <div>
                  <h3 className={`font-bold mb-1 ${darkMode ? "text-white" : "text-gray-900"}`}>{b.title}</h3>
                  <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section id="products" className={`py-20 ${darkMode ? "bg-gray-900" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-1.5 rounded-full mb-3">Produk Kami</div>
            <h2 className={`syne text-4xl font-extrabold ${darkMode ? "text-white" : "text-gray-900"}`}>Pilih Microgreens Favoritmu</h2>
            <p className={`mt-3 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Semua dipanen segar setiap hari, tanpa pengawet, tanpa pestisida.</p>
          </div>

          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className={`flex-1 flex items-center gap-2 rounded-2xl border px-4 py-3 ${darkMode ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"}`}>
              <Search size={16} className="text-gray-400"/>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari microgreens..."
                className={`flex-1 bg-transparent outline-none text-sm ${darkMode ? "text-white placeholder-gray-500" : "text-gray-800 placeholder-gray-400"}`}/>
              {search && <button onClick={() => setSearch("")}><X size={14} className="text-gray-400"/></button>}
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {cats.map(c => (
                <button key={c} onClick={() => setCategory(c)}
                  className={`flex-shrink-0 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all ${category === c ? "bg-emerald-600 text-white shadow-md" : darkMode ? "bg-gray-800 text-gray-400 border border-gray-700 hover:bg-gray-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                  {catLabel[c]}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-3">🔍</div>
              <p className={`font-semibold ${darkMode ? "text-white" : "text-gray-700"}`}>Produk tidak ditemukan</p>
              <button onClick={() => { setSearch(""); setCategory("all"); }} className="mt-3 text-emerald-600 text-sm font-bold hover:underline">Reset filter</button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(p => <ProductCard key={p.id} product={p} onAddCart={addCart} darkMode={darkMode}/>)}
            </div>
          )}
        </div>
      </section>

      {/* ── SUBSCRIPTION ── */}
      <section id="subscription" className={`py-20 relative overflow-hidden ${darkMode ? "bg-gray-950" : "bg-stone-50"}`}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-200/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-1.5 rounded-full mb-3">Paket Langganan</div>
            <h2 className={`syne text-4xl font-extrabold ${darkMode ? "text-white" : "text-gray-900"}`}>Hidup Sehat Lebih Mudah<br/>dengan Langganan</h2>
            <p className={`mt-3 max-w-xl mx-auto ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Hemat lebih banyak, dapat prioritas pengiriman, dan jaminan stok eksklusif.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map(plan => (
              <div key={plan.id} className={`relative rounded-3xl p-7 border-2 transition-all hover:-translate-y-2 ${
                plan.popular
                  ? "border-emerald-500 bg-gradient-to-b from-emerald-600 to-teal-700 text-white shadow-2xl shadow-emerald-200"
                  : darkMode ? "border-gray-700 bg-gray-900 hover:border-emerald-700" : "border-gray-100 bg-white hover:border-emerald-200 hover:shadow-lg"
              }`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-extrabold px-4 py-1 rounded-full shadow-lg">
                    ⭐ PALING POPULER
                  </div>
                )}
                <div className="text-3xl mb-3">{plan.icon}</div>
                <h3 className={`syne font-extrabold text-lg mb-1 ${plan.popular ? "text-white" : darkMode ? "text-white" : "text-gray-900"}`}>{plan.name}</h3>
                <div className="flex items-end gap-1 mb-1">
                  <span className={`syne text-3xl font-extrabold ${plan.popular ? "text-white" : "text-emerald-600"}`}>{formatRupiah(plan.price)}</span>
                  <span className={`text-sm mb-1 ${plan.popular ? "text-emerald-200" : darkMode ? "text-gray-400" : "text-gray-500"}`}>{plan.period}</span>
                </div>
                <div className={`text-xs line-through mb-4 ${plan.popular ? "text-emerald-300" : "text-gray-400"}`}>{formatRupiah(plan.original)}{plan.period}</div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map(f => (
                    <li key={f} className={`flex items-start gap-2 text-sm ${plan.popular ? "text-emerald-100" : darkMode ? "text-gray-300" : "text-gray-600"}`}>
                      <CheckCircle size={14} className={`mt-0.5 flex-shrink-0 ${plan.popular ? "text-emerald-300" : "text-emerald-500"}`}/>{f}
                    </li>
                  ))}
                </ul>
                <a href={`${waGeneral()}&text=${encodeURIComponent(`Halo Verdura! Saya ingin berlangganan paket *${plan.name}* seharga ${formatRupiah(plan.price)}${plan.period}. Mohon info selengkapnya!`)}`}
                  target="_blank" rel="noreferrer"
                  className={`flex items-center justify-center gap-2 w-full font-bold py-3 rounded-2xl transition-all text-sm ${
                    plan.popular ? "bg-white text-emerald-700 hover:bg-emerald-50" : "bg-emerald-600 text-white hover:bg-emerald-700"
                  }`}>
                  <MessageCircle size={15}/> Mulai Berlangganan
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className={`py-20 ${darkMode ? "bg-gray-900" : "bg-white"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-1.5 rounded-full mb-3">Testimoni</div>
            <h2 className={`syne text-4xl font-extrabold ${darkMode ? "text-white" : "text-gray-900"}`}>Mereka Sudah Merasakannya</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className={`p-6 rounded-3xl border card-hover ${darkMode ? "bg-gray-800 border-gray-700" : "bg-stone-50 border-stone-100"}`}>
                <div className="flex items-center gap-1 mb-3"><StarRating rating={t.rating}/></div>
                <p className={`text-sm leading-relaxed mb-4 italic ${darkMode ? "text-gray-300" : "text-gray-700"}`}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{t.avatar}</div>
                  <div>
                    <div className={`font-bold text-sm ${darkMode ? "text-white" : "text-gray-900"}`}>{t.name}</div>
                    <div className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{t.role} · {t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className={`py-20 ${darkMode ? "bg-gray-950" : "bg-stone-50"}`}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-1.5 rounded-full mb-3">FAQ</div>
            <h2 className={`syne text-4xl font-extrabold ${darkMode ? "text-white" : "text-gray-900"}`}>Pertanyaan Umum</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className={`rounded-2xl border overflow-hidden ${darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"}`}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className={`w-full flex items-center justify-between p-5 text-left font-semibold text-sm transition-all ${darkMode ? "text-white hover:bg-gray-800" : "text-gray-900 hover:bg-gray-50"}`}>
                  <span>{faq.q}</span>
                  {faqOpen === i ? <ChevronUp size={16} className="text-emerald-600 flex-shrink-0 ml-2"/> : <ChevronDown size={16} className="text-gray-400 flex-shrink-0 ml-2"/>}
                </button>
                {faqOpen === i && (
                  <div className={`px-5 pb-5 text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT / CONTACT ── */}
      <section id="about" className={`py-20 ${darkMode ? "bg-gray-900" : "bg-white"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-4 py-1.5 rounded-full mb-4">Tentang Verdura</div>
              <h2 className={`syne text-4xl font-extrabold mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}>Lebih dari Sekadar<br/>Sayuran</h2>
              <p className={`leading-relaxed mb-6 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                Verdura lahir dari keyakinan bahwa makanan segar dan bergizi harusnya mudah diakses semua orang. Kami menanam microgreens dengan penuh cinta di greenhouse organik kami di Cisauk, Tangerang Selatan, menggunakan metode urban farming modern tanpa bahan kimia.
              </p>
              <div className="space-y-3">
                {[
                  { icon: <MapPin size={16}/>, text: BUSINESS.address },
                  { icon: <Phone size={16}/>, text: `+${BUSINESS.whatsapp}` },
                  { icon: <Mail size={16}/>, text: BUSINESS.email },
                  { icon: <Instagram size={16}/>, text: `@${BUSINESS.instagram}` },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">{item.icon}</div>
                    <span className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-700"}`}>{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="flex gap-3 mt-6">
                <a href={`https://instagram.com/${BUSINESS.instagram}`} target="_blank" rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white hover:scale-110 transition">
                  <Instagram size={16}/>
                </a>
                <a href={waGeneral()} target="_blank" rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center text-white hover:scale-110 transition">
                  <MessageCircle size={16}/>
                </a>
                <a href={BUSINESS.shopee} target="_blank" rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white text-lg hover:scale-110 transition">
                  🛍
                </a>
                <a href={BUSINESS.tokopedia} target="_blank" rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-green-700 flex items-center justify-center text-white text-lg hover:scale-110 transition">
                  🏪
                </a>
              </div>
            </div>

            {/* Map placeholder + Newsletter */}
            <div className="space-y-5">
              <div className={`rounded-3xl overflow-hidden border h-48 flex items-center justify-center relative ${darkMode ? "border-gray-800 bg-gray-800" : "border-gray-100 bg-gray-50"}`}>
                <div className="text-center">
                  <div className="text-4xl mb-2">🗺️</div>
                  <p className={`font-semibold ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Cisauk, Tangerang Selatan</p>
                  <a href={BUSINESS.maps} target="_blank" rel="noreferrer" className="text-emerald-600 text-sm font-bold hover:underline mt-1 block">Lihat di Google Maps →</a>
                </div>
              </div>

              {/* Newsletter */}
              <div className={`rounded-3xl p-6 border ${darkMode ? "bg-gray-800 border-gray-700" : "bg-emerald-50 border-emerald-100"}`}>
                <div className="flex items-center gap-2 mb-1">
                  <Bell size={16} className="text-emerald-600"/>
                  <h3 className={`font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>Newsletter Verdura</h3>
                </div>
                <p className={`text-sm mb-4 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Dapat info promo, resep sehat, dan tips microgreens langsung ke email kamu.</p>
                {subbed ? (
                  <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm">
                    <CheckCircle size={16}/> Terima kasih! Kamu sudah terdaftar 🎉
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="email@kamu.com"
                      className={`flex-1 rounded-xl border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition ${darkMode ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "bg-white border-emerald-200 text-gray-900"}`}/>
                    <button onClick={() => email && setSubbed(true)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-sm transition-all flex items-center gap-1">
                      <ArrowRight size={14}/> Subscribe
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={`py-12 border-t ${darkMode ? "bg-gray-950 border-gray-900" : "bg-gray-900 border-gray-800"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <Leaf size={16} className="text-white"/>
                </div>
                <span className="syne font-extrabold text-xl text-white">Verdura</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">Fresh living microgreens, ditanam organik dengan cinta. Sehat itu gaya hidup, bukan tren.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3 text-sm">Produk</h4>
              <ul className="space-y-2">
                {["Broccoli Microgreens","Sunflower Shoots","Radish Microgreens","Pea Shoots","Wheatgrass","Amaranth"].map(p => (
                  <li key={p}><button onClick={() => scrollTo("products")} className="text-gray-400 hover:text-emerald-400 text-sm transition">{p}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3 text-sm">Informasi</h4>
              <ul className="space-y-2">
                {["Cara Order","FAQ","Kebijakan Privasi","Syarat & Ketentuan","Karir","Blog Kesehatan"].map(i => (
                  <li key={i}><button className="text-gray-400 hover:text-emerald-400 text-sm transition">{i}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3 text-sm">Beli Sekarang</h4>
              <div className="space-y-2">
                <a href={waGeneral()} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-400 hover:text-green-400 transition">
                  <MessageCircle size={14}/> WhatsApp
                  <span className="ml-auto text-xs bg-green-900 text-green-400 px-1.5 py-0.5 rounded-full">Fast</span>
                </a>
                <a href={BUSINESS.shopee} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-400 hover:text-orange-400 transition">
                  🛍 Shopee <span className="ml-auto text-xs bg-orange-900 text-orange-400 px-1.5 py-0.5 rounded-full">Official</span>
                </a>
                <a href={BUSINESS.tokopedia} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-400 hover:text-green-400 transition">
                  🏪 Tokopedia <span className="ml-auto text-xs bg-green-900 text-green-400 px-1.5 py-0.5 rounded-full">Official</span>
                </a>
                <a href={`https://instagram.com/${BUSINESS.instagram}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-400 hover:text-pink-400 transition">
                  <Instagram size={14}/> Instagram
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-500 text-sm">© 2026 Verdura. All rights reserved. Made with 💚 in Tangerang Selatan.</p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"/>
              Admin Online · Fast Response
            </div>
          </div>
        </div>
      </footer>

      {/* ── MOBILE STICKY CTA BAR ── */}
      <div className={`md:hidden fixed bottom-0 left-0 right-0 z-[110] border-t py-3 px-4 flex gap-2 ${darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"} shadow-2xl`}>
        <a href={waGeneral()} target="_blank" rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-green-500 text-white font-bold py-3 rounded-2xl text-sm">
          <MessageCircle size={15}/> WhatsApp
        </a>
        <a href={BUSINESS.shopee} target="_blank" rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-orange-500 text-white font-bold py-3 rounded-2xl text-sm">
          🛍 Shopee
        </a>
        <button onClick={() => { scrollTo("products"); }}
          className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-600 text-white font-bold py-3 rounded-2xl text-sm">
          <Leaf size={15}/> Produk
        </button>
      </div>

      {/* ── OVERLAYS ── */}
      {cartOpen && <CartDrawer cart={cart} onClose={() => setCartOpen(false)} onUpdateQty={updateQty} onRemove={removeItem} darkMode={darkMode}/>}
      {adminOpen && <AdminPanel products={PRODUCTS} onClose={() => setAdminOpen(false)} darkMode={darkMode}/>}
      <FloatingContact darkMode={darkMode}/>
    </div>
  );
}
