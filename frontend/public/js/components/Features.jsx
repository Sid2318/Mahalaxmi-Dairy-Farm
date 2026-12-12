function Features() {
  const items = [
    ["🥛", "Farm Fresh", "Fresh dairy stocked daily"],
    ["🏷️", "Best Wholesale Rates", "Special pricing for vendors"],
    ["⭐", "Trusted Brands", "Amul, Veeba, Sonai & more"],
    ["🚚", "Reliable Supply", "Consistent bulk availability"],
  ];
  return (
    <section className="features">
      {items.map(([ic, t, d]) => (
        <div className="feature" key={t}>
          <span className="feature-ic">{ic}</span>
          <div>
            <h4>{t}</h4>
            <p>{d}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
