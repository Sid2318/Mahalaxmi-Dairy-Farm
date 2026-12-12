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
            src={pickImage(it)}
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
