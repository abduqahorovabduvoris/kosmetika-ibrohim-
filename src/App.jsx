import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useNavigate,
} from "react-router-dom";
import "./App.css";

// ==========================================
// TELEGRAM BOT SOZLAMALARI (O'zingiznikini qo'ying)
// ==========================================
const TELEGRAM_BOT_TOKEN = "SIZNING_BOT_TOKENINGIZ";
const TELEGRAM_CHAT_ID = "SIZNING_CHAT_IDINGIZ";

// ==========================================
// MAHSULOTLAR BAZASI
// ==========================================
const PRODUCTS = [
  {
    id: 1,
    name: "La Roche-Posay Effaclar Duo+",
    brand: "La Roche-Posay",
    category: "Yuz parvarishi",
    skinType: "Yog'li",
    price: 265000,
    oldPrice: 310000,
    badge: "HIT",
    rating: 4.9,
    volume: "40 ml",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    description:
      "Yog'li va muammoli teri uchun chuqur tozalovchi, husnbuzarlarga qarshi intensiv krem-gel.",
  },
  {
    id: 2,
    name: "Dior Addict Lip Glow Oil",
    brand: "Dior",
    category: "Makiyaj",
    skinType: "Barcha turlar",
    price: 480000,
    oldPrice: null,
    badge: "TOP",
    rating: 5.0,
    volume: "6 ml",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
    description:
      "Gilos moyi bilan boyitilgan oziqlantiruvchi va tabiiy yorqinlik beruvchi lab moyi.",
  },
  {
    id: 3,
    name: "CeraVe Hydrating Cleanser",
    brand: "CeraVe",
    category: "Yuz parvarishi",
    skinType: "Quruq",
    price: 195000,
    oldPrice: 230000,
    badge: "-15%",
    rating: 4.8,
    volume: "236 ml",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80",
    description:
      "3 xil muhim keramidlar va gialuron kislotasi bilan quruq terini yumshoq tozalovchi gel.",
  },
  {
    id: 4,
    name: "Yves Saint Laurent Libre EDP",
    brand: "YSL",
    category: "Atirlar",
    skinType: "Barcha turlar",
    price: 1350000,
    oldPrice: 1520000,
    badge: "LUX",
    rating: 4.9,
    volume: "50 ml",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
    description:
      "Fransuz lavandasi va Marokash apelsin gullari uyg'unligidagi nafis va uzoq saqlanuvchi parfyum.",
  },
  {
    id: 5,
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    category: "Yuz parvarishi",
    skinType: "Aralash",
    price: 175000,
    oldPrice: null,
    badge: "NEW",
    rating: 4.7,
    volume: "30 ml",
    image:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80",
    description:
      "Teri rangini tekislovchi, poralarni toraytiruvchi va yog' balansini nazorat qiluvchi zardob.",
  },
  {
    id: 6,
    name: "Estée Lauder Double Wear Foundation",
    brand: "Estée Lauder",
    category: "Makiyaj",
    skinType: "Aralash",
    price: 620000,
    oldPrice: 690000,
    badge: "HIT",
    rating: 4.9,
    volume: "30 ml",
    image:
      "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=600&q=80",
    description:
      "24 soatgacha o'zgarmasdan turuvchi, yengil va mat qoplamali professional tonal krem.",
  },
  {
    id: 7,
    name: "Olaplex No.3 Hair Perfector",
    brand: "Olaplex",
    category: "Soch parvarishi",
    skinType: "Barcha turlar",
    price: 390000,
    oldPrice: 440000,
    badge: "-12%",
    rating: 4.8,
    volume: "100 ml",
    image:
      "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=600&q=80",
    description:
      "Shikastlangan va bo'yalgan sochlarni molekulyar darajada tiklovchi intensiv niqob.",
  },
  {
    id: 8,
    name: "Laneige Lip Sleeping Mask Berry",
    brand: "Laneige",
    category: "Yuz parvarishi",
    skinType: "Quruq",
    price: 225000,
    oldPrice: null,
    badge: "TOP",
    rating: 4.9,
    volume: "20 g",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    description:
      "Tungi vaqtda lablarni chuqur namlantiruvchi va yumshatuvchi rezavor mevali niqob.",
  },
];

const COMBO_SETS = [
  {
    id: 101,
    name: "Glow Skin Kompleks To'plami",
    brand: "Veloura Box",
    category: "To'plam",
    skinType: "Barcha turlar",
    price: 590000,
    oldPrice: 740000,
    badge: "-20% SET",
    rating: 5.0,
    volume: "3 ta mahsulot",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
    description:
      "Yuz tozalovchi gel, Niacinamide zardobi va namlantiruvchi kremdan iborat tayyor kundalik parvarish to'plami.",
  },
  {
    id: 102,
    name: "Evening Glam Makiyaj To'plami",
    brand: "Veloura Box",
    category: "To'plam",
    skinType: "Barcha turlar",
    price: 980000,
    oldPrice: 1180000,
    badge: "SOVG'ABOP",
    rating: 4.9,
    volume: "3 ta mahsulot",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
    description:
      "Tonal asos, Dior lab moyi va mini-parfyum jamlangan maxsus sovg'a qutisi.",
  },
];

const BRANDS_LIST = [
  { name: "La Roche-Posay", origin: "Fransiya", desc: "Dermatologik teri parvarishi" },
  { name: "Dior Beauty", origin: "Fransiya", desc: "Lyuks makiyaj va parfyumeriya" },
  { name: "CeraVe", origin: "AQSH", desc: "Keramidlarga asoslangan himoya" },
  { name: "The Ordinary", origin: "Kanada", desc: "Klinik faol formulalar" },
  { name: "Yves Saint Laurent", origin: "Fransiya", desc: "Afsonaviy atirlar va lab bo'yoqlari" },
  { name: "Olaplex", origin: "AQSH", desc: "Sochlarni chuqur tiklash texnologiyasi" },
];

const formatPrice = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
};

// ==========================================
// TELEGRAMGA XABAR YUBORISH FUNKSIYASI
// ==========================================
async function sendTelegramMessage(messageText) {
  if (
    !TELEGRAM_BOT_TOKEN ||
    TELEGRAM_BOT_TOKEN === "SIZNING_BOT_TOKENINGIZ" ||
    !TELEGRAM_CHAT_ID ||
    TELEGRAM_CHAT_ID === "SIZNING_CHAT_IDINGIZ"
  ) {
    throw new Error(
      "App.jsx faylida TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID qiymatlarini kiriting!"
    );
  }

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: messageText,
      parse_mode: "HTML",
    }),
  });

  const data = await response.json();
  if (!data.ok) {
    throw new Error(data.description || "Telegram API xatolik qaytardi");
  }
  return data;
}

// ==========================================
// YORDAMCHI KOMPONENT: MAHSULOT KARTASI
// ==========================================
function ProductCard({ product, onAddToCart, onToggleFav, isFav, onQuickView }) {
  return (
    <div className="product-card fade-in">
      <div className="product-img-wrap">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={`fav-btn ${isFav ? "active" : ""}`}
          onClick={() => onToggleFav(product.id)}
          title="Sevimlilarga qo'shish"
        >
          {isFav ? "♥" : "♡"}
        </button>
        <img
          src={product.image}
          alt={product.name}
          onClick={() => onQuickView(product)}
        />
        <button
          className="quick-view-btn"
          onClick={() => onQuickView(product)}
        >
          Tezkor ko'rish
        </button>
      </div>

      <div className="product-info">
        <div className="product-meta">
          <span className="product-brand">{product.brand}</span>
          <span className="product-rating">★ {product.rating}</span>
        </div>
        <h3 className="product-title" onClick={() => onQuickView(product)}>
          {product.name}
        </h3>
        <p className="product-sub">
          {product.category} • {product.volume}
        </p>

        <div className="product-bottom">
          <div className="price-box">
            <span className="current-price">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="old-price">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <button
            className="add-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            + Savatga
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 1-SAHIFA: BOSH SAHIFA (HOME)
// ==========================================
function HomePage({ products, onAddToCart, onToggleFav, favIds, onQuickView }) {
  const bestsellers = products.slice(0, 4);

  return (
    <div className="page-container">
      <section className="hero-section">
        <div className="hero-content slide-up">
          <span className="hero-tag">100% ORIGINAL KOSMETIKA</span>
          <h1>Tabiiy go‘zalligingizni professional parvarish bilan oching</h1>
          <p>
            Jahonning yetakchi dermatologik va lyuks brendlari bir joyda.
            Toshkent va O‘zbekiston bo‘ylab tezkor yetkazib berish.
          </p>
          <div className="hero-actions">
            <Link to="/catalog" className="btn-primary">
              Katalogni ko‘rish
            </Link>
            <Link to="/skin-guide" className="btn-outline">
              Teri testidan o‘tish
            </Link>
          </div>
        </div>
        <div className="hero-visual float-anim">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
            alt="Veloura Cosmetics"
          />
          <div className="hero-floating-card">
            <strong>2 500+</strong>
            <span>Mamnun mijozlar</span>
          </div>
        </div>
      </section>

      <section className="features-strip">
        <div className="feature-item">
          <span className="feature-icon">✦</span>
          <div>
            <h4>Sertifikatlangan mahsulotlar</h4>
            <p>Faqat rasmiy distribyutorlardan keltiriladi</p>
          </div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">⚡</span>
          <div>
            <h4>Tezkor yetkazib berish</h4>
            <p>Toshkent ichida 2 soatda, viloyatlarga 1-2 kunda</p>
          </div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">✈</span>
          <div>
            <h4>Telegram orqali nazorat</h4>
            <p>Buyurtmangiz darhol menejer botiga tushadi</p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <span className="section-subtitle">ENG KO‘P SOTILGAN</span>
            <h2>Hafta xitlari</h2>
          </div>
          <Link to="/catalog" className="view-all-link">
            Barchasini ko‘rish →
          </Link>
        </div>
        <div className="products-grid">
          {bestsellers.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onAddToCart={onAddToCart}
              onToggleFav={onToggleFav}
              isFav={favIds.includes(item.id)}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>

      <section className="promo-banner">
        <div className="promo-text">
          <span className="promo-badge">MAXSUS TAKLIF</span>
          <h2>Qaysi krem teringizga mos kelishini bilmayapsizmi?</h2>
          <p>
            30 soniyalik bepul interaktiv testimizdan o‘ting va teri turingizga
            mos vositalarni darhol tanlab oling.
          </p>
          <Link to="/skin-guide" className="btn-primary">
            Testni boshlash
          </Link>
        </div>
      </section>
    </div>
  );
}

// ==========================================
// 2-SAHIFA: KATALOG (CATALOG)
// ==========================================
function CatalogPage({
  products,
  onAddToCart,
  onToggleFav,
  favIds,
  onQuickView,
}) {
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [selectedSkin, setSelectedSkin] = useState("Barchasi");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyFavs, setOnlyFavs] = useState(false);

  const categories = [
    "Barchasi",
    "Yuz parvarishi",
    "Makiyaj",
    "Atirlar",
    "Soch parvarishi",
  ];
  const skinTypes = ["Barchasi", "Quruq", "Yog'li", "Aralash", "Barcha turlar"];

  const filteredProducts = products.filter((item) => {
    const matchCat =
      selectedCategory === "Barchasi" || item.category === selectedCategory;
    const matchSkin =
      selectedSkin === "Barchasi" || item.skinType === selectedSkin;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFav = !onlyFavs || favIds.includes(item.id);
    return matchCat && matchSkin && matchSearch && matchFav;
  });

  return (
    <div className="page-container">
      <div className="page-banner">
        <h1>Kosmetika Katalogi</h1>
        <p>O‘zingizga mos parvarish va go‘zallik vositalarini tanlang</p>
      </div>

      <div className="catalog-controls">
        <input
          type="text"
          className="search-input"
          placeholder="Mahsulot yoki brend nomini yozing..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="filter-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pill-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="sub-filters">
          <div className="skin-select-wrap">
            <label>Teri turi:</label>
            <select
              value={selectedSkin}
              onChange={(e) => setSelectedSkin(e.target.value)}
            >
              {skinTypes.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <button
            className={`fav-filter-btn ${onlyFavs ? "active" : ""}`}
            onClick={() => setOnlyFavs(!onlyFavs)}
          >
            ♥ Sevimlilar ({favIds.length})
          </button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h3>Hech narsa topilmadi</h3>
          <p>Qidiruv so‘zini yoki filtrlarni o‘zgartirib ko‘ring.</p>
          <button
            className="btn-primary"
            onClick={() => {
              setSelectedCategory("Barchasi");
              setSelectedSkin("Barchasi");
              setSearchQuery("");
              setOnlyFavs(false);
            }}
          >
            Filtrlarni tozalash
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onAddToCart={onAddToCart}
              onToggleFav={onToggleFav}
              isFav={favIds.includes(item.id)}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ==========================================
// 3-SAHIFA: BRENDLAR VA AKSIYALAR (BRANDS)
// ==========================================
function BrandsPage({ onAddToCart, onToggleFav, favIds, onQuickView }) {
  return (
    <div className="page-container">
      <div className="page-banner">
        <h1>Brendlar va Maxsus Setlar</h1>
        <p>Rasmiy hamkor brendlar va 20% gacha tejamkor sovg‘a to‘plamlari</p>
      </div>

      <section className="section-block">
        <h2>Chegirmali Combo To‘plamlar</h2>
        <div className="products-grid two-col">
          {COMBO_SETS.map((setItem) => (
            <ProductCard
              key={setItem.id}
              product={setItem}
              onAddToCart={onAddToCart}
              onToggleFav={onToggleFav}
              isFav={favIds.includes(setItem.id)}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2>Rasmiy Brendlarimiz</h2>
        <div className="brands-grid">
          {BRANDS_LIST.map((b, idx) => (
            <div key={idx} className="brand-card slide-up">
              <span className="brand-origin">{b.origin}</span>
              <h3>{b.name}</h3>
              <p>{b.desc}</p>
              <Link to="/catalog" className="brand-link">
                Mahsulotlarni ko‘rish →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ==========================================
// 4-SAHIFA: INTERAKTIV TERI TESTI (SKIN GUIDE)
// ==========================================
function SkinGuidePage({ products, onAddToCart }) {
  const [skinAnswer, setSkinAnswer] = useState("Quruq");
  const [goalAnswer, setGoalAnswer] = useState("Namlantirish");
  const [showResult, setShowResult] = useState(false);

  const recommended = products.filter(
    (p) => p.skinType === skinAnswer || p.skinType === "Barcha turlar"
  );

  return (
    <div className="page-container">
      <div className="page-banner">
        <h1>Shaxsiy Teri Parvarishi Testi</h1>
        <p>2 ta savolga javob bering va o‘zingizga mos vositalarni oling</p>
      </div>

      <div className="quiz-card">
        <div className="quiz-step">
          <h3>1. Yuzingizni yuvgandan 1 soat o‘tib teringiz qanday holatda bo‘ladi?</h3>
          <div className="quiz-options">
            {[
              { val: "Quruq", label: "Tortishadi va quruqlashadi" },
              { val: "Yog'li", label: "Yaltirab, yog' ajraladi" },
              { val: "Aralash", label: "Peshona va burun yog'li, yonoqlar normal" },
            ].map((opt) => (
              <button
                key={opt.val}
                className={`quiz-opt-btn ${
                  skinAnswer === opt.val ? "selected" : ""
                }`}
                onClick={() => {
                  setSkinAnswer(opt.val);
                  setShowResult(false);
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="quiz-step">
          <h3>2. Asosiy maqsadingiz nima?</h3>
          <div className="quiz-options">
            {["Namlantirish", "Toshmalarga qarshi", "Yorqinlik va makiyaj"].map(
              (goal) => (
                <button
                  key={goal}
                  className={`quiz-opt-btn ${
                    goalAnswer === goal ? "selected" : ""
                  }`}
                  onClick={() => {
                    setGoalAnswer(goal);
                    setShowResult(false);
                  }}
                >
                  {goal}
                </button>
              )
            )}
          </div>
        </div>

        <button
          className="btn-primary full-btn"
          onClick={() => setShowResult(true)}
        >
          Natijani ko‘rish
        </button>

        {showResult && (
          <div className="quiz-result fade-in">
            <h3>
              Sizning teri turingiz: <span>{skinAnswer}</span> ({goalAnswer})
            </h3>
            <p>Mutaxassislarimiz siz uchun quyidagi vositalarni tavsiya qiladi:</p>
            <div className="recommended-list">
              {recommended.slice(0, 3).map((item) => (
                <div key={item.id} className="rec-item">
                  <img src={item.image} alt={item.name} />
                  <div className="rec-info">
                    <h4>{item.name}</h4>
                    <span>{formatPrice(item.price)}</span>
                  </div>
                  <button
                    className="add-cart-btn"
                    onClick={() => onAddToCart(item)}
                  >
                    + Savatga
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 5-SAHIFA: SAVATCHA VA TELEGRAM BUYURTMA (CART)
// ==========================================
function CartAndOrderPage({
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  showToast,
}) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [address, setAddress] = useState("");
  const [deliveryType, setDeliveryType] = useState("Kuryer orqali (Toshkent)");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  // Aloqa / Konsultatsiya formasi state
  const [consultName, setConsultName] = useState("");
  const [consultPhone, setConsultPhone] = useState("+998 ");
  const [consultMsg, setConsultMsg] = useState("");
  const [consultLoading, setConsultLoading] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryCost =
    cart.length === 0 ? 0 : subtotal >= 500000 ? 0 : 25000;
  const total = subtotal + deliveryCost;

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast("Savatchangiz bo‘sh!", "error");
      return;
    }

    setLoading(true);
    const itemsText = cart
      .map(
        (item, index) =>
          `${index + 1}. <b>${item.name}</b> — ${item.qty} dona (${formatPrice(
            item.price * item.qty
          )})`
      )
      .join("\n");

    const telegramText = `
🛍 <b>YANGI KOSMETIKA BUYURTMASI!</b>

👤 <b>Mijoz:</b> ${customerName}
📞 <b>Telefon:</b> ${phone}
📍 <b>Manzil:</b> ${address}
🚚 <b>Yetkazib berish:</b> ${deliveryType}
💬 <b>Izoh:</b> ${comment || "Yo'q"}

📦 <b>Mahsulotlar:</b>
${itemsText}

💰 <b>Jami to'lov:</b> ${formatPrice(total)}
    `;

    try {
      await sendTelegramMessage(telegramText);
      showToast(
        "Buyurtmangiz Telegram botga muvaffaqiyatli yuborildi!",
        "success"
      );
      onClearCart();
      setCustomerName("");
      setPhone("+998 ");
      setAddress("");
      setComment("");
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleConsultSubmit = async (e) => {
    e.preventDefault();
    setConsultLoading(true);

    const text = `
💌 <b>KOSMETOLOG MASLAHATI SO‘ROVI</b>

👤 <b>Ism:</b> ${consultName}
📞 <b>Telefon:</b> ${consultPhone}
❓ <b>Savol:</b> ${consultMsg}
    `;

    try {
      await sendTelegramMessage(text);
      showToast("Savolingiz Telegramga yuborildi! Tez orada bog'lanamiz.", "success");
      setConsultName("");
      setConsultPhone("+998 ");
      setConsultMsg("");
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setConsultLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-banner">
        <h1>Savatcha va Rasmiylashtirish</h1>
        <p>Buyurtmangiz to‘g‘ridan-to‘g‘ri Telegram menejerimizga yuboriladi</p>
      </div>

      <div className="cart-layout">
        <div className="cart-items-box">
          <h2>Tanlangan mahsulotlar ({cart.length})</h2>

          {cart.length === 0 ? (
            <div className="empty-state">
              <p>Hozircha savatchada mahsulot yo‘q.</p>
              <Link to="/catalog" className="btn-primary">
                Xaridni boshlash
              </Link>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} className="cart-row">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-row-info">
                    <h4>{item.name}</h4>
                    <span className="cart-row-price">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <div className="qty-controls">
                    <button onClick={() => onUpdateQty(item.id, item.qty - 1)}>
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => onUpdateQty(item.id, item.qty + 1)}>
                      +
                    </button>
                  </div>
                  <button
                    className="remove-item-btn"
                    onClick={() => onRemoveItem(item.id)}
                    title="O'chirish"
                  >
                    ✕
                  </button>
                </div>
              ))}

              <div className="cart-summary">
                <div className="summary-line">
                  <span>Mahsulotlar summasi:</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="summary-line">
                  <span>Yetkazib berish (500 000 so‘mdan bepul):</span>
                  <span>
                    {deliveryCost === 0 ? "Bepul" : formatPrice(deliveryCost)}
                  </span>
                </div>
                <div className="summary-line total">
                  <span>Jami:</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="checkout-box">
          <h2>Telegram orqali buyurtma berish</h2>
          <form onSubmit={handleOrderSubmit} className="order-form">
            <label>
              Ism va familiyangiz *
              <input
                type="text"
                required
                placeholder="Masalan: Malika Karimova"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </label>

            <label>
              Telefon raqamingiz *
              <input
                type="tel"
                required
                placeholder="+998 90 123 45 67"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>

            <label>
              Yetkazib berish usuli
              <select
                value={deliveryType}
                onChange={(e) => setDeliveryType(e.target.value)}
              >
                <option>Kuryer orqali (Toshkent)</option>
                <option>BTS / Pochta (Viloyatlarga)</option>
                <option>Do‘kondan olib ketish</option>
              </select>
            </label>

            <label>
              Manzil *
              <input
                type="text"
                required
                placeholder="Tuman, ko‘cha, uy raqami"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </label>

            <label>
              Qo‘shimcha izoh
              <textarea
                rows="2"
                placeholder="Masalan: Soat 18:00 dan keyin yetkazing"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </label>

            <button
              type="submit"
              className="btn-primary full-btn"
              disabled={loading}
            >
              {loading
                ? "Telegramga yuborilmoqda..."
                : "Buyurtmani tasdiqlash (Telegram)"}
            </button>
          </form>
        </div>
      </div>

      {/* ALOQA VA KONSULTATSIYA BO'LIMI */}
      <div className="contact-section">
        <div className="contact-info">
          <h2>Bepul kosmetolog maslahati</h2>
          <p>
            Mahsulot tanlashda ikkilanyapsizmi? Savolingizni qoldiring —
            mutaxassisimiz Telegram orqali sizga javob beradi.
          </p>
          <ul>
            <li>📍 Toshkent sh., Amir Temur shoh ko‘chasi, 45-uy</li>
            <li>🕒 Ish vaqti: Har kuni 09:00 – 22:00</li>
            <li>📞 Call-markaz: +998 (71) 200-45-45</li>
          </ul>
        </div>

        <form onSubmit={handleConsultSubmit} className="consult-form">
          <input
            type="text"
            required
            placeholder="Ismingiz"
            value={consultName}
            onChange={(e) => setConsultName(e.target.value)}
          />
          <input
            type="tel"
            required
            placeholder="Telefon raqamingiz"
            value={consultPhone}
            onChange={(e) => setConsultPhone(e.target.value)}
          />
          <textarea
            rows="3"
            required
            placeholder="Savolingizni yozing..."
            value={consultMsg}
            onChange={(e) => setConsultMsg(e.target.value)}
          />
          <button
            type="submit"
            className="btn-outline"
            disabled={consultLoading}
          >
            {consultLoading ? "Yuborilmoqda..." : "Savolni Telegramga yuborish"}
          </button>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// ASOSIY APP KOMPONENTI
// ==========================================
function MainLayout() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("veloura_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [favIds, setFavIds] = useState(() => {
    const saved = localStorage.getItem("veloura_favs");
    return saved ? JSON.parse(saved) : [];
  });

  const [quickProduct, setQuickProduct] = useState(null);
  const [toast, setToast] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("veloura_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("veloura_favs", JSON.stringify(favIds));
  }, [favIds]);

  const showToast = (text, type = "success") => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`"${product.name}" savatchaga qo‘shildi`);
  };

  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
      );
    }
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => setCart([]);

  const handleToggleFav = (id) => {
    setFavIds((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app-wrapper">
      {/* TOAST XABARNOMA */}
      {toast && (
        <div className={`toast-msg ${toast.type}`}>{toast.text}</div>
      )}

      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-inner">
          <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
            VELOURA<span>BEAUTY</span>
          </Link>

          <nav className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
            <NavLink to="/" end onClick={() => setMobileMenuOpen(false)}>
              Bosh sahifa
            </NavLink>
            <NavLink to="/catalog" onClick={() => setMobileMenuOpen(false)}>
              Katalog
            </NavLink>
            <NavLink to="/brands" onClick={() => setMobileMenuOpen(false)}>
              Brendlar & Setlar
            </NavLink>
            <NavLink to="/skin-guide" onClick={() => setMobileMenuOpen(false)}>
              Teri testi
            </NavLink>
            <NavLink to="/cart" onClick={() => setMobileMenuOpen(false)}>
              Savatcha & Aloqa
            </NavLink>
          </nav>

          <div className="nav-actions">
            <Link to="/cart" className="cart-pill">
              🛍 Savatcha <span className="cart-badge">{totalCartCount}</span>
            </Link>
            <button
              className="burger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* 5 TA SAHIFA MARSHRUTLARI */}
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                products={PRODUCTS}
                onAddToCart={handleAddToCart}
                onToggleFav={handleToggleFav}
                favIds={favIds}
                onQuickView={setQuickProduct}
              />
            }
          />
          <Route
            path="/catalog"
            element={
              <CatalogPage
                products={PRODUCTS}
                onAddToCart={handleAddToCart}
                onToggleFav={handleToggleFav}
                favIds={favIds}
                onQuickView={setQuickProduct}
              />
            }
          />
          <Route
            path="/brands"
            element={
              <BrandsPage
                onAddToCart={handleAddToCart}
                onToggleFav={handleToggleFav}
                favIds={favIds}
                onQuickView={setQuickProduct}
              />
            }
          />
          <Route
            path="/skin-guide"
            element={
              <SkinGuidePage
                products={PRODUCTS}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartAndOrderPage
                cart={cart}
                onUpdateQty={handleUpdateQty}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                showToast={showToast}
              />
            }
          />
        </Routes>
      </main>

      {/* TEZKOR KO'RISH MODALI */}
      {quickProduct && (
        <div className="modal-backdrop" onClick={() => setQuickProduct(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setQuickProduct(null)}
            >
              ✕
            </button>
            <div className="modal-grid">
              <img src={quickProduct.image} alt={quickProduct.name} />
              <div className="modal-details">
                <span className="product-brand">{quickProduct.brand}</span>
                <h2>{quickProduct.name}</h2>
                <p className="modal-meta">
                  Kategoriya: {quickProduct.category} | Teri turi:{" "}
                  {quickProduct.skinType} | Hajmi: {quickProduct.volume}
                </p>
                <p className="modal-desc">{quickProduct.description}</p>
                <div className="modal-price">
                  {formatPrice(quickProduct.price)}
                </div>
                <button
                  className="btn-primary full-btn"
                  onClick={() => {
                    handleAddToCart(quickProduct);
                    setQuickProduct(null);
                  }}
                >
                  Savatchaga qo‘shish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <h3>VELOURA BEAUTY</h3>
            <p>Original kosmetika va teri parvarishi onlayn do‘koni.</p>
          </div>
          <div className="footer-links">
            <Link to="/">Bosh sahifa</Link>
            <Link to="/catalog">Katalog</Link>
            <Link to="/brands">Brendlar</Link>
            <Link to="/skin-guide">Teri testi</Link>
            <Link to="/cart">Buyurtma berish</Link>
          </div>
          <p className="copyright">© 2026 Veloura Beauty. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout />
    </BrowserRouter>
  );
}