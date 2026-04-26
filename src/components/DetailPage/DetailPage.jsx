import { ICONS } from "../../data";
import "./DetailPage.css";

const FALLBACK =
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop";

export default function DetailPage({ item, onBack }) {
  return (
    <div className="detail">
      <button className="backBtn" onClick={onBack}>
        ← Back to Catalog
      </button>

      <div className="layout">
        <div className="imgCol">
          <div className="imgWrapper">
            <img
              src={item.image}
              alt={item.itemname}
              onError={(e) => {
                e.target.src = FALLBACK;
              }}
            />
          </div>
        </div>

        <div className="infoCol">
          <span className="tag">
            {ICONS[item.category]} {item.category}
          </span>

          <h1 className="name">{item.itemname}</h1>

          <p className="specsLabel">Specifications</p>

          <div className="props">
            {item.itemprops.map((prop) => (
              <div key={prop.label} className="prop">
                <span className="propLabel">{prop.label}</span>
                <span className="propValue">{prop.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}