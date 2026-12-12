const { useEffect, useMemo, useState } = React;

const rupee = (v) => (v == null ? "On request" : `₹${v}/-`);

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

  return (
    <div className="page">
      <header className="hero">
        <h1>{company.name}</h1>
        <p className="tagline">Product Price List — For Our Valued Vendors</p>
        <div className="company-meta">
          <span>FSSAI No. {company.fssai}</span>
          <span>GSTN {company.gstn}</span>
          <span>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </span>
          <span>{company.phones.join(" / ")}</span>
        </div>
        <p className="address">{company.address}</p>
      </header>

      <div className="toolbar">
        <input
          className="search"
          type="text"
          placeholder="Search item or brand…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {filtered.length === 0 && <p className="state">No items match "{query}".</p>}

      {filtered.map((cat) => (
        <section key={cat.name} className="category">
          <h2 className="category-title"># {cat.name} #</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Sr.</th>
                  <th>Item</th>
                  <th>Unit</th>
                  <th>M.R.P. / Market</th>
                  <th>Final Rate</th>
                  <th>Brand</th>
                </tr>
              </thead>
              <tbody>
                {cat.items.map((it, i) => (
                  <tr key={cat.name + "-" + it.sr + "-" + i}>
                    <td data-label="Sr.">{it.sr}</td>
                    <td data-label="Item" className="item-name">{it.item}</td>
                    <td data-label="Unit">{it.unit}</td>
                    <td data-label="M.R.P. / Market" className="mrp">{rupee(it.mrp)}</td>
                    <td data-label="Final Rate" className="final">{rupee(it.finalRate)}</td>
                    <td data-label="Brand">
                      <span className="brand">{it.brand}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <footer className="footer">
        <p>
          Prices are indicative and subject to change. Please contact us for a
          confirmed quotation.
        </p>
        <p className="muted">
          Last updated: {new Date(data.updatedAt).toLocaleDateString()}
        </p>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
