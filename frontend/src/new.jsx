import React from "react";
import { Store } from "./Store.jsx";
export default function Page() {
  return (
    <Store
      home={false}
      mode="new"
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
                <p className={"kicker"}>{"OFFMODE / NEW ARRIVALS / 2026"}</p>
                <h1>{"THE NEXT CHAPTER."}</h1>
                <p>
                  {
                    "The freshest objects of desire. Curated for what comes next."
                  }
                </p>
                <a href={"#content"}>{"DISCOVER ↓"}</a>
              </div>
              <div className={"vertical"}>{"OBJECTS OF DESIRE / 2026"}</div>
            </section>
            <section className={"content"} id={"content"}>
              <div className={"section-intro"}>
                <p>{"THE OFFMODE EDITION / 2026"}</p>
                <h2>
                  {"NEW ARRIVALS"}
                  <em>{" / NO. 01"}</em>
                </h2>
              </div>
              <div className={"shop-toolbar"}>
                <div className={"chip-row"}>
                  <button
                    data-cat={"All"}
                    onClick={() => setCategory("All")}
                    className={category === "All" ? "active" : ""}
                  >
                    {"ALL"}
                  </button>
                  <button
                    data-cat={"Outerwear"}
                    onClick={() => setCategory("Outerwear")}
                    className={category === "Outerwear" ? "active" : ""}
                  >
                    {"OUTERWEAR"}
                  </button>
                  <button
                    data-cat={"Essentials"}
                    onClick={() => setCategory("Essentials")}
                    className={category === "Essentials" ? "active" : ""}
                  >
                    {"ESSENTIALS"}
                  </button>
                  <button
                    data-cat={"Tops"}
                    onClick={() => setCategory("Tops")}
                    className={category === "Tops" ? "active" : ""}
                  >
                    {"TOPS"}
                  </button>
                  <button
                    data-cat={"Bottoms"}
                    onClick={() => setCategory("Bottoms")}
                    className={category === "Bottoms" ? "active" : ""}
                  >
                    {"BOTTOMS"}
                  </button>
                  <button
                    data-cat={"Accessories"}
                    onClick={() => setCategory("Accessories")}
                    className={category === "Accessories" ? "active" : ""}
                  >
                    {"ACCESSORIES"}
                  </button>
                  <button
                    data-cat={"Footwear"}
                    onClick={() => setCategory("Footwear")}
                    className={category === "Footwear" ? "active" : ""}
                  >
                    {"FOOTWEAR"}
                  </button>
                </div>
                <div className={"shop-controls"}>
                  <input
                    id={"query"}
                    placeholder={"SEARCH 150 PIECES..."}
                    aria-label={"Search products"}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <select
                    id={"ordering"}
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    <option value={"default"}>{"CURATED"}</option>
                    <option value={"low"}>{"PRICE LOW → HIGH"}</option>
                    <option value={"high"}>{"PRICE HIGH → LOW"}</option>
                    <option value={"name"}>{"NAME A → Z"}</option>
                  </select>
                </div>
              </div>
              <p id={"count"} className={"count"}>
                {visible.length} OBJECTS / CURATED FOR YOU
              </p>
              <div className={"mega-grid"} id={"listing"}>
                <ProductGrid items={visible} home={home} open={openProduct} />
              </div>
              <div id={"loadNotice"} className={"load-notice"}>
                {"EXCLUSIVELY OFFMODE / EST. 2026"}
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
