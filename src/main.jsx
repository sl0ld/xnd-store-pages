import React, { useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowUpDown,
  ChevronDown,
  Grid2X2,
  Heart,
  Home,
  Menu,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  Truck,
  User,
  X,
} from "lucide-react";
import "./styles.css";

const products = [
  {
    id: 1,
    brand: "Urban Line",
    name: "تيشيرت قطن بقصة عصرية",
    category: "تيشيرتات",
    price: 4.8,
    oldPrice: 8.2,
    color: "أبيض",
    size: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
    rating: 4.6,
    tag: "جديد",
  },
  {
    id: 2,
    brand: "North Studio",
    name: "قميص أوكسفورد بأزرار",
    category: "قمصان",
    price: 9.5,
    oldPrice: 14.0,
    color: "أزرق",
    size: ["M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
    rating: 4.4,
    tag: "خصم",
  },
  {
    id: 3,
    brand: "Apex",
    name: "بنطال تشينو سليم",
    category: "بناطيل",
    price: 12.9,
    oldPrice: 18.0,
    color: "كاكي",
    size: ["30", "32", "34", "36"],
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80",
    rating: 4.5,
    tag: "وصل حديثا",
  },
  {
    id: 4,
    brand: "Coast",
    name: "جاكيت خفيف بسحاب",
    category: "جاكيتات",
    price: 18.5,
    oldPrice: 25.0,
    color: "أسود",
    size: ["M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    tag: "مميز",
  },
  {
    id: 5,
    brand: "Runner",
    name: "هودي رياضي بجيب أمامي",
    category: "ملابس رياضية",
    price: 11.2,
    oldPrice: 16.5,
    color: "رمادي",
    size: ["S", "M", "L"],
    image:
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=900&q=80",
    rating: 4.2,
    tag: "عرض",
  },
  {
    id: 6,
    brand: "Denim Co",
    name: "جينز مستقيم بخصر متوسط",
    category: "جينز",
    price: 14.7,
    oldPrice: 21.0,
    color: "أزرق",
    size: ["30", "32", "34"],
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80",
    rating: 4.3,
    tag: "خصم",
  },
  {
    id: 7,
    brand: "Daily Fit",
    name: "بولو كلاسيكي مطرز",
    category: "بولو",
    price: 7.4,
    oldPrice: 10.0,
    color: "أخضر",
    size: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=900&q=80",
    rating: 4.1,
    tag: "خفيف",
  },
  {
    id: 8,
    brand: "Mode Street",
    name: "شورت كاجوال برباط",
    category: "شورتات",
    price: 6.9,
    oldPrice: 9.5,
    color: "بيج",
    size: ["M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=80",
    rating: 4.0,
    tag: "صيفي",
  },
];

const categories = ["الكل", ...new Set(products.map((item) => item.category))];
const sizes = ["S", "M", "L", "XL", "30", "32", "34", "36"];
const colors = ["أبيض", "أزرق", "كاكي", "أسود", "رمادي", "أخضر", "بيج"];
const quickFilters = ["الماركة", "المقاس", "السعر", "اللون"];

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [sort, setSort] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentView, setCurrentView] = useState("home");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const searchInputRef = useRef(null);

  const openCatalog = (nextCategory = "الكل") => {
    setCategory(nextCategory);
    setCurrentView("catalog");
    setSelectedProduct(null);
    setShowFilters(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredProducts = useMemo(() => {
    const list = products.filter((product) => {
      const text = `${product.brand} ${product.name} ${product.category}`;
      return (
        text.includes(query) &&
        (category === "الكل" || product.category === category) &&
        (!selectedSize || product.size.includes(selectedSize)) &&
        (!selectedColor || product.color === selectedColor)
      );
    });

    return [...list].sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "discount") return b.oldPrice - b.price - (a.oldPrice - a.price);
      return b.rating - a.rating;
    });
  }, [category, query, selectedColor, selectedSize, sort]);

  const toggleWishlist = (id) => {
    setWishlist((items) =>
      items.includes(id) ? items.filter((item) => item !== id) : [...items, id],
    );
  };

  const addToCart = (id) => {
    setCart((items) => [...items, id]);
  };

  const openView = (view) => {
    setCurrentView(view);
    setSelectedProduct(null);
    setShowFilters(false);
    if (view === "categories") {
      openCatalog("الكل");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const focusSearch = () => {
    setShowSearch(true);
  };

  const submitSearch = (term = searchTerm) => {
    const cleanTerm = term.trim() || "ملابس";
    setSearchTerm(cleanTerm);
    setQuery(cleanTerm);
    setCategory("الكل");
    setCurrentView("search");
    setSelectedProduct(null);
    setShowSearch(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProduct = (product) => {
    setCurrentView("home");
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeProduct = () => {
    setSelectedProduct(null);
    setCurrentView("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearFilters = () => {
    setCategory("الكل");
    setSelectedSize("");
    setSelectedColor("");
    setQuery("");
  };

  return (
    <main>
      <TopStrip />
      <Header query={query} setQuery={setQuery} cartCount={cart.length} openCatalog={openCatalog} />
      <MobileHeader
        query={query}
        setQuery={setQuery}
        cartCount={cart.length}
        onMenuOpen={() => setShowMenu(true)}
        onSearchFocus={focusSearch}
        searchInputRef={searchInputRef}
      />
      {showMenu && (
        <MobileMenu
          onClose={() => setShowMenu(false)}
          onCategorySelect={(nextCategory) => {
            setShowMenu(false);
            openCatalog(nextCategory);
          }}
        />
      )}
      {showSearch && (
        <SearchOverlay
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onClose={() => setShowSearch(false)}
          onSubmit={submitSearch}
        />
      )}

      {selectedProduct ? (
        <ProductDetail
          product={selectedProduct}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          addToCart={addToCart}
          onBack={closeProduct}
        />
      ) : currentView === "wishlist" ? (
        <SimpleView
          title="المفضلة"
          subtitle={wishlist.length ? "منتجاتك المحفوظة" : "ما أضفت منتجات للمفضلة بعد"}
          products={products.filter((product) => wishlist.includes(product.id))}
          openProduct={openProduct}
        />
      ) : currentView === "cart" ? (
        <SimpleView
          title="السلة"
          subtitle={cart.length ? `${cart.length} منتج في السلة` : "السلة فارغة حاليا"}
          products={cart.map((id) => products.find((product) => product.id === id)).filter(Boolean)}
          openProduct={openProduct}
        />
      ) : currentView === "account" ? (
        <AccountView />
      ) : currentView === "catalog" ? (
        <CatalogPage
          category={category}
          setCategory={setCategory}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          sort={sort}
          setSort={setSort}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          filteredProducts={filteredProducts}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          addToCart={addToCart}
          openProduct={openProduct}
          clearFilters={clearFilters}
        />
      ) : currentView === "search" ? (
        <SearchResultsPage
          searchTerm={searchTerm}
          products={products}
          openProduct={openProduct}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          addToCart={addToCart}
        />
      ) : (
        <>
          <HomePage
            products={products}
            openProduct={openProduct}
            openCatalog={openCatalog}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            addToCart={addToCart}
          />
          <div className="legacy-catalog" hidden>
      <section className="promo-band">
        <div>
          <p>ملابس رجالية</p>
          <h1>ستايل يومي، أسعار أخف، وتوصيل سريع</h1>
        </div>
        <span>خصومات حتى 60%</span>
      </section>

      <section className="mobile-title">
        <button aria-label="رجوع">
          <ArrowLeft size={18} />
        </button>
        <h1>ملابس</h1>
        <span aria-hidden="true"></span>
      </section>

      <nav className="tabs" aria-label="أقسام الملابس">
        {categories.map((item) => (
          <button
            className={category === item ? "active" : ""}
            key={item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <section className="mobile-controls" aria-label="أدوات التصفح">
        <button onClick={() => setShowFilters(true)}>
          <SlidersHorizontal size={16} />
          تصفية
        </button>
        <label>
          <ArrowUpDown size={16} />
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="recommended">تصنيف</option>
            <option value="low">الأرخص</option>
            <option value="high">الأغلى</option>
            <option value="discount">الخصم</option>
          </select>
          <ChevronDown size={14} />
        </label>
        {quickFilters.map((filter) => (
          <button key={filter}>
            {filter}
            <ChevronDown size={14} />
          </button>
        ))}
      </section>

      <section className="content-shell">
        <aside className={`filters ${showFilters ? "open" : ""}`}>
          <div className="filter-head">
            <h2>تصفية</h2>
            <button onClick={() => setShowFilters(false)} aria-label="إغلاق">
              <X size={18} />
            </button>
          </div>

          <FilterSection title="المقاس">
            <div className="chip-grid">
              {sizes.map((size) => (
                <button
                  className={selectedSize === size ? "selected" : ""}
                  key={size}
                  onClick={() => setSelectedSize(selectedSize === size ? "" : size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="اللون">
            <div className="color-list">
              {colors.map((color) => (
                <button
                  className={selectedColor === color ? "selected" : ""}
                  key={color}
                  onClick={() => setSelectedColor(selectedColor === color ? "" : color)}
                >
                  <span data-color={color}></span>
                  {color}
                </button>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="السعر">
            <label className="range-line">
              أقل من 200 ر.س
              <input type="checkbox" defaultChecked />
            </label>
            <label className="range-line">
              العروض فقط
              <input type="checkbox" defaultChecked />
            </label>
          </FilterSection>

          <button className="clear-btn" onClick={clearFilters}>
            مسح الفلاتر
          </button>
        </aside>

        <section className="catalog">
          <div className="catalog-toolbar">
            <div>
              <h2>ملابس رجالية</h2>
              <p>{filteredProducts.length} منتج</p>
            </div>
            <label className="sort-control">
              <ArrowUpDown size={17} />
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="recommended">الأعلى تقييما</option>
                <option value="low">السعر من الأقل</option>
                <option value="high">السعر من الأعلى</option>
                <option value="discount">أكبر خصم</option>
              </select>
              <ChevronDown size={16} />
            </label>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div
                  className="image-wrap"
                  onClick={() => openProduct(product)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") openProduct(product);
                  }}
                  role="button"
                  tabIndex="0"
                >
                  <img src={product.image} alt={product.name} />
                  <button
                    className={`heart ${wishlist.includes(product.id) ? "saved" : ""}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    aria-label="إضافة للمفضلة"
                  >
                    <Heart size={18} />
                  </button>
                  <span>{product.tag}</span>
                </div>
                <div className="product-info">
                  <div className="brand-line">
                    <strong>{product.brand}</strong>
                    <small>
                      <Star size={13} />
                      {product.rating}
                    </small>
                  </div>
                  <p>{product.name}</p>
                  <div className="price-line">
                    <b>{product.price.toFixed(1)} ر.س</b>
                    <del>{product.oldPrice.toFixed(1)} ر.س</del>
                  </div>
                  <button className="details-btn" onClick={() => openProduct(product)}>
                    تفاصيل المنتج
                  </button>
                  <button className="cart-btn" onClick={() => addToCart(product.id)}>
                    <ShoppingBag size={17} />
                    أضف للسلة
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
          </div>
        </>
      )}

      <BottomNav cartCount={cart.length} currentView={currentView} onNavigate={openView} />
    </main>
  );
}

const homeCategories = [
  {
    title: "أحدث التشكيلة",
    category: "الكل",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "قمصان",
    category: "قمصان",
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "أحذية",
    category: "الكل",
    image:
      "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "جاكيتات",
    category: "الكل",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "ملابس رياضية",
    category: "ملابس رياضية",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "ماركات",
    category: "الكل",
    image:
      "https://images.unsplash.com/photo-1542060748-10c28b62716f?auto=format&fit=crop&w=700&q=80",
  },
];

const shoeTiles = [
  {
    brand: "Nike",
    name: "Air Max",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
  },
  {
    brand: "Adidas",
    name: "Racer",
    image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=700&q=80",
  },
  {
    brand: "Puma",
    name: "Court",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=700&q=80",
  },
  {
    brand: "New Balance",
    name: "327",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=700&q=80",
  },
  {
    brand: "On",
    name: "Cloud",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=700&q=80",
  },
];

const brandTiles = ["PUMA", "ADIDAS", "NIKE", "VANS", "THE NORTH FACE", "NEW BALANCE"];

const editorialTiles = [
  {
    title: "إطلالة نهاية الأسبوع",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "أساسيات الدوام",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "ستايل السفر",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "ملابس رياضية",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
  },
];

function HomePage({ products, openProduct, openCatalog, wishlist, toggleWishlist, addToCart }) {
  const expandedProducts = [...products, ...products.slice(0, 4)];

  return (
    <section className="home-page">
      <div className="home-shell">
        <section className="home-hero" onClick={() => openCatalog("الكل")} role="button" tabIndex="0">
          <button className="carousel-arrow right" aria-label="التالي">
            <ArrowLeft size={18} />
          </button>
          <img
            src="https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1800&q=80"
            alt=""
          />
          <div>
            <p>وصل حديثا</p>
            <h1>تشكيلة رجالية جديدة وصلت</h1>
            <span>خصومات مختارة حتى 60%</span>
            <button onClick={(event) => {
              event.stopPropagation();
              openCatalog("الكل");
            }}>تسوق الآن</button>
          </div>
          <button className="carousel-arrow left" aria-label="السابق">
            <ArrowLeft size={18} />
          </button>
        </section>

        <section className="home-category-rail" aria-label="الأقسام">
          {homeCategories.map((item) => (
            <button key={item.title} onClick={() => openCatalog(item.category)}>
              <img src={item.image} alt="" />
              <span>{item.title}</span>
            </button>
          ))}
        </section>

        <PromoBanner
          title="فوز أو خسارة، الدعم مستمر"
          subtitle="خصومات على القمصان الرياضية والأحذية"
          image="https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1600&q=80"
          onClick={() => openCatalog("ملابس رياضية")}
          compact
        />

        <ShoeShowcase openCatalog={openCatalog} />

        <EditorialRail openCatalog={openCatalog} />

        <ProductRail
          title="استرداد نقدي 30% على الملابس والأحذية الرجالية"
          subtitle="مختارات عليها طلب"
          products={expandedProducts.slice(0, 6)}
          openProduct={openProduct}
          openCatalog={openCatalog}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          addToCart={addToCart}
          dense
        />

        <BrandStrip openCatalog={openCatalog} />

        <ProductRail
          title="وصل حديثا"
          subtitle="ستايلات يومية للدوام والمشاوير"
          products={expandedProducts.slice(4, 10)}
          openProduct={openProduct}
          openCatalog={openCatalog}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          addToCart={addToCart}
          dense
        />

        <PromoBanner
          title="تخفيضات موفقة"
          subtitle="منتجات مختارة بأسعار أقل"
          image="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1600&q=80"
          onClick={() => openCatalog("الكل")}
        />

        <section className="story-grid">
          {editorialTiles.map((item) => (
            <article key={item.title} onClick={() => openCatalog("الكل")} role="button" tabIndex="0">
              <img src={item.image} alt="" />
              <strong>{item.title}</strong>
            </article>
          ))}
        </section>
      </div>

      <HomeFooter />
    </section>
  );
}

function ProductRail({ title, subtitle, products, openProduct, openCatalog, wishlist, toggleWishlist, addToCart, dense = false }) {
  return (
    <section className={`home-section ${dense ? "dense" : ""}`}>
      <div className="home-section-title">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <button onClick={() => openCatalog?.("الكل")}>اعرض الكل</button>
      </div>
      <div className="home-product-rail">
        {products.map((product) => (
          <article className="home-product-card" key={`${title}-${product.id}`}>
            <button
              className={`heart ${wishlist.includes(product.id) ? "saved" : ""}`}
              onClick={() => toggleWishlist(product.id)}
              aria-label="إضافة للمفضلة"
            >
              <Heart size={17} />
            </button>
            <div className="home-product-image" onClick={() => openProduct(product)} role="button" tabIndex="0">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="home-product-info">
              <strong>{product.brand}</strong>
              <p>{product.name}</p>
              <div>
                <b>{product.price.toFixed(1)} ر.س</b>
                <del>{product.oldPrice.toFixed(1)} ر.س</del>
              </div>
              <button onClick={() => addToCart(product.id)}>أضف للسلة</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PromoBanner({ title, subtitle, image, onClick, compact = false }) {
  return (
    <section className={`home-promo ${compact ? "compact" : ""}`} onClick={onClick} role="button" tabIndex="0">
      <img src={image} alt="" />
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
        <button onClick={(event) => {
          event.stopPropagation();
          onClick?.();
        }}>تسوق الآن</button>
      </div>
    </section>
  );
}

function ShoeShowcase({ openCatalog }) {
  return (
    <section className="shoe-showcase">
      <div className="home-section-title">
        <div>
          <h2>أشهر تشكيلات الأحذية</h2>
          <p>اختيارات رياضية وكاجوال للرجال</p>
        </div>
        <button onClick={() => openCatalog("الكل")}>اعرض الكل</button>
      </div>
      <div className="shoe-rail">
        {shoeTiles.map((shoe) => (
          <button key={shoe.name} onClick={() => openCatalog("الكل")}>
            <span>{shoe.brand}</span>
            <img src={shoe.image} alt="" />
            <strong>{shoe.name}</strong>
          </button>
        ))}
      </div>
    </section>
  );
}

function EditorialRail({ openCatalog }) {
  const brands = [
    {
      name: "Urban",
      image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Apex",
      image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Runner",
      image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Denim Co",
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Coast",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <section className="editorial-rail">
      <div className="home-section-title">
        <div>
          <h2>ماركات عليها طلب</h2>
          <p>صور كبيرة مثل واجهة المتاجر الاحترافية</p>
        </div>
      </div>
      <div>
        {brands.map((brand) => (
          <button key={brand.name} onClick={() => openCatalog("الكل")}>
            <img src={brand.image} alt="" />
            <strong>{brand.name}</strong>
          </button>
        ))}
      </div>
    </section>
  );
}

function BrandStrip({ openCatalog }) {
  return (
    <section className="brand-strip">
      <div className="home-section-title">
        <div>
          <h2>أشهر الماركات</h2>
          <p>تصفح حسب العلامة</p>
        </div>
      </div>
      <div>
        {brandTiles.map((brand) => (
          <button key={brand} onClick={() => openCatalog("الكل")}>{brand}</button>
        ))}
      </div>
    </section>
  );
}

function CatalogPage({
  category,
  setCategory,
  selectedSize,
  setSelectedSize,
  selectedColor,
  setSelectedColor,
  sort,
  setSort,
  showFilters,
  setShowFilters,
  filteredProducts,
  wishlist,
  toggleWishlist,
  addToCart,
  openProduct,
  clearFilters,
}) {
  return (
    <>
      <section className="mobile-title">
        <button aria-label="رجوع">
          <ArrowLeft size={18} />
        </button>
        <h1>ملابس</h1>
        <span aria-hidden="true"></span>
      </section>

      <nav className="tabs" aria-label="أقسام الملابس">
        {categories.map((item) => (
          <button
            className={category === item ? "active" : ""}
            key={item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <section className="mobile-controls" aria-label="أدوات التصفح">
        <button onClick={() => setShowFilters(true)}>
          <SlidersHorizontal size={16} />
          تصفية
        </button>
        <label>
          <ArrowUpDown size={16} />
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="recommended">تصنيف</option>
            <option value="low">الأرخص</option>
            <option value="high">الأغلى</option>
            <option value="discount">الخصم</option>
          </select>
          <ChevronDown size={14} />
        </label>
        {quickFilters.map((filter) => (
          <button key={filter}>
            {filter}
            <ChevronDown size={14} />
          </button>
        ))}
      </section>

      <section className="content-shell">
        <aside className={`filters ${showFilters ? "open" : ""}`}>
          <div className="filter-head">
            <h2>تصفية</h2>
            <button onClick={() => setShowFilters(false)} aria-label="إغلاق">
              <X size={18} />
            </button>
          </div>

          <FilterSection title="المقاس">
            <div className="chip-grid">
              {sizes.map((size) => (
                <button
                  className={selectedSize === size ? "selected" : ""}
                  key={size}
                  onClick={() => setSelectedSize(selectedSize === size ? "" : size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="اللون">
            <div className="color-list">
              {colors.map((color) => (
                <button
                  className={selectedColor === color ? "selected" : ""}
                  key={color}
                  onClick={() => setSelectedColor(selectedColor === color ? "" : color)}
                >
                  <span data-color={color}></span>
                  {color}
                </button>
              ))}
            </div>
          </FilterSection>

          <FilterSection title="السعر">
            <label className="range-line">
              أقل من 200 ر.س
              <input type="checkbox" defaultChecked />
            </label>
            <label className="range-line">
              العروض فقط
              <input type="checkbox" defaultChecked />
            </label>
          </FilterSection>

          <button className="clear-btn" onClick={clearFilters}>
            مسح الفلاتر
          </button>
        </aside>

        <section className="catalog">
          <div className="catalog-toolbar">
            <div>
              <h2>ملابس رجالية</h2>
              <p>{filteredProducts.length} منتج</p>
            </div>
            <label className="sort-control">
              <ArrowUpDown size={17} />
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="recommended">الأعلى تقييما</option>
                <option value="low">السعر من الأقل</option>
                <option value="high">السعر من الأعلى</option>
                <option value="discount">أكبر خصم</option>
              </select>
              <ChevronDown size={16} />
            </label>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div
                  className="image-wrap"
                  onClick={() => openProduct(product)}
                  role="button"
                  tabIndex="0"
                >
                  <img src={product.image} alt={product.name} />
                  <button
                    className={`heart ${wishlist.includes(product.id) ? "saved" : ""}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    aria-label="إضافة للمفضلة"
                  >
                    <Heart size={18} />
                  </button>
                  <span>{product.tag}</span>
                </div>
                <div className="product-info">
                  <div className="brand-line">
                    <strong>{product.brand}</strong>
                    <small>
                      <Star size={13} />
                      {product.rating}
                    </small>
                  </div>
                  <p>{product.name}</p>
                  <div className="price-line">
                    <b>{product.price.toFixed(1)} ر.س</b>
                    <del>{product.oldPrice.toFixed(1)} ر.س</del>
                  </div>
                  <button className="details-btn" onClick={() => openProduct(product)}>
                    تفاصيل المنتج
                  </button>
                  <button className="cart-btn" onClick={() => addToCart(product.id)}>
                    <ShoppingBag size={17} />
                    أضف للسلة
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </>
  );
}

function HomeFooter() {
  const groups = [
    ["خدمة العملاء", "تواصل معنا", "تتبع الطلب", "الإرجاع والاستبدال", "الأسئلة الشائعة"],
    ["تسوق", "ملابس", "أحذية", "شنط", "ماركات"],
    ["عن sniline", "من نحن", "الخصوصية", "الشروط", "الوظائف"],
    ["تابعنا", "Instagram", "TikTok", "Snapchat", "X"],
  ];

  return (
    <footer className="home-footer">
      <div className="footer-seo">
        <h2>sniline متجر أزياء سعودي</h2>
        <p>
          تسوق أحدث الملابس والأحذية والاكسسوارات من sniline. عروض يومية، توصيل سريع داخل
          السعودية، وخيارات سهلة للبحث حسب القسم والماركة والسعر.
        </p>
      </div>
      <div className="footer-links">
        {groups.map((group) => (
          <div key={group[0]}>
            <strong>{group[0]}</strong>
            {group.slice(1).map((item) => (
              <a href="/" key={item}>{item}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <span>sniline</span>
        <small>الدفع الآمن | مدى | فيزا | ماستر كارد</small>
      </div>
    </footer>
  );
}

function SimpleView({ title, subtitle, products: viewProducts, openProduct }) {
  return (
    <section className="simple-view">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {viewProducts.length ? (
        <div className="product-grid simple-grid">
          {viewProducts.map((product) => (
            <article className="product-card" key={`${title}-${product.id}`}>
              <div className="image-wrap" onClick={() => openProduct(product)} role="button" tabIndex="0">
                <img src={product.image} alt={product.name} />
                <span>{product.tag}</span>
              </div>
              <div className="product-info">
                <div className="brand-line">
                  <strong>{product.brand}</strong>
                  <small>
                    <Star size={13} />
                    {product.rating}
                  </small>
                </div>
                <p>{product.name}</p>
                <div className="price-line">
                  <b>{product.price.toFixed(1)} ر.س</b>
                  <del>{product.oldPrice.toFixed(1)} ر.س</del>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <ShoppingBag size={28} />
          <strong>لا توجد منتجات هنا</strong>
          <span>ارجع للرئيسية واختر المنتجات اللي تعجبك.</span>
        </div>
      )}
    </section>
  );
}

function AccountView() {
  return (
    <section className="simple-view account-view">
      <h1>حسابي</h1>
      <p>سجل الدخول لمتابعة الطلبات والعناوين والمفضلة.</p>
      <div className="account-card">
        <User size={30} />
        <strong>مرحبا بك في sniline</strong>
        <button>تسجيل الدخول</button>
      </div>
    </section>
  );
}

function SearchOverlay({ searchTerm, setSearchTerm, onClose, onSubmit }) {
  const suggestions = searchTerm.trim()
    ? ["ملابس رياضية", "ملابس سفر", "ملابس نوم", "ملابس صيفية", "ملابس كاجوال"]
    : ["تيشيرت", "قميص", "بنطال", "جاكيت", "حذاء"];
  const brands = ["Urban Line", "Apex", "North Studio", "Runner", "Denim Co"];

  return (
    <section className="search-overlay" aria-label="البحث">
      <div className="search-overlay-head">
        <button aria-label="رجوع" onClick={onClose}>
          <ArrowLeft size={20} />
        </button>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          {searchTerm ? (
            <button type="button" aria-label="مسح البحث" onClick={() => setSearchTerm("")}>
              <X size={18} />
            </button>
          ) : null}
          <input
            autoFocus
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="البحث"
          />
          <button type="submit" aria-label="تنفيذ البحث">
            <Search size={18} />
          </button>
        </form>
      </div>
      <nav className="search-tabs" aria-label="نوع البحث">
        {["الكل", "رجال", "ملابس", "أحذية"].map((tab) => (
          <button className={tab === "الكل" ? "active" : ""} key={tab}>
            {tab}
          </button>
        ))}
      </nav>
      <div className="search-suggestions">
        {searchTerm ? (
          <>
            {suggestions.map((item) => (
              <button key={item} onClick={() => onSubmit(item)}>
                <ArrowLeft size={15} />
                <span>{item}</span>
              </button>
            ))}
            <h2>ماركات مماثلة</h2>
            <div className="suggestion-chips">
              {brands.map((brand) => (
                <button key={brand} onClick={() => onSubmit(brand)}>
                  {brand}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2>نتائج دارجة</h2>
            <div className="suggestion-chips">
              {suggestions.map((item) => (
                <button key={item} onClick={() => onSubmit(item)}>
                  {item}
                </button>
              ))}
            </div>
            <div className="search-ad">
              <strong>sniline</strong>
              <span>مختارات العناية بالستايل</span>
              <button onClick={() => onSubmit("ملابس")}>تسوق الآن</button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function SearchResultsPage({ searchTerm, products, openProduct, wishlist, toggleWishlist, addToCart }) {
  const repeatedProducts = Array.from({ length: 5 }, (_, index) =>
    products.map((product) => ({
      ...product,
      id: product.id + index * 100,
      originalId: product.id,
    })),
  ).flat();

  return (
    <section className="search-results-page">
      <div className="search-results-head">
        <h1>نتائج البحث عن {searchTerm || "ملابس"}</h1>
        <p>{repeatedProducts.length} منتج</p>
      </div>
      <div className="search-result-toolbar">
        <button>
          <SlidersHorizontal size={16} />
          تصفية
        </button>
        <button>
          <ArrowUpDown size={16} />
          تصنيف
        </button>
      </div>
      <div className="product-grid search-grid">
        {repeatedProducts.map((product) => (
          <article className="product-card" key={`search-${product.id}`}>
            <div className="image-wrap" onClick={() => openProduct(products.find((item) => item.id === product.originalId) || product)} role="button" tabIndex="0">
              <img src={product.image} alt={product.name} />
              <button
                className={`heart ${wishlist.includes(product.originalId) ? "saved" : ""}`}
                onClick={(event) => {
                  event.stopPropagation();
                  toggleWishlist(product.originalId);
                }}
                aria-label="إضافة للمفضلة"
              >
                <Heart size={18} />
              </button>
              <span>{product.tag}</span>
            </div>
            <div className="product-info">
              <div className="brand-line">
                <strong>{product.brand}</strong>
                <small>
                  <Star size={13} />
                  {product.rating}
                </small>
              </div>
              <p>{product.name}</p>
              <div className="price-line">
                <b>{product.price.toFixed(1)} ر.س</b>
                <del>{product.oldPrice.toFixed(1)} ر.س</del>
              </div>
              <button className="cart-btn" onClick={() => addToCart(product.originalId)}>
                <ShoppingBag size={17} />
                أضف للسلة
              </button>
            </div>
          </article>
        ))}
      </div>
      <HomeFooter />
    </section>
  );
}

function ProductDetail({ product, wishlist, toggleWishlist, addToCart, onBack }) {
  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

  return (
    <section className="product-page">
      <div className="product-breadcrumb">
        <button onClick={onBack}>
          <ArrowLeft size={18} />
          رجوع للمنتجات
        </button>
        <span>الرئيسية / رجال / {product.category}</span>
      </div>

      <div className="product-detail-shell">
        <div className="detail-gallery">
          <div className="detail-main-image">
            <img src={product.image} alt={product.name} />
            <span>{product.tag}</span>
          </div>
          <div className="detail-thumbs">
            <button>
              <img src={product.image} alt="" />
            </button>
            <button>
              <img src={product.image} alt="" />
            </button>
            <button>
              <img src={product.image} alt="" />
            </button>
          </div>
        </div>

        <div className="detail-info">
          <div className="detail-brand-line">
            <strong>{product.brand}</strong>
            <span>
              <Star size={15} />
              {product.rating}
            </span>
          </div>
          <h1>{product.name}</h1>
          <p className="detail-category">{product.category}</p>

          <div className="detail-price">
            <b>{product.price.toFixed(1)} ر.س</b>
            <del>{product.oldPrice.toFixed(1)} ر.س</del>
            <span>-{discount}%</span>
          </div>

          <section className="detail-block">
            <div className="detail-block-title">
              <h2>اختار المقاس</h2>
              <button>دليل المقاسات</button>
            </div>
            <div className="detail-size-grid">
              {product.size.map((size) => (
                <button key={size}>{size}</button>
              ))}
            </div>
          </section>

          <section className="detail-block">
            <h2>اللون</h2>
            <div className="detail-color">
              <span data-color={product.color}></span>
              {product.color}
            </div>
          </section>

          <section className="detail-block">
            <h2>الوصف</h2>
            <p>
              قطعة يومية مختارة بعناية من sniline، مناسبة للدوام والمشاوير والكاجوال.
              القماش مريح، والقصة عملية، وتقدر تنسقها بسهولة مع باقي القطع.
            </p>
          </section>

          <div className="delivery-box">
            <Truck size={19} />
            <div>
              <strong>توصيل سريع داخل السعودية</strong>
              <p>استلام خلال 1-3 أيام، واستبدال سهل خلال 14 يوم.</p>
            </div>
          </div>

          <div className="detail-actions">
            <button className="detail-cart" onClick={() => addToCart(product.id)}>
              <ShoppingBag size={19} />
              أضف للسلة
            </button>
            <button
              className={`detail-heart ${wishlist.includes(product.id) ? "saved" : ""}`}
              onClick={() => toggleWishlist(product.id)}
              aria-label="إضافة للمفضلة"
            >
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TopStrip() {
  return (
    <div className="top-strip">
      <span>
        <Truck size={16} />
        توصيل مجاني للطلبات فوق 150 ر.س
      </span>
      <span>دفع آمن</span>
      <span>استبدال سهل خلال 14 يوم</span>
    </div>
  );
}

function Header({ query, setQuery, cartCount, openCatalog }) {
  const desktopLinks = ["ملابس", "أحذية", "رياضة", "اوتلت", "ماركات"];

  return (
    <header className="site-header">
      <button className="icon-button" aria-label="القائمة" onClick={() => openCatalog("الكل")}>
        <Menu size={22} />
      </button>
      <a className="logo" href="/">
        sniline
      </a>
      <div className="search-box">
        <Search size={19} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="ابحث عن تيشيرت، قميص، جينز..."
        />
      </div>
      <nav className="header-links">
        {desktopLinks.map((item, index) => (
          <button className={index === 0 ? "active" : ""} key={item} onClick={() => openCatalog("الكل")}>
            {item}
          </button>
        ))}
      </nav>
      <button className="icon-button" aria-label="الحساب">
        <User size={21} />
      </button>
      <button className="bag-button" aria-label="السلة">
        <ShoppingBag size={21} />
        <span>{cartCount}</span>
      </button>
    </header>
  );
}

function MobileHeader({ query, setQuery, cartCount, onMenuOpen, onSearchFocus, searchInputRef }) {
  return (
    <header className="mobile-header">
      <div className="mobile-app-strip">
        <button aria-label="إغلاق">×</button>
        <strong>تسوق أسرع مع تطبيق sniline</strong>
        <a href="/">افتح</a>
      </div>
      <div className="mobile-actions">
        <button aria-label="القائمة" onClick={onMenuOpen}>
          <Menu size={20} />
        </button>
        <div className="mobile-search">
          <button type="button" onClick={onSearchFocus}>
          {query || "وش تدور عليه؟"}
          </button>
          <Search size={18} />
        </div>
        <a className="mobile-logo-inline" href="/">
          sniline
        </a>
      </div>
      <nav className="mobile-main-nav" aria-label="روابط رئيسية">
        {["ملابس", "أحذية", "رياضة", "اوتلت", "ماركات", "تخفيضات"].map((item) => (
          <button className={item === "رياضة" ? "active" : ""} key={item}>
            {item}
          </button>
        ))}
      </nav>
    </header>
  );
}

function MobileMenu({ onClose, onCategorySelect }) {
  const menuItems = [
    { label: "ملابس", category: "الكل" },
    { label: "أحذية", category: "الكل" },
    { label: "شنط", category: "الكل" },
    { label: "اكسسوارات", category: "الكل" },
    { label: "المجموعة الرياضية", category: "ملابس رياضية" },
    { label: "اوتلت", category: "الكل" },
    { label: "بريميوم", category: "الكل" },
    { label: "تخفيضات", category: "الكل" },
    { label: "ماركات", category: "الكل" },
  ];

  return (
    <section className="mobile-menu" aria-label="الأقسام">
      <button className="menu-backdrop" aria-label="إغلاق القائمة" onClick={onClose}></button>
      <div className="mobile-menu-panel">
        <div className="mobile-menu-head">
          <button aria-label="إغلاق القائمة" onClick={onClose}>
            <X size={22} />
          </button>
          <strong>sniline</strong>
        </div>
        <div className="menu-department-row">
          <button>
            <ChevronDown size={14} />
            الرجال
          </button>
          <h2>الأقسام</h2>
        </div>
        <div className="menu-list">
          {menuItems.map((item) => (
            <button key={item.label} onClick={() => onCategorySelect(item.category)}>
              <span>{item.label}</span>
              <ArrowLeft size={17} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomNav({ cartCount, currentView, onNavigate }) {
  return (
    <nav className="bottom-nav" aria-label="تنقل الجوال">
      <button className={currentView === "home" ? "active" : ""} onClick={() => onNavigate("home")}>
        <Home size={21} />
        <span>الرئيسية</span>
      </button>
      <button className={currentView === "categories" ? "active" : ""} onClick={() => onNavigate("categories")}>
        <Grid2X2 size={21} />
        <span>الأقسام</span>
      </button>
      <button className={currentView === "wishlist" ? "active" : ""} onClick={() => onNavigate("wishlist")}>
        <Heart size={21} />
        <span>المفضلة</span>
      </button>
      <button className={`bottom-bag ${currentView === "cart" ? "active" : ""}`} onClick={() => onNavigate("cart")}>
        <ShoppingBag size={21} />
        <span>السلة</span>
        <b>{cartCount}</b>
      </button>
      <button className={currentView === "account" ? "active" : ""} onClick={() => onNavigate("account")}>
        <User size={21} />
        <span>حسابي</span>
      </button>
    </nav>
  );
}

function FilterSection({ title, children }) {
  return (
    <section className="filter-section">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
