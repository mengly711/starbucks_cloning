import { useState } from "react";

const img = (seed) => `https://picsum.photos/seed/${seed}/300/300`;

const CATEGORIES = [
  {
    id: "latest", title: "The Latest",
    items: [
      { name: "Lavender Oatmilk Latte", image: img("lavender-latte") },
      { name: "Spiced Pineapple Refresher", image: img("pineapple-refresh") },
      { name: "Brown Sugar Oatmilk Shaken Espresso", image: img("brown-sugar") },
      { name: "Iced Caramel Macchiato", image: img("caramel-mac") },
      { name: "Strawberry Açaí Refresher", image: img("strawberry-acai") },
      { name: "Mango Dragonfruit Refresher", image: img("mango-dragon") },
    ],
  },
  {
    id: "trending", title: "Trending",
    items: [
      { name: "Pink Energy Drink", image: img("pink-energy") },
      { name: "Mango Strawberry Lemonade Energy Refresher", image: img("mango-straw") },
      { name: "Iced Ube Coconut Cream Shaken Espresso", image: img("ube-coconut") },
      { name: "Pink Cannon Ball Drink", image: img("pink-cannon") },
      { name: "Iced Brown Sugar Shaken Espresso", image: img("brown-sugar-iced") },
      { name: "Vanilla Sweet Cream Cold Brew", image: img("vanilla-cold") },
    ],
  },
  {
    id: "energy", title: "Energy Refreshers",
    items: [
      { name: "Mango Dragonfruit Refresher", image: img("mango-df") },
      { name: "Strawberry Açaí Refresher", image: img("straw-ac") },
      { name: "Paradise Drink", image: img("paradise-drink") },
      { name: "Dragon Drink", image: img("dragon-drink") },
      { name: "Star Drink", image: img("star-drink") },
      { name: "Pink Drink", image: img("pink-drink") },
    ],
  },
  {
    id: "drinks", title: "Drinks",
    items: [
      { name: "Caffè Americano", image: img("americano") },
      { name: "Caffè Latte", image: img("latte") },
      { name: "Cappuccino", image: img("cappuccino") },
      { name: "Flat White", image: img("flat-white") },
      { name: "Iced Shaken Espresso", image: img("iced-espresso") },
      { name: "Cold Brew Coffee", image: img("cold-brew-1") },
    ],
  },
  {
    id: "protein", title: "Protein Beverages",
    items: [
      { name: "Chocolate Protein Shake", image: img("choc-protein") },
      { name: "Vanilla Protein Blend", image: img("vanilla-protein") },
      { name: "Cold Brew Protein", image: img("cold-brew-protein") },
    ],
  },
  {
    id: "hot-coffee", title: "Hot Coffee",
    items: [
      { name: "Pike Place® Roast", image: img("pike-place") },
      { name: "Caffè Misto", image: img("caffe-misto") },
      { name: "Pumpkin Spice Latte", image: img("psl") },
      { name: "Peppermint Mocha", image: img("peppermint-mocha") },
      { name: "Caramel Macchiato", image: img("caramel-mac-hot") },
      { name: "White Chocolate Mocha", image: img("white-mocha") },
    ],
  },
  {
    id: "cold-coffee", title: "Cold Coffee",
    items: [
      { name: "Cold Brew Coffee", image: img("cold-brew-2") },
      { name: "Iced Coffee", image: img("iced-coffee") },
      { name: "Iced Caramel Macchiato", image: img("iced-car-mac") },
      { name: "Nitro Cold Brew", image: img("nitro") },
      { name: "Iced Matcha Latte", image: img("iced-matcha") },
      { name: "Iced Flat White", image: img("iced-flat") },
    ],
  },
  {
    id: "matcha", title: "Matcha",
    items: [
      { name: "Matcha Latte", image: img("matcha-hot") },
      { name: "Iced Matcha Latte", image: img("matcha-iced") },
      { name: "Matcha Lemonade", image: img("matcha-lem") },
      { name: "Matcha Oatmilk Latte", image: img("matcha-oat") },
    ],
  },
  {
    id: "hot-tea", title: "Hot Tea",
    items: [
      { name: "Chai Tea Latte", image: img("chai-hot") },
      { name: "Royal English Breakfast", image: img("english-tea") },
      { name: "Emperor's Clouds & Mist® Green Tea", image: img("green-tea-hot") },
      { name: "Mint Majesty™ Herbal Tea", image: img("mint-tea") },
    ],
  },
  {
    id: "cold-tea", title: "Cold Tea",
    items: [
      { name: "Iced Chai Tea Latte", image: img("iced-chai") },
      { name: "Iced Green Tea Lemonade", image: img("green-lem") },
      { name: "Iced Black Tea Lemonade", image: img("black-lem") },
      { name: "Iced Passion Tango® Tea", image: img("passion-tea") },
    ],
  },
  {
    id: "refreshers", title: "Refreshers",
    items: [
      { name: "Strawberry Açaí Lemonade", image: img("straw-lem") },
      { name: "Mango Dragonfruit Lemonade", image: img("mango-lem") },
      { name: "Kiwi Starfruit Refresher", image: img("kiwi-star") },
      { name: "Pineapple Passionfruit Refresher", image: img("pine-passion") },
    ],
  },
  {
    id: "frappuccino", title: "Frappuccino® Blended Beverage",
    items: [
      { name: "Caramel Frappuccino®", image: img("caramel-frap") },
      { name: "Java Chip Frappuccino®", image: img("java-chip") },
      { name: "Vanilla Bean Frappuccino®", image: img("vanilla-bean-frap") },
      { name: "Mocha Frappuccino®", image: img("mocha-frap") },
      { name: "Strawberry Frappuccino®", image: img("straw-frap") },
      { name: "Green Tea Frappuccino®", image: img("gt-frap") },
    ],
  },
  {
    id: "more-drinks", title: "Hot Chocolate, Lemonade & More",
    items: [
      { name: "Hot Chocolate", image: img("hot-choc") },
      { name: "Starbucks® Lemonade", image: img("lemonade") },
      { name: "Mint Lemonade", image: img("mint-lem") },
      { name: "Steamed Apple Juice", image: img("apple-juice") },
    ],
  },
  {
    id: "bottled", title: "Bottled Beverages",
    items: [
      { name: "Starbucks Cold Brew Bottle", image: img("bottle-coldbrew") },
      { name: "Frappuccino® Bottle", image: img("bottle-frap") },
      { name: "Doubleshot Energy", image: img("doubleshot") },
      { name: "Sparkling Water", image: img("sparkling") },
    ],
  },
  {
    id: "breakfast", title: "Breakfast",
    items: [
      { name: "Bacon, Gouda & Egg Sandwich", image: img("bacon-gouda") },
      { name: "Spinach, Feta & Egg Wrap", image: img("spinach-feta") },
      { name: "Impossible™ Breakfast Sandwich", image: img("impossible-bfast") },
      { name: "Avocado Spread & Egg White Wrap", image: img("avocado-wrap") },
    ],
  },
  {
    id: "bakery", title: "Bakery",
    items: [
      { name: "Butter Croissant", image: img("croissant") },
      { name: "Blueberry Muffin", image: img("blueberry-muffin") },
      { name: "Banana Nut Bread", image: img("banana-bread") },
      { name: "Cheese Danish", image: img("cheese-danish") },
      { name: "Everything Bagel", image: img("bagel") },
    ],
  },
  {
    id: "treats", title: "Treats",
    items: [
      { name: "Birthday Cake Pop", image: img("birthday-pop") },
      { name: "Chocolate Cake Pop", image: img("choc-pop") },
      { name: "Marshmallow Dream Bar", image: img("marshmallow-bar") },
      { name: "Madeleines", image: img("madeleines") },
    ],
  },
  {
    id: "lunch", title: "Lunch",
    items: [
      { name: "Turkey & Swiss Sandwich", image: img("turkey-swiss") },
      { name: "Tomato & Mozzarella Panini", image: img("tom-mozz") },
      { name: "Caesar Salad with Chicken", image: img("caesar-salad") },
      { name: "Bento Box: Cheese & Crackers", image: img("bento-box") },
    ],
  },
  {
    id: "lite", title: "Lite Bites",
    items: [
      { name: "Fruit & Cheese Protein Box", image: img("fruit-cheese") },
      { name: "PB&J Snack Box", image: img("pbj-box") },
      { name: "Chicken & Hummus Protein Box", image: img("chick-hummus") },
    ],
  },
  {
    id: "at-home", title: "At Home Coffee",
    items: [
      { name: "Pike Place® Roast K-Cup®", image: img("kcup-pike") },
      { name: "Breakfast Blend Ground Coffee", image: img("breakfast-blend") },
      { name: "Espresso Roast Ground Coffee", image: img("espresso-roast") },
      { name: "Veranda Blend® Blonde Roast", image: img("veranda") },
    ],
  },
  {
    id: "whole-bean", title: "Whole Bean",
    items: [
      { name: "Starbucks® Sumatra", image: img("sumatra") },
      { name: "Starbucks® Ethiopia", image: img("ethiopia") },
      { name: "Starbucks® Colombia", image: img("colombia") },
      { name: "Starbucks® Kenya", image: img("kenya") },
    ],
  },
  {
    id: "via", title: "Starbucks VIA® Instant",
    items: [
      { name: "VIA® Pike Place® Roast", image: img("via-pike") },
      { name: "VIA® Vanilla Flavored Latte", image: img("via-vanilla") },
      { name: "VIA® Caramel Latte", image: img("via-caramel") },
    ],
  },
];

const NAV = [
  { label: null, items: ["latest", "trending", "energy"] },
  { label: "Drinks", items: ["drinks", "protein", "hot-coffee", "cold-coffee", "matcha", "hot-tea", "cold-tea", "refreshers", "frappuccino", "more-drinks", "bottled"] },
  { label: "Food", items: ["breakfast", "bakery", "treats", "lunch", "lite"] },
  { label: "At Home Coffee", items: ["at-home", "whole-bean", "via"] },
];

export default function StarbucksMenu() {
  const [active, setActive] = useState("trending");
  const [cart, setCart] = useState([]);
  const [hovered, setHovered] = useState(null);

  const current = CATEGORIES.find((c) => c.id === active);

  const groupOf = (id) => {
    for (const g of NAV) if (g.items?.includes(id)) return g.label;
    return null;
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#fff", fontFamily: "'Helvetica Neue', Arial, sans-serif", color: "#1a1a1a" }}>

      {/* ── SIDEBAR ── */}
      <aside className="ml-24 " style={{
        width: 220,
        flexShrink: 0,
        padding: "28px 20px 40px",
        borderRight: "1px solid #ebebeb",
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto",
        background: "#fff",
      }}>

        {NAV.map((group, gi) => (
          <div key={gi}>
            {group.label && (
              <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1a1a", marginTop: 20, marginBottom: 4 }}>
                {group.label}
              </div>
            )}
            {group.items?.map((id) => {
              const cat = CATEGORIES.find((c) => c.id === id);
              if (!cat) return null;
              const isActive = active === id;
              const isTopLevel = !group.label;
              return (
                <button key={id} onClick={() => setActive(id)}
                  style={{
                    display: "block", width: "100%", textAlign: "left",
                    background: "none", border: "none", cursor: "pointer",
                    padding: "5px 0",
                    fontSize: isTopLevel ? 15 : 14,
                    fontWeight: isTopLevel ? 700 : 400,
                    color: isActive ? "#00704A" : "#1a1a1a",
                    fontFamily: "inherit",
                    transition: "color 0.12s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = "#00704A"; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = "#1a1a1a"; }}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        ))}

      </aside>

      {/* ── MAIN ── */}
      <main style={{ flex: 1, padding: "32px 48px 60px", maxWidth: 1100 }}>
        {/* Breadcrumb */}
        <div style={{ fontSize: 13, color: "#555", marginBottom: 14 }}>
          Menu
          {groupOf(active) && (
            <><span style={{ margin: "0 5px", color: "#bbb" }}>/</span>{groupOf(active)}</>
          )}
          <span style={{ margin: "0 5px", color: "#bbb" }}>/</span>
          <strong style={{ color: "#1a1a1a" }}>{current.title}</strong>
        </div>

        {/* Title */}
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: "0 0 40px", letterSpacing: "-0.5px" }}>
          {current.title}
        </h1>

        {/* Circular item grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "36px 20px",
        }}>
          {current.items.map((item, i) => {
            const key = `${active}-${i}`;
            const isHov = hovered === key;
            return (
              <div
                key={i}
                onClick={() => setCart(c => [...c, item.name])}
                onMouseEnter={() => setHovered(key)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}
              >
                {/* Circle */}
                <div style={{
                  width: 150, height: 150,
                  borderRadius: "50%",
                  background: "#1e3932",
                  overflow: "hidden",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  transform: isHov ? "scale(1.05)" : "scale(1)",
                  boxShadow: isHov ? "0 8px 20px rgba(0,0,0,0.15)" : "none",
                  flexShrink: 0,
                }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "100%", height: "100%",
                      objectFit: "cover",
                      filter: "brightness(0.78) saturate(1.05)",
                    }}
                  />
                </div>

                {/* Name */}
                <p style={{
                  margin: 0,
                  fontSize: 14,
                  fontWeight: 500,
                  lineHeight: 1.35,
                  textAlign: "center",
                  maxWidth: 150,
                  color: isHov ? "#00704A" : "#1a1a1a",
                  transition: "color 0.15s",
                }}>
                  {item.name}
                </p>
              </div>
            );
          })}
        </div>
      </main>

      {/* ── CART TOAST ── */}
      {cart.length > 0 && (
        <div style={{
          position: "fixed", bottom: 24, right: 24,
          background: "#1e3932", color: "#fff",
          borderRadius: 8, padding: "12px 18px",
          fontSize: 13, fontWeight: 500,
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          display: "flex", alignItems: "center", gap: 10,
          zIndex: 99,
        }}>
          <span> {cart.length} item{cart.length > 1 ? "s" : ""} in bag</span>
          <button onClick={() => setCart([])} style={{
            background: "rgba(255,255,255,0.2)", border: "none",
            borderRadius: 4, color: "#fff", padding: "2px 8px",
            cursor: "pointer", fontSize: 11, fontFamily: "inherit",
          }}>Clear</button>
        </div>
      )}
    </div>
  );
}