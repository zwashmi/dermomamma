/* Storefront kit — product detail, cart, checkout, confirm */

// ============ PRODUCT DETAIL ============
function ProductScreen({ p, onBack, onAdd, fav, onFav, qty, setQty }) {
  const [openAcc, setOpenAcc] = React.useState("benefits");
  const [thumb, setThumb] = React.useState(0);
  const g = window.DM_GRAD[p.cat] || ["#F7DDE2", "#EADFCF"];
  const reviews = window.DM_REVIEWS;
  const acc = [
    { id: "usage", q: "طريقة الاستخدام", a: p.usage },
    { id: "ingredients", q: "المكوّنات", a: p.ingredients },
    { id: "shipping", q: "الشحن والإرجاع", a: "توصيل سريع لكل مدن المملكة، والدفع عند الاستلام متاح. الإرجاع سهل خلال ١٤ يومًا." },
  ];
  return (
    <div className="dm-scroll" style={{ paddingBottom: 110 }}>
      <div className="dm-pd-gallery" style={{ background: `linear-gradient(150deg, ${g[0]}, ${g[1]})` }}>
        <button className="dm-pd-back" onClick={onBack}><Icon name="arrow-right" size={22} /></button>
        <img className="dm-wm" src="../../assets/mark-dermomamma.png" alt={p.name} />
        {p.badge && <span className="dm-corner" style={{ right: "auto", left: 14 }}>{p.badge}</span>}
      </div>
      <div className="dm-pd-thumbs">
        {[0,1,2].map(i => (
          <div key={i} className={`dm-pd-thumb ${thumb===i?"on":""}`} onClick={() => setThumb(i)}
            style={{ background: `linear-gradient(150deg, ${g[i%2]}, ${g[(i+1)%2]})` }} />
        ))}
      </div>

      <div className="dm-pd-body">
        <span className="dm-kicker">{(window.DM_CATEGORIES.find(c=>c.id===p.cat)||{}).label}</span>
        <h1 className="dm-pd-title">{p.name}</h1>
        <p className="dm-pd-sub">{p.sub} · {p.size}</p>
        <div className="dm-pd-rating">
          <Stars value={p.rating} /> <strong style={{color:"var(--ink)"}}>{p.rating}</strong>
          <span style={{color:"var(--ink-3)"}}>({p.reviews} تقييم)</span>
        </div>
        <div className="dm-pd-badges">
          {p.tags.map(t => <Badge key={t} tone={t.includes("حمل")||t.includes("رضاع")?"rose":"sage"} icon="shield-check">{t}</Badge>)}
        </div>

        <div className="dm-acc">
          <div className="dm-acc-item">
            <button className="dm-acc-q" onClick={() => setOpenAcc(openAcc==="benefits"?"":"benefits")}>
              <h4>الفوائد</h4>
              <span className="ring"><Icon name={openAcc==="benefits"?"minus":"plus"} size={17} /></span>
            </button>
            {openAcc==="benefits" && (
              <div style={{ paddingBottom: 10 }}>
                {p.benefits.map((b,i) => (
                  <div className="dm-pd-benefit" key={i}><Icon name="check" size={19} /><span>{b}</span></div>
                ))}
              </div>
            )}
          </div>
          {acc.map(item => (
            <div className="dm-acc-item" key={item.id}>
              <button className="dm-acc-q" onClick={() => setOpenAcc(openAcc===item.id?"":item.id)}>
                <h4>{item.q}</h4>
                <span className="ring"><Icon name={openAcc===item.id?"minus":"plus"} size={17} /></span>
              </button>
              {openAcc===item.id && <p className="dm-acc-a">{item.a}</p>}
            </div>
          ))}
        </div>

        {/* reviews */}
        <div style={{ padding: "20px 0 8px" }}>
          <SectionHeading kicker="آراء الأمهات" title="تقييمات" />
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {reviews.map((r,i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--r-md)", padding: 15 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                  <strong style={{ fontFamily: "var(--serif-display)", fontSize: 15, color: "var(--ink)" }}>{r.name} · {r.city}</strong>
                  <Stars value={r.stars} size={13} />
                </div>
                <p style={{ fontSize: 13.5, color: "var(--ink-2)", margin: 0, lineHeight: 1.6 }}>{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ margin: "8px 0 16px" }}>
          <WhatsAppBlockInline />
        </div>
      </div>

      {/* sticky add to cart */}
      <div className="dm-sticky-atc">
        <div className="dm-qty">
          <button onClick={() => setQty(Math.max(1, qty-1))}><Icon name="minus" size={18} /></button>
          <span>{qty}</span>
          <button onClick={() => setQty(qty+1)}><Icon name="plus" size={18} /></button>
        </div>
        <Button variant="primary" full icon="shopping-bag" onClick={() => onAdd(p, qty)}>
          أضيفي · {p.price * qty} ﷼
        </Button>
      </div>
    </div>
  );
}

function WhatsAppBlockInline() {
  return (
    <div className="dm-wa-block" style={{ margin: 0 }}>
      <div className="dm-wa-icon"><Icon name="message-circle" size={24} /></div>
      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: 17 }}>غير متأكدة من المناسب لكِ؟</h3>
        <p>اسألينا على واتساب قبل الشراء.</p>
      </div>
    </div>
  );
}

// ============ CART ============
function CartScreen({ items, onBack, onQty, onRemove, onCheckout, onShop }) {
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const shipping = subtotal > 300 || subtotal === 0 ? 0 : 25;
  const total = subtotal + shipping;
  if (items.length === 0) {
    return (
      <div>
        <div className="dm-subhead"><button className="dm-iconbtn" onClick={onBack}><Icon name="arrow-right" size={22}/></button><h2>سلّتكِ</h2></div>
        <div className="dm-empty">
          <div className="ring"><Icon name="shopping-bag" size={34} /></div>
          <h3>سلّتكِ فارغة</h3>
          <p>اكتشفي عنايتنا اللطيفة المصمّمة للأمهات.</p>
          <Button variant="primary" icon="arrow-left" onClick={onShop}>ابدئي التسوّق</Button>
        </div>
      </div>
    );
  }
  return (
    <div className="dm-scroll" style={{ paddingBottom: 40 }}>
      <div className="dm-subhead"><button className="dm-iconbtn" onClick={onBack}><Icon name="arrow-right" size={22}/></button><h2>سلّتكِ ({items.length})</h2></div>
      {items.map(it => {
        const g = window.DM_GRAD[it.cat] || ["#F7DDE2","#EADFCF"];
        return (
          <div className="dm-cart-item" key={it.id}>
            <div className="dm-cart-thumb" style={{ background: `linear-gradient(150deg,${g[0]},${g[1]})` }}>
              <img src="../../assets/mark-dermomamma.png" alt="" />
            </div>
            <div className="dm-cart-info">
              <h4>{it.name}</h4>
              <p>{it.size}</p>
              <div className="dm-qty" style={{ width: "fit-content" }}>
                <button onClick={() => onQty(it.id, Math.max(1, it.qty-1))}><Icon name="minus" size={16} /></button>
                <span>{it.qty}</span>
                <button onClick={() => onQty(it.id, it.qty+1)}><Icon name="plus" size={16} /></button>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-start", gap: 10 }}>
              <Money value={it.price * it.qty} />
              <button className="dm-cart-trash" onClick={() => onRemove(it.id)}><Icon name="trash-2" size={18} /></button>
            </div>
          </div>
        );
      })}

      <div className="dm-summary">
        <div className="dm-summary-row"><span>المجموع الفرعي</span><span>{subtotal} ﷼</span></div>
        <div className="dm-summary-row"><span>التوصيل</span><span>{shipping === 0 ? "مجاني" : shipping + " ﷼"}</span></div>
        {shipping === 0 && subtotal > 0 && <div className="dm-summary-row" style={{color:"var(--sage-ink)",fontWeight:700,fontSize:13}}><span><Icon name="check" size={14}/> توصيل مجاني فوق 300 ﷼</span><span/></div>}
        <div className="dm-summary-row total"><span>الإجمالي</span><span>{total} ﷼</span></div>
        <div style={{ marginTop: 14 }}>
          <Button variant="primary" full size="lg" icon="arrow-left" onClick={onCheckout}>إتمام الطلب</Button>
        </div>
      </div>
    </div>
  );
}

// ============ CHECKOUT ============
function CheckoutScreen({ items, onBack, onPlace }) {
  const [pay, setPay] = React.useState("cod");
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const shipping = subtotal > 300 ? 0 : 25;
  const total = subtotal + shipping;
  return (
    <div className="dm-scroll" style={{ paddingBottom: 110 }}>
      <div className="dm-subhead"><button className="dm-iconbtn" onClick={onBack}><Icon name="arrow-right" size={22}/></button><h2>إتمام الطلب</h2></div>
      <div style={{ padding: 18 }}>
        <h3 style={{ fontFamily:"var(--serif-display)", fontSize:18, color:"var(--ink)", margin:"0 0 14px" }}>معلومات التوصيل</h3>
        <div className="dm-field"><label>الاسم الكامل</label><div className="dm-input"><Icon name="user" size={19}/><input placeholder="مثال: نورة العتيبي" /></div></div>
        <div className="dm-field"><label>رقم الجوال</label><div className="dm-input"><Icon name="phone" size={19}/><input placeholder="05X XXX XXXX" /></div></div>
        <div className="dm-field"><label>المدينة</label><div className="dm-input"><Icon name="map-pin" size={19}/><input placeholder="الرياض" /></div></div>
        <div className="dm-field"><label>العنوان التفصيلي</label><div className="dm-input"><Icon name="home" size={19}/><input placeholder="الحي، الشارع، رقم المبنى" /></div></div>

        <h3 style={{ fontFamily:"var(--serif-display)", fontSize:18, color:"var(--ink)", margin:"22px 0 14px" }}>طريقة الدفع</h3>
        <div className="dm-radio-row">
          <div className={`dm-radio ${pay==="cod"?"on":""}`} onClick={() => setPay("cod")}>
            <span className="dot" /><div className="label"><h4>الدفع عند الاستلام</h4><p>ادفعي نقدًا عند وصول الطلب</p></div><Icon name="banknote" size={22} />
          </div>
          <div className={`dm-radio ${pay==="card"?"on":""}`} onClick={() => setPay("card")}>
            <span className="dot" /><div className="label"><h4>بطاقة مدى / ائتمانية</h4><p>دفع آمن ومشفّر</p></div><Icon name="credit-card" size={22} />
          </div>
          <div className={`dm-radio ${pay==="apple"?"on":""}`} onClick={() => setPay("apple")}>
            <span className="dot" /><div className="label"><h4>Apple Pay</h4><p>دفع سريع بلمسة</p></div><Icon name="smartphone" size={22} />
          </div>
        </div>

        <div className="dm-summary" style={{ borderRadius: "var(--r-md)", marginTop: 8 }}>
          <div className="dm-summary-row"><span>المجموع الفرعي</span><span>{subtotal} ﷼</span></div>
          <div className="dm-summary-row"><span>التوصيل</span><span>{shipping===0?"مجاني":shipping+" ﷼"}</span></div>
          <div className="dm-summary-row total"><span>الإجمالي</span><span>{total} ﷼</span></div>
        </div>
      </div>

      <div className="dm-sticky-atc">
        <Button variant="primary" full size="lg" icon="shield-check" onClick={onPlace}>تأكيد الطلب · {total} ﷼</Button>
      </div>
    </div>
  );
}

// ============ CONFIRM ============
function ConfirmScreen({ onHome }) {
  return (
    <div className="dm-confirm">
      <div className="ring"><Icon name="check" size={44} strokeWidth={2.2} /></div>
      <h2>تم استلام طلبكِ</h2>
      <p>شكرًا لثقتكِ بنا. سنتواصل معكِ على واتساب لتأكيد التوصيل. عناية لطيفة في طريقها إليكِ.</p>
      <Button variant="primary" icon="home" onClick={onHome}>العودة للرئيسية</Button>
      <button className="dm-link" style={{ marginTop: 4 }}><Icon name="message-circle" size={16}/> تابعي طلبكِ على واتساب</button>
    </div>
  );
}

Object.assign(window, { ProductScreen, CartScreen, CheckoutScreen, ConfirmScreen, WhatsAppBlockInline });
