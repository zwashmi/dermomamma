/* Dermomamma Saudi storefront — shared presentational components */

// ---- Icon (Lucide, ref-managed so React never owns the <svg>) ----
function Icon({ name, size = 20, strokeWidth = 1.75, className = "", flip = false, style = {} }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = "";
    const i = document.createElement("i");
    i.setAttribute("data-lucide", name);
    ref.current.appendChild(i);
    window.lucide.createIcons();
    const svg = ref.current.querySelector("svg");
    if (svg) {
      svg.setAttribute("width", size);
      svg.setAttribute("height", size);
      svg.setAttribute("stroke-width", strokeWidth);
      if (flip) svg.style.transform = "scaleX(-1)";
    }
  }, [name, size, strokeWidth, flip]);
  return <span ref={ref} className={"dm-ic " + className} style={{ display: "inline-flex", ...style }} />;
}

// ---- Money: Western numerals everywhere (brand rule) + Riyal glyph ----
function toArabicDigits(n) {
  return String(n); // brand rule: always Western/Latin numerals, all languages
}
function Money({ value, size, was = false }) {
  return (
    <span className={was ? "dm-price-was" : "dm-price"} style={size ? { fontSize: size } : {}}>
      {toArabicDigits(value)} <span className="dm-riyal">﷼</span>
    </span>
  );
}

// ---- Stars ----
function Stars({ value, size = 15 }) {
  const full = Math.round(value);
  return (
    <span className="dm-stars" aria-label={`${value} من ٥`}>
      {[1,2,3,4,5].map(i => (
        <Icon key={i} name="star" size={size} className={i <= full ? "on" : "off"} />
      ))}
    </span>
  );
}

// ---- Button ----
function Button({ children, variant = "primary", icon, full = false, onClick, size = "md", type }) {
  return (
    <button className={`dm-btn ${variant} ${size} ${full ? "full" : ""}`} onClick={onClick} type={type}>
      {icon && <Icon name={icon} size={size === "lg" ? 22 : 19} />}
      <span>{children}</span>
    </button>
  );
}

// ---- Badge / chip ----
function Badge({ children, tone = "rose", icon }) {
  return (
    <span className={`dm-badge ${tone}`}>
      {icon && <Icon name={icon} size={15} />}
      {children}
    </span>
  );
}

// ---- Section heading ----
function SectionHeading({ kicker, title, action, onAction }) {
  return (
    <div className="dm-sec-head">
      <div>
        {kicker && <span className="dm-kicker">{kicker}</span>}
        <h2 className="dm-h2">{title}</h2>
      </div>
      {action && (
        <button className="dm-link" onClick={onAction}>
          {action} <Icon name="chevron-left" size={17} />
        </button>
      )}
    </div>
  );
}

// ---- Product image placeholder (warm gradient + watermark mark) ----
function ProdImage({ cat, height = 200, round = true, children }) {
  const g = window.DM_GRAD[cat] || ["#F7DDE2", "#EADFCF"];
  return (
    <div className="dm-prod-img" style={{
      height, borderRadius: round ? "var(--r-md)" : 0,
      background: `linear-gradient(150deg, ${g[0]}, ${g[1]})`
    }}>
      <img className="dm-wm" src="../../assets/mark-dermomamma.png" alt="" />
      {children}
    </div>
  );
}

// ---- Product card ----
function ProductCard({ p, onOpen, onAdd, fav, onFav }) {
  return (
    <article className="dm-card" onClick={() => onOpen(p)}>
      <ProdImage cat={p.cat} height={172}>
        <button className="dm-fav" onClick={(e) => { e.stopPropagation(); onFav && onFav(p); }}>
          <Icon name="heart" size={18} className={fav ? "filled" : ""} />
        </button>
        {p.badge && <span className="dm-corner">{p.badge}</span>}
      </ProdImage>
      <div className="dm-card-body">
        <div className="dm-card-tags">
          {p.tags.slice(0,1).map(t => <span key={t} className="dm-tagline"><Icon name="shield-check" size={13}/> {t}</span>)}
        </div>
        <h3 className="dm-card-name">{p.name}</h3>
        <p className="dm-card-sub">{p.sub} · {p.size}</p>
        <div className="dm-card-foot">
          <div className="dm-price-wrap">
            <Money value={p.price} />
            {p.was && <Money value={p.was} was />}
          </div>
          <button className="dm-add" onClick={(e) => { e.stopPropagation(); onAdd(p); }} aria-label="أضيفي إلى السلة">
            <Icon name="plus" size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}

// ---- Bundle card ----
function BundleCard({ b, onOpen }) {
  return (
    <article className="dm-bundle" onClick={() => onOpen && onOpen(b)} style={{ borderColor: b.accent + "55" }}>
      <div className="dm-bundle-top" style={{ background: `linear-gradient(150deg, ${b.accent}22, ${b.accent}08)` }}>
        <span className="dm-bundle-pill" style={{ background: b.accent }}>{toArabicDigits(b.items)} منتجات</span>
        <img className="dm-bundle-mark" src="../../assets/mark-dermomamma.png" alt="" />
      </div>
      <div className="dm-bundle-body">
        <h3 className="dm-card-name">{b.name}</h3>
        <p className="dm-card-sub">{b.sub}</p>
        <div className="dm-card-foot">
          <div className="dm-price-wrap"><Money value={b.price} />{b.was && <Money value={b.was} was />}</div>
          <span className="dm-bundle-save">وفّري {toArabicDigits(b.was - b.price)} ﷼</span>
        </div>
      </div>
    </article>
  );
}

Object.assign(window, { Icon, Money, toArabicDigits, Stars, Button, Badge, SectionHeading, ProdImage, ProductCard, BundleCard });
