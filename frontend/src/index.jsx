import React from "react";
import { Store } from "./Store.jsx";
export default function Page() {
  return (
    <Store
      home={true}
      mode=""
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
          <div className={"announce"}>
            {"COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹12,000 "}
            <span>{"✳"}</span>
            {" NEW SEASON / 2026"}
          </div>
          <header>
            <a className={"logo"} href={"#home"}>
              {"OFF"}
              <span>{"M"}</span>
              {"ODE"}
              <span className={"logo-small"}>{"STUDIO"}</span>
            </a>
            <nav className={menu ? "open" : ""}>
              <a href={"/shop.html"}>{"SHOP ALL"}</a>
              <a href={"/new.html"}>{"NEW ARRIVALS"}</a>
              <a href={"/men.html"}>{"MEN"}</a>
              <a href={"/women.html"}>{"WOMEN"}</a>
              <a href={"#story"}>{"OUR WORLD"}</a>
              <a
                href={"#collection"}
                data-category={"Outerwear"}
                onClick={() => setCategory("Outerwear")}
              >
                {"OUTERWEAR"}
              </a>
              <a
                href={"#collection"}
                data-category={"Essentials"}
                onClick={() => setCategory("Essentials")}
              >
                {"ESSENTIALS"}
              </a>
              <a href={"/lookbook.html"}>{"LOOKBOOK"}</a>
              <a href={"/about.html"}>{"ABOUT"}</a>
            </nav>
            <div className={"nav-actions"}>
              <button
                id={"searchToggle"}
                aria-label={"Search"}
                onClick={() => setSearchOpen((v) => !v)}
              >
                {"⌕"}
              </button>
              <button
                id={"accountToggle"}
                aria-label={"Account"}
                onClick={() => setPanel("account")}
              >
                {"♙"}
              </button>
              <button
                id={"cartToggle"}
                aria-label={"Cart"}
                onClick={() => setPanel("cart")}
              >
                {"BAG "}
                <span id={"cartCount"}>
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </button>
              <button
                id={"menuToggle"}
                className={"mobile-only"}
                onClick={() => setMenu((v) => !v)}
              >
                {"☰"}
              </button>
            </div>
          </header>
          <div
            id={"searchBar"}
            className={searchOpen ? "search-bar" : "search-bar hidden"}
          >
            <input
              id={"searchInput"}
              placeholder={"SEARCH THE COLLECTION..."}
              autoComplete={"off"}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              id={"closeSearch"}
              onClick={() => {
                setSearchOpen(false);
                setQuery("");
              }}
            >
              {"✕"}
            </button>
          </div>
          <main id={"home"}>
            <section className={"hero"}>
              <div className={"hero-image"}></div>
              <div className={"hero-shade"}></div>
              <div className={"hero-copy"}>
                <div className={"eyebrow"}>
                  {"EST. 2026   /   THE NEW UNIFORM"}
                </div>
                <h1>
                  {"THE ART OF"}
                  <br />
                  <em>{"BEING"}</em>
                  {" DIFFERENT."}
                </h1>
                <p>
                  {
                    "For those who refuse to blend in. Modern silhouettes. Unapologetic design."
                  }
                </p>
                <a href={"/shop.html"} className={"btn btn-light"}>
                  {"EXPLORE COLLECTION "}
                  <span>{"↗"}</span>
                </a>
              </div>
              <div className={"hero-bottom"}>
                <span>{"01 / 03 — THE NEW ERA"}</span>
                <span>{"SCROLL TO EXPLORE ↓"}</span>
              </div>
              <div className={"orbit"} aria-hidden={"true"}>
                {"NOIR • ATELIER • NOIR • ATELIER •"}
              </div>
            </section>
            <section className={"ticker"}>
              <div>
                {"DESIGNED TO DISRUPT "}
                <span>{"✳"}</span>
                {" MADE FOR THE MOMENT "}
                <span>{"✳"}</span>
                {" DESIGNED TO DISRUPT "}
                <span>{"✳"}</span>
                {" MADE FOR THE MOMENT "}
                <span>{"✳"}</span>
              </div>
            </section>
            <section className={"intro"}>
              <div>
                <div className={"eyebrow dark"}>{"01 / THE PHILOSOPHY"}</div>
                <h2>
                  {"NOT JUST CLOTHING."}
                  <br />
                  <i>{"A POINT OF VIEW."}</i>
                </h2>
              </div>
              <p>
                {
                  "Exceptional pieces for the everyday extraordinary. We blend contemporary cuts with timeless attitude, creating a wardrobe that speaks before you do."
                }
              </p>
            </section>
            <section id={"collection"} className={"collection"}>
              <div className={"section-heading"}>
                <div>
                  <div className={"eyebrow dark"}>{"02 / CURATED FOR YOU"}</div>
                  <h2>
                    {"THE "}
                    <i>{"COLLECTION."}</i>
                  </h2>
                </div>
                <span>{"OBJECTS OF DESIRE — 2026"}</span>
              </div>
              <div className={"filters"}>
                <div id={"categories"}>
                  <button
                    data-filter={"All"}
                    onClick={() => setCategory("All")}
                    className={category === "All" ? "active" : ""}
                  >
                    {"ALL PIECES"}
                  </button>
                  <button
                    data-filter={"Outerwear"}
                    onClick={() => setCategory("Outerwear")}
                    className={category === "Outerwear" ? "active" : ""}
                  >
                    {"OUTERWEAR"}
                  </button>
                  <button
                    data-filter={"Essentials"}
                    onClick={() => setCategory("Essentials")}
                    className={category === "Essentials" ? "active" : ""}
                  >
                    {"ESSENTIALS"}
                  </button>
                  <button
                    data-filter={"Tops"}
                    onClick={() => setCategory("Tops")}
                    className={category === "Tops" ? "active" : ""}
                  >
                    {"TOPS"}
                  </button>
                  <button
                    data-filter={"Bottoms"}
                    onClick={() => setCategory("Bottoms")}
                    className={category === "Bottoms" ? "active" : ""}
                  >
                    {"BOTTOMS"}
                  </button>
                  <button
                    data-filter={"Accessories"}
                    onClick={() => setCategory("Accessories")}
                    className={category === "Accessories" ? "active" : ""}
                  >
                    {"ACCESSORIES"}
                  </button>
                  <button
                    data-filter={"Footwear"}
                    onClick={() => setCategory("Footwear")}
                    className={category === "Footwear" ? "active" : ""}
                  >
                    {"FOOTWEAR"}
                  </button>
                </div>
                <select
                  id={"sort"}
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value={"featured"}>{"FEATURED"}</option>
                  <option value={"low"}>{"PRICE: LOW TO HIGH"}</option>
                  <option value={"high"}>{"PRICE: HIGH TO LOW"}</option>
                  <option value={"name"}>{"NAME: A—Z"}</option>
                </select>
              </div>
              <div id={"products"} className={"product-grid"}>
                <ProductGrid items={visible} home={home} open={openProduct} />
              </div>
            </section>
            <section className={"editorial"} id={"story"}>
              <div className={"editorial-img"}></div>
              <div className={"editorial-content"}>
                <div className={"eyebrow"}>{"03 / BEYOND THE ORDINARY"}</div>
                <h2>
                  {"WE DON'T"}
                  <br />
                  {"FOLLOW"}
                  <br />
                  <i>{"THE RULES."}</i>
                </h2>
                <p>
                  {
                    "Not made to fit in. Built for the bold, the restless, and the relentlessly original. Your style is your statement."
                  }
                </p>
                <a href={"#collection"} className={"btn btn-outline"}>
                  {"DISCOVER THE DROP ↗"}
                </a>
              </div>
            </section>
            <section className={"manifesto"}>
              <div className={"eyebrow dark"}>{"THE OFFMODE CODE"}</div>
              <h2>
                {"LESS NOISE."}
                <br />
                <i>{"MORE PRESENCE."}</i>
              </h2>
              <p>{"WEAR YOUR OWN STORY."}</p>
            </section>
            <section className={"newsletter"}>
              <div>
                <div className={"eyebrow"}>{"PRIVATE ACCESS"}</div>
                <h2>
                  {"BE FIRST."}
                  <br />
                  {"STAY DIFFERENT."}
                </h2>
              </div>
              <form
                id={"newsletterForm"}
                onSubmit={(e) => {
                  e.preventDefault();
                  e.currentTarget.reset();
                  notify("Thank you — demo only");
                }}
              >
                <label>{"GET EARLY ACCESS TO FUTURE DROPS"}</label>
                <div>
                  <input
                    type={"email"}
                    placeholder={"YOUR EMAIL ADDRESS"}
                    required
                  />
                  <button>{"JOIN THE LIST ↗"}</button>
                </div>
                <small id={"newsletterMsg"}>
                  {"NO SPAM. JUST GOOD DESIGN."}
                </small>
              </form>
            </section>
            <section className={"noir-spotlight"}>
              <div className={"spot-image"}>
                <img
                  src={
                    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=85"
                  }
                  alt={"Editorial fashion collection"}
                  loading={"lazy"}
                />
              </div>
              <div className={"spot-content"}>
                <div className={"eyebrow"}>{"04 / THE EDITORIAL"}</div>
                <h2>
                  {"STYLE IS"}
                  <br />
                  <em>{"AN ATTITUDE."}</em>
                </h2>
                <p>
                  {
                    "Built for the after-hours, the everyday, and everything in between. Discover pieces that are yours to define."
                  }
                </p>
                <a className={"btn btn-light"} href={"/lookbook.html"}>
                  {"EXPLORE THE LOOKBOOK ↗"}
                </a>
                <div className={"spot-index"}>{"OFFMODE / CAMPAIGN 2026"}</div>
              </div>
            </section>
            <section className={"noir-perks"} aria-label={"Store highlights"}>
              <div>
                <strong>{"CURATED DESIGN"}</strong>
                <p>{"Thoughtful silhouettes. Everyday confidence."}</p>
              </div>
              <div>
                <strong>{"THE COMPLETE EDIT"}</strong>
                <p>{"150 styles across six considered categories."}</p>
              </div>
              <div>
                <strong>{"INDEPENDENT SPIRIT"}</strong>
                <p>{"Wear your own story, on your own terms."}</p>
              </div>
            </section>
            <section className={"feature-panels"}>
              <a href={"/men.html"}>
                <span>{"01 / EDIT"}</span>
                <h2>{"THE MEN'S EDIT ↗"}</h2>
              </a>
              <a href={"/women.html"}>
                <span>{"02 / EDIT"}</span>
                <h2>{"THE WOMEN'S EDIT ↗"}</h2>
              </a>
              <a href={"/lookbook.html"}>
                <span>{"03 / EDIT"}</span>
                <h2>{"CAMPAIGN 26 ↗"}</h2>
              </a>
            </section>
            <section className={"intro"}>
              <div>
                <h2>{"CURATED PICKS."}</h2>
                <div id={"recommendations"}>
                  {products.slice(0, 4).map((p) => (
                    <button key={p.id} onClick={() => openProduct(p.id)}>
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </main>
          <footer>
            <div className={"footer-top"}>
              <div className={"footer-brand"}>
                {"OFFMODE"}
                <span>{"STUDIO"}</span>
              </div>
              <div>
                <b>{"EXPLORE"}</b>
                <a href={"#collection"}>{"Shop All"}</a>
                <a href={"#collection"}>{"New Arrivals"}</a>
                <a href={"/about.html"}>{"Our Story"}</a>
                <a href={"/journal.html"}>{"Journal"}</a>
                <a href={"/contact.html"}>{"Contact"}</a>
              </div>
              <div>
                <b>{"ASSISTANCE"}</b>
                <a href={"mailto:hello@noiratelier.example"}>{"Contact"}</a>
                <a href={"#collection"}>{"Shipping"}</a>
                <a href={"#collection"}>{"Returns"}</a>
              </div>
              <div>
                <b>{"FOLLOW THE MOVEMENT"}</b>
                <p>{"Independent design. Global perspective."}</p>
              </div>
            </div>
            <div className={"footer-bottom"}>
              <span>{"© 2026 OFFMODE. ALL RIGHTS RESERVED."}</span>
              <span>{"BUILT DIFFERENT. WORN DIFFERENT."}</span>
            </div>
          </footer>
          <div
            id={"overlay"}
            className={panel ? "overlay" : "overlay hidden"}
            onClick={() => setPanel(null)}
          ></div>
          <aside
            id={"drawer"}
            className={panel === "cart" ? "drawer open" : "drawer"}
          >
            <div className={"drawer-head"}>
              <h3>
                {"YOUR BAG "}
                <span id={"drawerCount"}>
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </h3>
              <button className={"close-drawer"} onClick={() => setPanel(null)}>
                {"✕"}
              </button>
            </div>
            <div id={"cartItems"} className={"drawer-body"}>
              {CartRows()}
            </div>
            <div className={"drawer-foot"}>
              <div className={"total-line"}>
                <span>{"SUBTOTAL"}</span>
                <strong id={"subtotal"}>{money(total)}</strong>
              </div>
              <small>
                {"Shipping calculated at checkout. Free above ₹12,000."}
              </small>
              <button
                id={"checkoutBtn"}
                className={"btn btn-black"}
                onClick={() => setPanel(user ? "checkout" : "account")}
              >
                {"PROCEED TO CHECKOUT ↗"}
              </button>
            </div>
          </aside>
          <div
            id={"modal"}
            className={panel && panel !== "cart" ? "modal" : "modal hidden"}
          >
            <button
              id={"closeModal"}
              className={"modal-close"}
              onClick={() => setPanel(null)}
            >
              {"✕"}
            </button>
            <div id={"modalBody"}>{ModalContent()}</div>
          </div>
          <div id={"toast"} className={message ? "toast show" : "toast"}>
            {message}
          </div>
        </>
      )}
    />
  );
}
