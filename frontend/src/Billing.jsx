import React from "react";
import "./billing.css";
export const cash = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });
export const methods = [
  "upi",
  "credit_card",
  "debit_card",
  "net_banking",
  "qr",
  "wallet",
  "emi",
  "cod",
];
export const labels = {
  upi: "UPI",
  credit_card: "Credit card",
  debit_card: "Debit card",
  net_banking: "Net banking",
  qr: "QR payment",
  wallet: "Wallet",
  emi: "EMI",
  cod: "Cash on delivery",
  cash: "Cash",
  split: "Split payment",
};
export function Payment({ value, onChange, pos = false }) {
  return (
    <fieldset className="billing-pay">
      <legend>Payment method</legend>
      <div className="billing-options">
        {(pos
          ? ["cash", "upi", "credit_card", "debit_card", "qr", "split"]
          : methods
        ).map((m) => (
          <label key={m} className={value === m ? "chosen" : ""}>
            <input
              type="radio"
              name="payment"
              value={m}
              checked={value === m}
              onChange={() => onChange(m)}
            />
            {labels[m]}
          </label>
        ))}
      </div>
      {value === "upi" && (
        <p>PhonePe / Google Pay / Paytm / UPI ID — simulation only</p>
      )}
      {value === "net_banking" && (
        <p>SBI / HDFC / ICICI / Axis — simulation only</p>
      )}
      {["credit_card", "debit_card", "emi"].includes(value) && (
        <p>Visa / Mastercard / RuPay — no card details required</p>
      )}
      {value === "qr" && (
        <p>Demo QR payment selected. No money is transferred.</p>
      )}
      <small>
        {pos
          ? "Record externally received payments only."
          : "Demo checkout: no online payment is collected."}
      </small>
    </fieldset>
  );
}
export function Invoice({ order, products = [] }) {
  const items = order.items || [];
  return (
    <section className="billing-invoice">
      <div className="billing-title">
        <h2>OFFMODE / INVOICE</h2>
        <span>#{order.id || order.orderId}</span>
      </div>
      <p>
        {order.created_at || new Date().toLocaleDateString()} ·{" "}
        {order.customer_name || order.customer || "Walk-in"}
      </p>
      <p>
        {order.email} {order.address}
      </p>
      <div className="billing-table">
        <table>
          <thead>
            <tr>
              <th>Product / SKU</th>
              <th>Size</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((i, k) => (
              <tr key={k}>
                <td>
                  <div className="billing-product">
                    <img
                      src={
                        i.image ||
                        products.find((p) => p.id === i.product_id)?.image
                      }
                      alt=""
                    />
                    <span>
                      {i.name}
                      <small>{i.sku}</small>
                    </span>
                  </div>
                </td>
                <td>{i.size}</td>
                <td>{i.quantity}</td>
                <td>{cash(i.price)}</td>
                <td>{cash(i.price * i.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Subtotal: {cash(order.subtotal ?? order.total)} · Shipping:{" "}
        {cash(order.shipping)}
      </p>
      <p>
        Discount: {cash(order.discount)} · Tax: included in listed demo prices;
        no GST tax invoice issued.
      </p>
      <h3>Total {cash(order.total)}</h3>
      <p>
        Payment: {labels[order.payment] || order.payment || "Not recorded"} ·{" "}
        {order.payment_status || "Demo / unverified"}
      </p>
      <img
        className="billing-barcode"
        alt="Invoice barcode"
        src={"/api/barcode/INV-" + (order.id || order.orderId)}
      />
      <button
        type="button"
        onClick={(e) => {
          const el = e.currentTarget.closest(".billing-invoice");
          el.classList.add("print-target");
          window.print();
          el.classList.remove("print-target");
        }}
      >
        PRINT / SAVE PDF
      </button>
    </section>
  );
}
