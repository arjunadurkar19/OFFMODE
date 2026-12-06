import React from "react";
import { Store } from "./Store.jsx";
export default function Page() {
  return (
    <Store
      home={false}
      mode="lookbook"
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
                <p className={"kicker"}>{"OFFMODE / CAMPAIGN / 2026 / 2026"}</p>
                <h1>{"BEYOND THE FRAME."}</h1>
                <p>{"An exploration of movement, contrast and identity."}</p>
                <a href={"#content"}>{"DISCOVER ↓"}</a>
              </div>
              <div className={"vertical"}>{"OBJECTS OF DESIRE / 2026"}</div>
            </section>
            <section className={"content"} id={"content"}>
              <div className={"section-intro"}>
                <p>{"THE OFFMODE EDITION / 2026"}</p>
                <h2>
                  {"CAMPAIGN / 2026"}
                  <em>{" / NO. 01"}</em>
                </h2>
              </div>
              <div className={"editorial-grid"}>
                <div
                  className={"editorial-tile"}
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400&q=85)",
                  }}
                >
                  <span>{"CHAPTER 01 / NOIR 26"}</span>
                  <h2>{"AFTER HOURS"}</h2>
                </div>
                <div
                  className={"editorial-tile"}
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=1400&q=85)",
                  }}
                >
                  <span>{"CHAPTER 02 / NOIR 26"}</span>
                  <h2>{"NEW ROMANTICS"}</h2>
                </div>
                <div
                  className={"editorial-tile"}
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=85)",
                  }}
                >
                  <span>{"CHAPTER 03 / NOIR 26"}</span>
                  <h2>{"UNBOUND"}</h2>
                </div>
                <div
                  className={"editorial-tile"}
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1400&q=85)",
                  }}
                >
                  <span>{"CHAPTER 04 / NOIR 26"}</span>
                  <h2>{"IN MOTION"}</h2>
                </div>
                <div
                  className={"editorial-tile"}
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=85)",
                  }}
                >
                  <span>{"CHAPTER 05 / NOIR 26"}</span>
                  <h2>{"THE SPACE BETWEEN"}</h2>
                </div>
                <div
                  className={"editorial-tile"}
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=85)",
                  }}
                >
                  <span>{"CHAPTER 06 / NOIR 26"}</span>
                  <h2>{"FORM & FUNCTION"}</h2>
                </div>
              </div>
              <a className={"big-link"} href={"/shop.html"}>
                {"SHOP THE CAMPAIGN ↗"}
              </a>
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
