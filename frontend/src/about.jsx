import React from "react";
import { Store } from "./Store.jsx";
export default function Page() {
  return (
    <Store
      home={false}
      mode="about"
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
                <p className={"kicker"}>{"OFFMODE / THE HOUSE / 2026"}</p>
                <h1>{"DESIGNED TO DISRUPT."}</h1>
                <p>{"A modern fashion house built on individuality."}</p>
                <a href={"#content"}>{"DISCOVER ↓"}</a>
              </div>
              <div className={"vertical"}>{"OBJECTS OF DESIRE / 2026"}</div>
            </section>
            <section className={"content"} id={"content"}>
              <div className={"section-intro"}>
                <p>{"THE OFFMODE EDITION / 2026"}</p>
                <h2>
                  {"THE HOUSE"}
                  <em>{" / NO. 01"}</em>
                </h2>
              </div>
              <div className={"story-layout"}>
                <div className={"story-photo"}></div>
                <div>
                  <p className={"kicker"}>{"THE MANIFESTO"}</p>
                  <h2>
                    {"LESS NOISE."}
                    <br />
                    {"MORE PRESENCE."}
                  </h2>
                  <p>
                    {
                      "OFFMODE is a fictional fashion label built as a premium full-stack ecommerce demo. We believe the best wardrobe is an extension of identity, not a uniform imposed by trends."
                    }
                  </p>
                  <p>
                    {
                      "Our design language blends editorial photography, expressive typography and an unapologetically contemporary point of view."
                    }
                  </p>
                  <a className={"outline-link"} href={"/lookbook.html"}>
                    {"EXPLORE OUR WORLD ↗"}
                  </a>
                </div>
              </div>
              <div className={"values"}>
                <div>
                  <b>{"01 / CRAFT"}</b>
                  <p>{"Considered details. Modern silhouettes."}</p>
                </div>
                <div>
                  <b>{"02 / CULTURE"}</b>
                  <p>{"Fashion shaped by art and movement."}</p>
                </div>
                <div>
                  <b>{"03 / IDENTITY"}</b>
                  <p>{"Built to express, not to conform."}</p>
                </div>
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
