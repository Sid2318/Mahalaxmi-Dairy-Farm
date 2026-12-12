function Footer({ company, updatedAt }) {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {company.name} · FSSAI {company.fssai} · GST{" "}
        {company.gstn}
      </p>
      <p className="muted">
        Price list last updated {new Date(updatedAt).toLocaleDateString()}
      </p>
    </footer>
  );
}
