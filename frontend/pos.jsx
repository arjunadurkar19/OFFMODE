import { Payment, Invoice, cash } from "./src/Billing";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";
function POS() {
  const [products, P] = useState([]),
    [bag, B] = useState([]),
    [sku, S] = useState(""),
    [size, Z] = useState("M"),
    [payment, M] = useState("cash"),
    [customer, C] = useState(""),
    [msg, E] = useState(""),
    [receipt, R] = useState(null),
    [busy, Q] = useState(false),
    [received, V] = useState(0),
    [query, F] = useState("");
  const total = bag.reduce((a, x) => a + x.price * x.quantity, 0);
  const headers = {
    Authorization: "Bearer " + (sessionStorage.noir_admin_token || ""),
  };
  const load = () => axios.get("/api/products").then((r) => P(r.data));
  useEffect(() => {
    axios
      .get("/api/me", { headers })
      .then((r) => {
        if (r.data.user?.role !== "admin")
          throw Error("Sign in as admin first");
        return load();
      })
      .catch((e) => E(e.message));
  }, []);
  function add(e, product) {
    e.preventDefault();
    let p =
      product ||
      products.find((p) => p.sku.toUpperCase() === sku.trim().toUpperCase());
    if (!p) return E("SKU not found");
    if (
      bag.filter((x) => x.id === p.id).reduce((a, x) => a + x.quantity, 0) >=
      p.stock
    )
      return E("Stock limit");
    B((a) => {
      let x = a.find((x) => x.id === p.id && x.size === size);
      return x
        ? a.map((y) => (y === x ? { ...y, quantity: y.quantity + 1 } : y))
        : [...a, { ...p, size, quantity: 1 }];
    });
    S("");
    E("");
    R(null);
  }
  async function sale() {
    Q(true);
    try {
      let r = await axios.post(
        "/api/admin/pos",
        { items: bag, customer, payment },
        { headers },
      );
      R({
        ...r.data,
        items: bag,
        payment,
        customer,
        payment_status: "manual / unverified",
      });
      B([]);
      await load();
      E("Sale recorded");
    } catch (e) {
      E(e.response?.data?.error || e.message);
    } finally {
      Q(false);
    }
  }
  return (
    <div className="pos-shell">
      <h1>RETAIL / POINT OF SALE</h1>
      <p>
        Scan a Code 39 barcode with a USB keyboard scanner, or type its SKU.
      </p>
      <form onSubmit={add}>
        <input
          autoFocus
          value={sku}
          onChange={(e) => S(e.target.value)}
          placeholder="Scan / enter SKU"
        />
        <select value={size} onChange={(e) => Z(e.target.value)}>
          {["XS", "S", "M", "L", "XL"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button>Add item</button>
      </form>
      <input
        placeholder="Search product name or SKU"
        value={query}
        onChange={(e) => F(e.target.value)}
      />
      {query &&
        products
          .filter((p) =>
            (p.name + " " + p.sku).toLowerCase().includes(query.toLowerCase()),
          )
          .slice(0, 8)
          .map((p) => (
            <button key={p.id} onClick={(e) => add(e, p)}>
              {p.name} · {cash(p.price)}
            </button>
          ))}
      <p role="status">{msg}</p>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Size</th>
            <th>Qty</th>
            <th>Amount</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {bag.map((x, i) => (
            <tr key={x.id + "-" + x.size}>
              <td>
                <div className="billing-product">
                  <img src={x.image} alt="" />
                  {x.name}
                  <small>{x.sku}</small>
                </div>
              </td>
              <td>{x.size}</td>
              <td>
                <button
                  onClick={() =>
                    B((a) =>
                      a.map((v, j) =>
                        j === i
                          ? { ...v, quantity: Math.max(1, v.quantity - 1) }
                          : v,
                      ),
                    )
                  }
                >
                  −
                </button>
                {x.quantity}
                <button onClick={(e) => add(e, x)}>+</button>
              </td>
              <td>₹{x.price * x.quantity}</td>
              <td>
                <button onClick={() => B((a) => a.filter((_, j) => j !== i))}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Total ₹{bag.reduce((a, x) => a + x.price * x.quantity, 0)}</h2>
      <input
        placeholder="Customer name (optional)"
        value={customer}
        onChange={(e) => C(e.target.value)}
      />
      <Payment value={payment} onChange={M} pos />
      {payment === "cash" && (
        <div>
          <label>
            Cash received{" "}
            <input
              type="number"
              min="0"
              value={received}
              onChange={(e) => V(Number(e.target.value))}
            />
          </label>
          <p>Change: {cash(Math.max(0, received - total))}</p>
        </div>
      )}
      <button
        disabled={
          !bag.length || busy || (payment === "cash" && received < total)
        }
        onClick={sale}
      >
        Record sale
      </button>
      {receipt && <Invoice order={receipt} products={products} />}
    </div>
  );
}
createRoot(document.getElementById("pos")).render(<POS />);
