function CategorySection({ cat }) {
  const banner = BANNERS[cat.name] || IMG.dairyBanner;
  return (
    <section id={`cat-${cat.name}`} className="category">
      <div className="category-banner" style={{ backgroundImage: `url(${banner})` }}>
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
  );
}
