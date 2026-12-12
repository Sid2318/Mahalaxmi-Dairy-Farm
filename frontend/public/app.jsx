const { useEffect, useMemo, useState } = React;

const rupee = (v) => (v == null ? null : `₹${v}/-`);

// --- Images (verified Unsplash photos) ---
const U = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=70`;

const IMG = {
  hero: U("1550583724-b2692b85b150", 1600, 900),
  dairyBanner: U("1683314573422-649a3c6ad784", 1200, 420),
  veebaBanner: U("1563599175592-c58dc214deff", 1200, 420),
};

// A unique image for every product, keyed by its serial number (it.sr).
// Branded/packaged goods use real pack-shots from Open Food Facts (OFF);
// our own raw materials use raw-ingredient photos from Unsplash (RAW).
const OFF = "https://images.openfoodfacts.org/images/products";
const RAW = (id) =>
  `https://images.unsplash.com/photo-${id}?w=600&h=400&fit=crop&auto=format&q=70`;

const PRODUCT_IMAGES = {
  1: `${OFF}/890/126/218/0016/front_en.5.400.jpg`,   // Malai Paneer (packaged)
  2: `${OFF}/890/126/217/6552/front_en.11.400.jpg`,  // Malai Mawa (packaged)
  3: RAW("1632640110804-58827a6b37fd"),              // Green Peas (raw)
  4: RAW("1634467524884-897d0af5e104"),              // Sweet Corn (raw)
  5: `${OFF}/890/126/220/0677/front_en.10.400.jpg`,  // Curd Pouch (packaged dahi)
  6: `${OFF}/890/126/220/0011/front_en.3.400.jpg`,   // Curd Varna (packaged dahi)
  7: `${OFF}/890/154/810/0011/front_en.3.400.jpg`,   // Nutralite spread
  8: `${OFF}/890/126/201/0320/front_en.3.400.jpg`,   // Amul Butter
  9: `${OFF}/890/126/201/0016/front_en.53.400.jpg`,  // Amul Butter (plate)
  10: `${OFF}/890/126/202/0305/front_en.3.400.jpg`,  // Amul Process Cheese
  11: `${OFF}/890/126/202/0091/front_en.4.400.jpg`,  // Cheese Cube (process cheese)
  12: `${OFF}/890/126/202/0541/front_en.7.400.jpg`,  // Amul Mozzarella
  13: RAW("1770833255726-5db635f26abd"),             // Mozzarella (raw)
  14: `${OFF}/890/126/215/1863/front_en.6.400.jpg`,  // Amul Fresh Cream
  15: RAW("1562114808-b4b33cf60f4f"),                // Fresh Cream (raw)
  16: RAW("1573812461383-e5f8b759d12e"),             // Ghee (raw jar)
  17: `${OFF}/890/606/940/0619/front_en.3.400.jpg`,  // Veeba White Pasta Dressing
  18: `${OFF}/890/606/940/1869/front_en.3.400.jpg`,  // Veeba Pizza Pasta Herby Tomato
  19: `${OFF}/890/606/940/7595/front_en.4.400.jpg`,  // Veeba Tandoori Mayo
  20: `${OFF}/890/606/940/0060/front_en.21.400.jpg`, // Veeba Chipotle
  21: `${OFF}/890/606/940/3054/front_en.23.400.jpg`, // Veeba Pasta/Makhni Sauce
  22: `${OFF}/890/606/940/0039/front_en.3.400.jpg`,  // Veeba Honey Mustard
  23: `${OFF}/890/606/940/0473/front_en.3.400.jpg`,  // Veeba Cheese & Jalapeño
  24: `${OFF}/890/606/940/3436/front_en.3.400.jpg`,  // Veeba Cheesy Melt (Gouda)
  25: `${OFF}/890/606/940/0022/front_en.3.400.jpg`,  // Veeba Thousand Island
  26: `${OFF}/890/606/940/2644/front_en.4.400.jpg`,  // Veeba Eggless Mayonnaise
  27: `${OFF}/890/606/940/5348/front_en.3.400.jpg`,  // Veeba Schezwan Chutney
  28: `${OFF}/890/606/940/4778/front_en.3.400.jpg`,  // Veeba Garlic Chilli Chutney
};

const EMOJI = [
  [/panner|paneer|mawa/i, "🧀"],
  [/pease|peas/i, "🫛"],
  [/corn/i, "🌽"],
  [/curd/i, "🥛"],
  [/cheese|mozrella|mozzarella/i, "🧀"],
  [/butter/i, "🧈"],
  [/cream/i, "🥛"],
  [/ghee/i, "🫙"],
];

function pickImage(it) {
  return PRODUCT_IMAGES[it.sr] || RAW("1550583724-b2692b85b150");
}
function pickEmoji(name) {
  const hit = EMOJI.find(([re]) => re.test(name));
  return hit ? hit[1] : "🍽️";
}

function ProductCard({ it }) {
  const [broken, setBroken] = useState(false);
  const mrp = rupee(it.mrp);
  const final = rupee(it.finalRate);
  const hasPrice = final || mrp;
  return (
    <div className="card">
      <div className="card-media">
        {!broken && (
          <img
            src={pickImage(it)}
            alt={it.item}
            loading="lazy"
            onError={() => setBroken(true)}
          />
        )}
        {broken && <span className="card-emoji">{pickEmoji(it.item)}</span>}
        <span className="card-brand">{it.brand}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{it.item}</h3>
        <p className="card-unit">per {it.unit}</p>
        <div className="card-price">
          {hasPrice ? (
            <>
              {mrp && final && mrp !== final && <span className="mrp">{mrp}</span>}
              <span className="final">{final || mrp}</span>
            </>
          ) : (
            <span className="on-request">On request</span>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/quotation")
      .then((r) => {
        if (!r.ok) throw new Error(`API error ${r.status}`);
        return r.json();
      })
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data.categories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (it) =>
            !q ||
            it.item.toLowerCase().includes(q) ||
            it.brand.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [data, query]);

  if (error)
    return (
      <div className="state error">
        Couldn't load the price list: {error}
        <br />
        Make sure the server is running on port 5000.
      </div>
    );
  if (!data) return <div className="state">Loading price list…</div>;

  const { company } = data;
  const banners = { DAIRY: IMG.dairyBanner, VEEBA: IMG.veebaBanner };
  const totalItems = data.categories.reduce((n, c) => n + c.items.length, 0);

  return (
    <div>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <a className="nav-brand" href="#top">
            <img className="nav-logo" src="/logo.png" alt="Mahalaxmi Dairy Farm" />
            <span>
              Mahalaxmi <em>Dairy Farm</em>
            </span>
          </a>
          <div className="nav-links">
            <a href="#products">Products</a>
            <a href="#contact">Contact</a>
            <a className="nav-cta" href={`tel:${company.phones[0]}`}>
              Call Now
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="top" className="hero" style={{ backgroundImage: `url(${IMG.hero})` }}>
        <div className="hero-overlay">
          <div className="hero-content">
            <img className="hero-logo" src="/logo.png" alt="Mahalaxmi Dairy Farm" />
            <span className="hero-eyebrow">Wholesale Dairy &amp; Food Supplies · Pune</span>
            <h1>{company.name}</h1>
            <p className="hero-tagline">
              Fresh dairy, cheese &amp; gourmet sauces at the best wholesale rates —
              trusted by vendors across the city.
            </p>
            <div className="hero-badges">
              <span>✅ FSSAI {company.fssai}</span>
              <span>🧾 GST {company.gstn}</span>
              <span>📦 {totalItems}+ Products</span>
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#products">
                Browse Price List
              </a>
              <a className="btn btn-ghost" href="#contact">
                Get a Quote
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* FEATURES */}
      <section className="features">
        {[
          ["🥛", "Farm Fresh", "Fresh dairy stocked daily"],
          ["🏷️", "Best Wholesale Rates", "Special pricing for vendors"],
          ["⭐", "Trusted Brands", "Amul, Veeba, Sonai & more"],
          ["🚚", "Reliable Supply", "Consistent bulk availability"],
        ].map(([ic, t, d]) => (
          <div className="feature" key={t}>
            <span className="feature-ic">{ic}</span>
            <div>
              <h4>{t}</h4>
              <p>{d}</p>
            </div>
          </div>
        ))}
      </section>

      {/* PRODUCTS */}
      <main id="products" className="page">
        <div className="section-head">
          <h2>Our Product Price List</h2>
          <p className="muted">
            Rates in ₹. Prices are indicative — contact us for a confirmed quotation.
          </p>
        </div>

        <div className="toolbar">
          <div className="search-wrap">
            <input
              className="search"
              type="text"
              placeholder="🔍  Search item or brand…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button className="search-clear" onClick={() => setQuery("")} aria-label="Clear">
                ✕
              </button>
            )}
          </div>
          <div className="cat-chips">
            {data.categories.map((cat) => (
              <a key={cat.name} className="chip" href={`#cat-${cat.name}`}>
                {cat.name} <span>{cat.items.length}</span>
              </a>
            ))}
          </div>
        </div>

        {filtered.length === 0 && (
          <p className="state">No items match "{query}".</p>
        )}

        {filtered.map((cat) => (
          <section key={cat.name} id={`cat-${cat.name}`} className="category">
            <div
              className="category-banner"
              style={{ backgroundImage: `url(${banners[cat.name] || IMG.dairyBanner})` }}
            >
              <div className="category-banner-overlay">
                <h2>{cat.name}</h2>
                <span className="category-count">{cat.items.length} items</span>
              </div>
            </div>
            <div className="grid">
              {cat.items.map((it, i) => (
                <ProductCard key={cat.name + "-" + it.sr + "-" + i} it={it} />
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="contact-inner">
          <h2>Get in Touch</h2>
          <p className="muted">Call or message us for bulk orders and confirmed quotations.</p>
          <div className="contact-grid">
            <div className="contact-card">
              <span className="contact-ic">📍</span>
              <h4>Visit Us</h4>
              <p>{company.address}</p>
            </div>
            <div className="contact-card">
              <span className="contact-ic">📞</span>
              <h4>Call Us</h4>
              <p>
                {company.phones.map((p) => (
                  <a key={p} href={`tel:${p}`}>
                    {p}
                  </a>
                ))}
              </p>
            </div>
            <div className="contact-card">
              <span className="contact-ic">✉️</span>
              <h4>Email</h4>
              <p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {company.name} · FSSAI {company.fssai} · GST{" "}
          {company.gstn}
        </p>
        <p className="muted">
          Price list last updated {new Date(data.updatedAt).toLocaleDateString()}
        </p>
      </footer>

      {/* MOBILE STICKY ACTION BAR */}
      <div className="mobile-bar">
        <a className="mobile-bar-btn call" href={`tel:${company.phones[0]}`}>
          📞 Call
        </a>
        <a
          className="mobile-bar-btn wa"
          href={`https://wa.me/91${company.phones[0]}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          💬 WhatsApp
        </a>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
