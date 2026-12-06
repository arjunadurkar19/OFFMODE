import React from "react";
import { Store } from "./Store.jsx";
export default function Page() {
  return (
    <Store
      home={false}
      mode="journal"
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
                <p className={"kicker"}>{"OFFMODE / EDITORIAL / 2026"}</p>
                <h1>{"NOTES FROM THE STUDIO."}</h1>
                <p>
                  {"Ideas, people, places and the culture behind the clothes."}
                </p>
                <a href={"#content"}>{"DISCOVER ↓"}</a>
              </div>
              <div className={"vertical"}>{"OBJECTS OF DESIRE / 2026"}</div>
            </section>
            <section className={"content"} id={"content"}>
              <div className={"section-intro"}>
                <p>{"THE OFFMODE EDITION / 2026"}</p>
                <h2>
                  {"EDITORIAL"}
                  <em>{" / NO. 01"}</em>
                </h2>
              </div>
              <div className={"journal-grid"}>
                <article>
                  <img
                    src={
                      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&q=85"
                    }
                  />
                  <small>{"NOIR JOURNAL / ISSUE 01"}</small>
                  <h2>{"THE ART OF THE EVERYDAY"}</h2>
                  <p>
                    {
                      "A study in modern essentials and the beauty of restraint."
                    }
                  </p>
                </article>
                <article>
                  <img
                    src={
                      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=85"
                    }
                  />
                  <small>{"NOIR JOURNAL / ISSUE 02"}</small>
                  <h2>{"THE NEW SILHOUETTE"}</h2>
                  <p>{"Why proportion changes everything."}</p>
                </article>
                <article>
                  <img
                    src={
                      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000&q=85"
                    }
                  />
                  <small>{"NOIR JOURNAL / ISSUE 03"}</small>
                  <h2>{"OBJECTS OF DESIRE"}</h2>
                  <p>{"Inside the making of a considered wardrobe."}</p>
                </article>
                <article>
                  <img
                    src={
                      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000&q=85"
                    }
                  />
                  <small>{"NOIR JOURNAL / ISSUE 04"}</small>
                  <h2>{"MOVEMENT AS LANGUAGE"}</h2>
                  <p>{"Clothes designed to live beyond the frame."}</p>
                </article>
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
