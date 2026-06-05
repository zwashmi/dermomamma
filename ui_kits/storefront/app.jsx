/* Storefront kit — app root + simple router */
function App() {
  const [view, setView] = React.useState({ name: "home" });
  const [tab, setTab] = React.useState("home");
  const [cart, setCart] = React.useState([]);
  const [favs, setFavs] = React.useState(["p2"]);
  const [activeCat, setActiveCat] = React.useState("all");
  const [pdQty, setPdQty] = React.useState(1);
  const [toast, setToast] = React.useState(null);
  const scrollRef = React.useRef(null);

  const cartCount = cart.reduce((s, it) => s + it.qty, 0);

  function showToast(msg) {
    setToast(msg);
    clearTimeout(window.__dmT);
    window.__dmT = setTimeout(() => setToast(null), 1800);
  }
  function go(v, t) { setView(v); if (t) setTab(t); if (scrollRef.current) scrollRef.current.scrollTop = 0; }

  function addToCart(p, qty = 1) {
    setCart(prev => {
      const ex = prev.find(it => it.id === p.id);
      if (ex) return prev.map(it => it.id === p.id ? { ...it, qty: it.qty + qty } : it);
      return [...prev, { id: p.id, name: p.name, price: p.price, size: p.size, cat: p.cat, qty }];
    });
    showToast("أُضيف إلى السلة");
  }
  function toggleFav(p) {
    setFavs(prev => prev.includes(p.id) ? prev.filter(x => x !== p.id) : [...prev, p.id]);
  }
  function openProduct(p) { setPdQty(1); go({ name: "product", p }); }

  function onTab(t) {
    setTab(t);
    if (t === "home") go({ name: "home" }, "home");
    else if (t === "shop") { setActiveCat("all"); go({ name: "shop" }, "shop"); }
    else if (t === "cart") go({ name: "cart" }, "cart");
    else if (t === "fav") { setActiveCat("all"); go({ name: "shop" }, "fav"); }
  }

  let screen;
  if (view.name === "home") {
    screen = <HomeScreen onOpen={openProduct} onAdd={addToCart} favs={favs} onFav={toggleFav}
      onShopAll={() => { setActiveCat("all"); go({ name: "shop" }, "shop"); }}
      onCategory={(c) => { setActiveCat(c); go({ name: "shop" }, "shop"); }} />;
  } else if (view.name === "shop") {
    screen = <ShopScreen activeCat={activeCat} setActiveCat={setActiveCat} onOpen={openProduct}
      onAdd={addToCart} favs={favs} onFav={toggleFav} />;
  } else if (view.name === "product") {
    screen = <ProductScreen p={view.p} onBack={() => go({ name: "shop" }, "shop")} onAdd={addToCart}
      fav={favs.includes(view.p.id)} onFav={toggleFav} qty={pdQty} setQty={setPdQty} />;
  } else if (view.name === "cart") {
    screen = <CartScreen items={cart} onBack={() => go({ name: "home" }, "home")}
      onQty={(id, q) => setCart(c => c.map(it => it.id === id ? { ...it, qty: q } : it))}
      onRemove={(id) => setCart(c => c.filter(it => it.id !== id))}
      onCheckout={() => go({ name: "checkout" })} onShop={() => { setActiveCat("all"); go({ name: "shop" }, "shop"); }} />;
  } else if (view.name === "checkout") {
    screen = <CheckoutScreen items={cart} onBack={() => go({ name: "cart" }, "cart")}
      onPlace={() => { go({ name: "confirm" }); setCart([]); }} />;
  } else if (view.name === "confirm") {
    screen = <ConfirmScreen onHome={() => go({ name: "home" }, "home")} />;
  }

  const showChrome = ["home", "shop", "cart"].includes(view.name);
  const hideBottomNav = view.name === "product" || view.name === "checkout" || view.name === "confirm";

  return (
    <div className="dm-stage">
      <div className="dm-phone">
        {showChrome && <Announce />}
        {showChrome && <Header cartCount={cartCount} onCart={() => go({ name: "cart" }, "cart")}
          onMenu={() => { setActiveCat("all"); go({ name: "shop" }, "shop"); }}
          onLogo={() => go({ name: "home" }, "home")} />}
        <div ref={scrollRef} style={{ height: "100%", overflowY: "auto" }}>
          {screen}
        </div>
        {!hideBottomNav && <BottomNav tab={tab} onTab={onTab} />}
        {toast && <div className="dm-toast"><Icon name="check" size={17} /> {toast}</div>}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
