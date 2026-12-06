import React, { useState, useEffect } from "react";
import { api, money } from "./Store.jsx";
import axios from "axios";
export default function Admin() {
  const [token, T] = useState(sessionStorage.noir_admin_token || ""),
    [tab, S] = useState("dashboard"),
    [data, D] = useState({
      products: [],
      accounts: [],
      orders: [],
      summary: {},
    }),
    [msg, M] = useState(""),
    [edit, E] = useState(null),
    [q, Q] = useState("");
  const call = (p, m, b) => api(p, m, b, token);
  async function refresh() {
    try {
      const [products, accounts, orders, summary] = await Promise.all([
        call("/products"),
        call("/admin/users"),
        call("/admin/orders/details"),
        call("/admin/summary"),
      ]);
      D({ products, accounts, orders, summary });
    } catch (e) {
      M(e.message);
    }
  }
  useEffect(() => {
    if (token) refresh();
  }, [token]);
  async function login(e) {
    e.preventDefault();
    try {
      const d = await api(
        "/login",
        "POST",
        Object.fromEntries(new FormData(e.currentTarget)),
        null,
      );
      if (d.user.role !== "admin") throw Error("Admin required");
      sessionStorage.noir_admin_token = d.token;
      T(d.token);
      M("");
    } catch (e) {
      M(e.message);
    }
  }
  async function save(e) {
    e.preventDefault();
    const b = Object.fromEntries(new FormData(e.currentTarget));
    try {
      if (edit.type === "products") {
        b.featured = b.featured === "1";
        await call(
          "/admin/products" + (edit.id ? "/" + edit.id : ""),
          edit.id ? "PUT" : "POST",
          b,
        );
      } else {
        b.disabled = b.disabled === "1";
        await call("/admin/users/" + edit.id, "PATCH", b);
      }
      E(null);
      refresh();
    } catch (e) {
      M(e.message);
    }
  }
  async function act(p, m, b) {
    try {
      await call(p, m, b);
      refresh();
    } catch (e) {
      M(e.message);
    }
  }
  return (
    <>
      <aside>
        <div className="brand">
          OFFMODE<span>CONTROL ROOM</span>
        </div>
        <nav>
          {["dashboard", "products", "accounts", "orders", "data"].map((t) => (
            <button
              key={t}
              className={tab === t ? "active" : ""}
              onClick={() => {
                S(t);
                Q("");
              }}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </nav>
        <div className="asidefoot">
          <a href="/">← Store</a>
          <a href="/pos.html">POS Billing</a>
          <button
            onClick={() => {
              delete sessionStorage.noir_admin_token;
              T("");
            }}
          >
            Sign out
          </button>
        </div>
      </aside>
      <main>
        <header>
          <h1>{tab.toUpperCase()}</h1>
        </header>
        <p role="status">{msg}</p>
        {!token ? (
          <section className="panel login">
            <h2>Admin sign in</h2>
            <form onSubmit={login}>
              <label>
                Email
                <input name="email" type="email" required />
              </label>
              <label>
                Password
                <input name="password" type="password" required />
              </label>
              <button className="primary">Sign in</button>
            </form>
          </section>
        ) : (
          <>
            {tab === "dashboard" && (
              <div className="stats">
                {Object.entries(data.summary).map(([k, v]) => (
                  <div className="stat" key={k}>
                    <span>{k}</span>
                    <strong>{v}</strong>
                  </div>
                ))}
              </div>
            )}
            {["products", "accounts"].includes(tab) && (
              <>
                <div className="toolbar">
                  <input
                    placeholder="Search"
                    value={q}
                    onChange={(e) => Q(e.target.value)}
                  />
                  {tab === "products" && (
                    <button
                      className="primary"
                      onClick={() => E({ type: tab })}
                    >
                      + Add product
                    </button>
                  )}
                </div>
                <div className="panel tablewrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>{tab === "products" ? "SKU" : "Email"}</th>
                        <th>
                          {tab === "products"
                            ? "Price / Stock"
                            : "Role / Status"}
                        </th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data[tab]
                        .filter((x) =>
                          JSON.stringify(x)
                            .toLowerCase()
                            .includes(q.toLowerCase()),
                        )
                        .map((x) => (
                          <tr key={x.id}>
                            <td>{x.name}</td>
                            <td>{x.sku || x.email}</td>
                            <td>
                              {tab === "products"
                                ? money(x.price) + " / " + x.stock
                                : x.role +
                                  " / " +
                                  (x.disabled ? "Disabled" : "Active")}
                            </td>
                            <td>
                              {x.role !== "admin" && (
                                <button onClick={() => E({ ...x, type: tab })}>
                                  Edit
                                </button>
                              )}
                              {tab === "products" && (
                                <button
                                  onClick={() =>
                                    confirm("Delete product?") &&
                                    act("/admin/products/" + x.id, "DELETE")
                                  }
                                >
                                  Delete
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
            {tab === "orders" && (
              <div className="panel tablewrap">
                <table>
                  <tbody>
                    {data.orders.map((o) => (
                      <tr key={o.id}>
                        <td>
                          #{o.id} {o.customer_name}
                        </td>
                        <td>{money(o.total)}</td>
                        <td>
                          <select
                            value={o.status}
                            onChange={(e) =>
                              act("/admin/orders/" + o.id, "PATCH", {
                                status: e.target.value,
                              })
                            }
                          >
                            {[
                              "placed",
                              "packed",
                              "shipped",
                              "delivered",
                              "cancelled",
                            ].map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <button
                            onClick={() =>
                              alert(
                                o.items
                                  .map((i) => i.name + " × " + i.quantity)
                                  .join("\n"),
                              )
                            }
                          >
                            Items
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {tab === "data" &&
              ["products", "users", "orders", "order_items"].map((t) => (
                <button
                  key={t}
                  onClick={async () => {
                    try {
                      const r = await axios.get(
                        "/api/admin/export?table=" + t,
                        {
                          headers: { Authorization: "Bearer " + token },
                          responseType: "blob",
                        },
                      );
                      const u = URL.createObjectURL(r.data),
                        a = document.createElement("a");
                      a.href = u;
                      a.download = t + ".csv";
                      a.click();
                      URL.revokeObjectURL(u);
                    } catch (e) {
                      M(e.message);
                    }
                  }}
                >
                  {t} CSV ↓
                </button>
              ))}
          </>
        )}
        {edit && (
          <dialog
            open
            style={{
              position: "fixed",
              top: "10%",
              zIndex: 20,
              maxHeight: "80vh",
              overflow: "auto",
            }}
          >
            <form onSubmit={save}>
              <h2>Edit {edit.type}</h2>
              {(edit.type === "products"
                ? [
                    "name",
                    "sku",
                    "category",
                    "price",
                    "stock",
                    "image",
                    "description",
                    "featured",
                  ]
                : ["name", "email", "disabled"]
              ).map((k) => (
                <label key={k}>
                  {k}
                  <input
                    name={k}
                    defaultValue={
                      edit[k] ??
                      (["price", "stock", "featured", "disabled"].includes(k)
                        ? 0
                        : "")
                    }
                    required={!["image", "description"].includes(k)}
                    type={
                      ["price", "stock", "featured", "disabled"].includes(k)
                        ? "number"
                        : "text"
                    }
                  />
                </label>
              ))}
              <button type="button" onClick={() => E(null)}>
                Cancel
              </button>
              <button className="primary">Save</button>
            </form>
          </dialog>
        )}
      </main>
    </>
  );
}
