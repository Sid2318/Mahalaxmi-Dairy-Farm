function MobileBar({ company }) {
  return (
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
  );
}
