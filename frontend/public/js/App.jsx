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
  const totalItems = data.categories.reduce((n, c) => n + c.items.length, 0);

  return (
    <div>
      <Nav company={company} />
      <Hero company={company} totalItems={totalItems} />
      <Features />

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

        {filtered.length === 0 && <p className="state">No items match "{query}".</p>}

        {filtered.map((cat) => (
          <CategorySection key={cat.name} cat={cat} />
        ))}
      </main>

      <Contact company={company} />
      <Footer company={company} updatedAt={data.updatedAt} />
      <MobileBar company={company} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
