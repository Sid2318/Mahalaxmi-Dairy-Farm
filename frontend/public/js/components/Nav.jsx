function Nav({ company }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a className="nav-brand" href="#top">
          <img className="nav-logo" src={LOGO} alt="Mahalaxmi Dairy Farm" />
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
  );
}
