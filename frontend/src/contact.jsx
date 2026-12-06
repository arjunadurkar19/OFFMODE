import React from "react";
import { Store } from "./Store.jsx";
export default function Page() {
  return (
    <Store
      home={false}
      mode="contact"
      render={({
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
      }) => (
        <>
          <div className={"topline"}>
            {"OFFMODE — INDEPENDENT FASHION HOUSE "}
            <span>{"COMPLIMENTARY SHIPPING ABOVE ₹12,000"}</span>
          </div>
          <header>
            <a className={"brand"} href={"/"}>
              {"OFF"}
              <span>{"M"}</span>
              {"ODE"}
              <small>{"STUDIO"}</small>
            </a>
            <button
              className={"hamburger"}
              id={"menuBtn"}
              onClick={() => setMenu((v) => !v)}
            >
              {"☰"}
            </button>
            <nav id={"nav"} className={menu ? "open" : ""}>
              <a href={"/shop.html"}>{"SHOP ALL"}</a>
              <a href={"/new.html"}>{"NEW ARRIVALS"}</a>
              <a href={"/men.html"}>{"MENSWEAR"}</a>
              <a href={"/women.html"}>{"WOMENSWEAR"}</a>
              <a href={"/accessories.html"}>{"ACCESSORIES"}</a>
              <a href={"/lookbook.html"}>{"CAMPAIGN / 2026"}</a>
              <a href={"/about.html"}>{"ABOUT"}</a>
              <a href={"/journal.html"}>{"JOURNAL"}</a>
              <a href={"/contact.html"}>{"CONTACT"}</a>
            </nav>
            <a className={"bag"} href={"/index.html?bag=1"}>
              {"SHOP / BAG ↗"}
            </a>
          </header>
          <main>
            <section className={"page-hero"}>
              <div className={"hero-bg"}></div>
              <div className={"hero-content"}>
                <p className={"kicker"}>{"OFFMODE / CLIENT SERVICES / 2026"}</p>
                <h1>{"LET’S TALK STYLE."}</h1>
                <p>{"We’re here to help you find your next favorite piece."}</p>
                <a href={"#content"}>{"DISCOVER ↓"}</a>
              </div>
              <div className={"vertical"}>{"OBJECTS OF DESIRE / 2026"}</div>
            </section>
            <section className={"content"} id={"content"}>
              <div className={"section-intro"}>
                <p>{"THE OFFMODE EDITION / 2026"}</p>
                <h2>
                  {"CLIENT SERVICES"}
                  <em>{" / NO. 01"}</em>
                </h2>
              </div>
              <div className={"contact-grid"}>
                <div>
                  <h2>{"WE’RE HERE FOR YOU."}</h2>
                  <p>
                    {
                      "Questions about sizing, orders, returns or the collection? Send a message using the form."
                    }
                  </p>
                  <p>
                    <b>{"STUDIO HOURS"}</b>
                    <br />
                    {"MON–FRI / 10:00–18:00 IST"}
                  </p>
                  <p className={"fine"}>
                    {
                      "This is a local demonstration. The contact form stores messages in this browser; no email is sent."
                    }
                  </p>
                </div>
                <form
                  id={"contactForm"}
                  onSubmit={(e) => {
                    e.preventDefault();
                    e.currentTarget.reset();
                    notify("Thank you — demo only");
                  }}
                >
                  <label>
                    {"YOUR NAME"}
                    <input name={"name"} required placeholder={"NAME"} />
                  </label>
                  <label>
                    {"EMAIL"}
                    <input
                      type={"email"}
                      name={"email"}
                      required
                      placeholder={"EMAIL"}
                    />
                  </label>
                  <label>
                    {"TOPIC"}
                    <select name={"topic"}>
                      <option>{"ORDER SUPPORT"}</option>
                      <option>{"SIZING"}</option>
                      <option>{"COLLABORATIONS"}</option>
                      <option>{"OTHER"}</option>
                    </select>
                  </label>
                  <label>
                    {"MESSAGE"}
                    <textarea
                      name={"message"}
                      rows={"6"}
                      required
                      placeholder={"HOW CAN WE HELP?"}
                    ></textarea>
                  </label>
                  <button className={"solid-btn"}>{"SEND MESSAGE ↗"}</button>
                  <p id={"contactFeedback"}></p>
                </form>
              </div>
            </section>
            <section className={"cta"}>
              <p>{"STAY ORIGINAL."}</p>
              <h2>{"OWN THE MOMENT."}</h2>
              <a href={"/shop.html"}>{"EXPLORE THE ARCHIVE ↗"}</a>
            </section>
          </main>
          <footer>
            <div className={"foot-logo"}>
              {"OFFMODE "}
              <span>{"STUDIO"}</span>
            </div>
            <div>
              <a href={"/shop.html"}>{"SHOP ALL"}</a>
              <a href={"/about.html"}>{"THE HOUSE"}</a>
              <a href={"/contact.html"}>{"CONTACT"}</a>
            </div>
            <small>{"© 2026 OFFMODE · DEMONSTRATION STORE"}</small>
          </footer>
          <div id={"toast"} className={message ? "toast show" : "toast"}>
            {message}
          </div>
          <div
            id={"productModal"}
            className={
              panel && panel !== "cart" ? "product-modal open" : "product-modal"
            }
          >
            <div className={"modal-panel"}>
              <button id={"closeModal"} onClick={() => setPanel(null)}>
                {"✕"}
              </button>
              <div id={"productDetails"}>{ModalContent()}</div>
            </div>
          </div>
        </>
      )}
    />
  );
}
