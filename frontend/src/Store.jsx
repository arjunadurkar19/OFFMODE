import { Payment, Invoice } from "./Billing";
import React, { useState, useEffect } from "react";
import axios from "axios";
export const money = (n) => "₹" + Number(n).toLocaleString("en-IN");
export const api = async (
  path,
  method = "GET",
  data,
  token = localStorage.offmode_token,
) => {
  try {
    return (
      await axios({
        url: "/api" + path,
        method,
        data,
        headers: token ? { Authorization: "Bearer " + token } : {},
      })
    ).data;
  } catch (e) {
    throw Error(e.response?.data?.error || e.message);
  }
};
export function Store({ home, mode, render }) {
  const [products, P] = useState([]),
    [cart, C] = useState(() => JSON.parse(localStorage.offmode_cart || "[]")),
    [user, U] = useState(null),
    [panel, setPanel] = useState(
      new URLSearchParams(location.search).has("bag") ? "cart" : null,
    ),
    [menu, setMenu] = useState(false),
    [searchOpen, setSearchOpen] = useState(false),
    [query, setQuery] = useState(""),
    [sort, setSort] = useState("featured"),
    [category, setCategory] = useState("All"),
    [message, M] = useState(""),
    [selected, S] = useState(null),
    [size, Z] = useState("M"),
    [register, R] = useState(false),
    [orders, O] = useState([]),
    [saved, W] = useState(() =>
      JSON.parse(localStorage.offmode_wishlist || "[]"),
    ),
    [only, F] = useState(false),
    [busy, B] = useState(false),
    [payment, Pay] = useState("upi"),
    [coupon, Coupon] = useState(""),
    [applied, Apply] = useState(false);
  const notify = (t) => M(t);
  useEffect(() => {
    if (message) {
      const t = setTimeout(() => M(""), 3500);
      return () => clearTimeout(t);
    }
  }, [message]);
  const load = () => api("/products").then(P);
  useEffect(() => {
    load().catch((e) => notify(e.message));
    api("/me")
      .then((d) => U(d.user))
      .catch(() => {});
    const fn = (e) => {
      if (e.key === "Escape") setPanel(null);
    };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, []);
  useEffect(() => {
    localStorage.offmode_cart = JSON.stringify(cart);
  }, [cart]);
  useEffect(() => {
    localStorage.offmode_wishlist = JSON.stringify(saved);
  }, [saved]);
  let visible = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      `${p.name} ${p.sku} ${p.category}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (!only || saved.includes(p.id)),
  );
  if (mode === "new") visible = visible.filter((p) => p.featured || p.id > 120);
  if (mode === "men") visible = visible.filter((p) => p.id % 3 !== 0);
  if (mode === "women") visible = visible.filter((p) => p.id % 3 !== 1);
  if (mode === "Accessories")
    visible = visible.filter((p) => p.category === "Accessories");
  if (sort === "low") visible.sort((a, b) => a.price - b.price);
  if (sort === "high") visible.sort((a, b) => b.price - a.price);
  if (sort === "name") visible.sort((a, b) => a.name.localeCompare(b.name));
  const total = cart.reduce(
    (s, i) =>
      s + (products.find((p) => p.id === i.id)?.price || 0) * i.quantity,
    0,
  );
  const discount = applied ? Math.floor(total * 0.1) : 0;
  const shipping = total >= 12000 ? 0 : 499;
  const openProduct = (id) => {
    S(products.find((p) => p.id === id));
    Z("M");
    setPanel("product");
  };
  function change(id, size, delta) {
    const p = products.find((x) => x.id === id);
    if (
      delta > 0 &&
      (!p ||
        cart.filter((x) => x.id === id).reduce((s, x) => s + x.quantity, 0) >=
          p.stock)
    )
      return notify("Stock limit reached");
    C((a) => {
      const found = a.find((x) => x.id === id && x.size === size);
      return (
        found
          ? a.map((x) =>
              x === found ? { ...x, quantity: x.quantity + delta } : x,
            )
          : [...a, { id, size, quantity: delta }]
      ).filter((x) => x.quantity > 0);
    });
  }
  const ProductGrid = ({ items, home, open }) => (
    <>
      <div style={{ gridColumn: "1/-1" }}>
        <button onClick={() => F(!only)}>
          {only ? "SHOW ALL" : "♡ WISHLIST"} ({saved.length})
        </button>
      </div>
      {items.map((p) => (
        <article
          key={p.id}
          className={home ? "product-card" : "product"}
          style={{ position: "relative" }}
        >
          <div
            className={home ? "product-img" : "product-photo"}
            onClick={() => open(p.id)}
          >
            <img loading="lazy" src={p.image} alt={p.name} />
            <span className={home ? "product-badge" : undefined}>
              {p.featured ? "NEW DROP" : "OFFMODE / 2026"}
            </span>
            <button className={home ? "quick-add" : undefined}>
              QUICK VIEW ↗
            </button>
          </div>
          <div className={home ? "product-info" : "product-details"}>
            <div>
              <b>{p.name}</b>
              <p>
                {p.category} / {p.sku}
              </p>
            </div>
            <strong>{money(p.price)}</strong>
          </div>
          <button
            style={{
              position: "absolute",
              right: 8,
              top: 8,
              zIndex: 5,
              background: "white",
              color: "black",
              padding: 9,
            }}
            onClick={() =>
              W((a) =>
                a.includes(p.id) ? a.filter((x) => x !== p.id) : [...a, p.id],
              )
            }
          >
            {saved.includes(p.id) ? "♥" : "♡"}
          </button>
        </article>
      ))}
    </>
  );
  const CartRows = () =>
    cart.length ? (
      <>
        {cart.map((i) => {
          const p = products.find((x) => x.id === i.id);
          return (
            p && (
              <div className="cart-row" key={i.id + i.size}>
                <img src={p.image} />
                <div className="cart-row-info">
                  <b>{p.name}</b>
                  <p>
                    {i.size} / {money(p.price)}
                  </p>
                  <div className="qty">
                    <button onClick={() => change(i.id, i.size, -1)}>−</button>
                    {i.quantity}
                    <button onClick={() => change(i.id, i.size, 1)}>+</button>
                  </div>
                  <button
                    onClick={() =>
                      C((a) =>
                        a.filter((x) => !(x.id === i.id && x.size === i.size)),
                      )
                    }
                  >
                    REMOVE
                  </button>
                </div>
              </div>
            )
          );
        })}
        <div className="billing-summary">
          <p>Free shipping above ₹12,000</p>
          <progress max={12000} value={Math.min(total, 12000)} />
          <p>
            {total >= 12000
              ? "Free shipping unlocked"
              : money(12000 - total) + " to free shipping"}
          </p>
          <input
            placeholder="Coupon: OFF10"
            value={coupon}
            onChange={(e) => Coupon(e.target.value)}
          />
          <button
            onClick={() => {
              Apply(coupon.trim().toUpperCase() === "OFF10");
              notify(
                coupon.trim().toUpperCase() === "OFF10"
                  ? "Coupon applied"
                  : "Invalid coupon",
              );
            }}
          >
            APPLY
          </button>
          <p>
            Discount {money(discount)} · Shipping {money(shipping)}
          </p>
          <strong>Payable {money(total - discount + shipping)}</strong>
        </div>
      </>
    ) : (
      <p>Your bag is empty.</p>
    );
  const auth = async (e) => {
    e.preventDefault();
    B(true);
    try {
      const data = Object.fromEntries(new FormData(e.currentTarget));
      if (register) await api("/register", "POST", data);
      const d = await api("/login", "POST", data);
      localStorage.offmode_token = d.token;
      U(d.user);
      setPanel(cart.length ? "checkout" : "account");
      notify("Signed in");
    } catch (e) {
      notify(e.message);
    } finally {
      B(false);
    }
  };
  const checkout = async (e) => {
    e.preventDefault();
    B(true);
    try {
      const d = await api("/orders", "POST", {
        address: new FormData(e.currentTarget).get("address"),
        items: cart,
        payment,
        coupon: applied ? "OFF10" : "",
      });
      C([]);
      await load();
      O(await api("/orders"));
      setPanel("orders");
      notify("Order #" + d.orderId + " placed");
    } catch (e) {
      notify(e.message);
    } finally {
      B(false);
    }
  };
  const ModalContent = () =>
    panel === "product" && selected ? (
      <div className={home ? "detail" : "modal-product"}>
        <img src={selected.image} />
        <div>
          <p>OFFMODE / {selected.category}</p>
          <h2>{selected.name}</h2>
          <h3>{money(selected.price)}</h3>
          <p>{selected.description}</p>
          <p>{selected.stock} available</p>
          <div className="sizes">
            {["XS", "S", "M", "L", "XL"].map((s) => (
              <button
                key={s}
                className={size === s ? "selected" : ""}
                onClick={() => Z(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            className="btn btn-black solid-btn"
            disabled={!selected.stock}
            onClick={() => {
              change(selected.id, size, 1);
              if (home) setPanel("cart");
              else {
                setPanel(null);
                notify("Added to bag");
              }
            }}
          >
            ADD TO BAG ↗
          </button>
          <img
            className="barcode"
            src={"/api/barcode/" + encodeURIComponent(selected.sku)}
          />
        </div>
      </div>
    ) : panel === "account" ? (
      <div>
        <h2>
          {user ? "YOUR ACCOUNT" : register ? "CREATE ACCOUNT" : "WELCOME BACK"}
        </h2>
        {user ? (
          <>
            <p>{user.name}</p>
            <button
              onClick={async () => {
                try {
                  O(await api("/orders"));
                  setPanel("orders");
                } catch (e) {
                  notify(e.message);
                }
              }}
            >
              MY ORDERS
            </button>
            <button
              onClick={() => {
                delete localStorage.offmode_token;
                U(null);
              }}
            >
              SIGN OUT
            </button>
          </>
        ) : (
          <form onSubmit={auth}>
            {register && <input name="name" required placeholder="Name" />}
            <input name="email" type="email" required placeholder="Email" />
            <input
              name="password"
              type="password"
              minLength={8}
              required
              placeholder="Password"
            />
            <button className="btn btn-black" disabled={busy}>
              {register ? "REGISTER" : "SIGN IN"}
            </button>
            <button type="button" onClick={() => R(!register)}>
              {register ? "Sign in" : "Create account"}
            </button>
          </form>
        )}
        <p>
          <a href="/admin.html">Admin access ↗</a>
        </p>
      </div>
    ) : panel === "checkout" ? (
      <form onSubmit={checkout}>
        <h2>CHECKOUT</h2>
        <label>Delivery address</label>
        <textarea name="address" required />
        <div className="billing-summary">
          {cart.map((i) => {
            const p = products.find((x) => x.id === i.id);
            return (
              p && (
                <p key={i.id + i.size}>
                  {p.name} / {i.size} × {i.quantity} —{" "}
                  {money(p.price * i.quantity)}
                </p>
              )
            );
          })}
          <p>
            Subtotal {money(total)} / Shipping {money(shipping)} / Discount{" "}
            {money(discount)}
          </p>
          <h3>Payable {money(total - discount + shipping)}</h3>
        </div>
        <Payment value={payment} onChange={Pay} />
        <button disabled={busy || !cart.length} className="btn btn-black">
          PLACE ORDER
        </button>
      </form>
    ) : panel === "orders" ? (
      <div>
        <h2>ORDERS / INVOICES</h2>
        {orders.map((o) => (
          <Invoice key={o.id} order={o} products={products} />
        ))}
      </div>
    ) : null;
  return render({
    visible,
    home,
    openProduct,
    ProductGrid,
    cart,
    money,
    total,
    CartRows,
    ModalContent,
    products,
    message,
    menu,
    searchOpen,
    panel,
    setPanel,
    setSearchOpen,
    setQuery,
    setMenu,
    user,
    query,
    sort,
    setSort,
    category,
    setCategory,
    notify,
  });
}
