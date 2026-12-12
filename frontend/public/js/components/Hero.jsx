function Hero({ company, totalItems }) {
  return (
    <header id="top" className="hero" style={{ backgroundImage: `url(${IMG.hero})` }}>
      <div className="hero-overlay">
        <div className="hero-content">
          <img className="hero-logo" src={LOGO} alt="Mahalaxmi Dairy Farm" />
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
  );
}
