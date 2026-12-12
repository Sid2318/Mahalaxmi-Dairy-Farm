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

const PRODUCT_IMAGES = [
  [/panner|paneer/i, "1793093399980-78c115de8377"],
  [/mawa/i, "1793093399980-78c115de8377"],
  [/pease|peas/i, "1592394533824-9440e5d68530"],
  [/corn/i, "1634467524884-897d0af5e104"],
  [/curd/i, "1518552782168-0396d0079475"],
  [/mozrella|mozzarella/i, "1589881133595-a3c085cb731d"],
  [/cheese/i, "1631379578550-7038263db699"],
  [/butter/i, "1589985270826-4b7bb135bc9d"],
  [/cream/i, "1518552782168-0396d0079475"],
  [/ghee/i, "1573812461383-e5f8b759d12e"],
  // Veeba sauces / dips — rotate a few so cards don't all look identical
  [/tomato|makhni|schezwan|chili|mexican/i, "1472476443507-c7a5948772fc"],
  [/dip|mayo|dressing|sauce|gravy|spread|mustard|chipotle|jalap|island|gouda|honey/i, "1551437424-8d2ccf214a19"],
];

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

function pickImage(name) {
  const hit = PRODUCT_IMAGES.find(([re]) => re.test(name));
  return hit ? U(hit[1], 600, 400) : U("1563599175592-c58dc214deff", 600, 400);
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
            src={pickImage(it.item)}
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
            <span className="nav-logo">🐄</span>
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
          <input
            className="search"
            type="text"
            placeholder="🔍  Search item or brand…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {filtered.length === 0 && (
          <p className="state">No items match "{query}".</p>
        )}

        {filtered.map((cat) => (
          <section key={cat.name} className="category">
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
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
