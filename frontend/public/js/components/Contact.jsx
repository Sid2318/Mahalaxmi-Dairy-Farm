function Contact({ company }) {
  return (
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
  );
}
