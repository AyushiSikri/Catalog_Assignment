import { useState } from "react";
import DATA, { CATEGORIES, ICONS } from "../../data";
import ItemCard from "../ItemCard/ItemCard";
import "./HomePage.css";

export default function HomePage({ onSelectItem }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? DATA
      : DATA.filter((item) => item.category === activeFilter);

  const visibleCats =
    activeFilter === "All" ? CATEGORIES : [activeFilter];

  return (
    <div className="home">
      <div className="hero">
        <h1>
          Browse the
          <br />
          <em>Catalog</em>
        </h1>

        <p>
          Cars, bikes, phones, and computers — all in one place.
          Click any item to see its full specifications.
        </p>
      </div>

      <div className="tabs">
        {["All", ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            className={`tab ${
              activeFilter === cat ? "tabActive" : ""
            }`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat === "All" ? "All" : `${ICONS[cat]} ${cat}`}
          </button>
        ))}
      </div>

      {visibleCats.map((cat) => {
        const items = filtered.filter(
          (item) => item.category === cat
        );

        if (!items.length) return null;

        return (
          <section key={cat} className="section">
            <div className="sectionHeader">
              <span className="sectionTitle">
                {ICONS[cat]} {cat}
              </span>

              <span className="sectionBadge">
                {items.length} item
                {items.length > 1 ? "s" : ""}
              </span>
            </div>

            <div className="grid">
              {items.map((item) => (
                <ItemCard
                  key={item.itemname}
                  item={item}
                  onClick={onSelectItem}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}