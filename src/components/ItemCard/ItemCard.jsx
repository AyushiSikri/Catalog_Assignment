import "./ItemCard.css";

const FALLBACK =
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop";

export default function ItemCard({ item, onClick }) {
  return (
    <div className="card" onClick={() => onClick(item)}>
      <div className="imgWrapperCard">
        <img
          src={item.image}
          alt={item.itemname}
          loading="lazy"
          onError={(e) => {
            e.target.src = FALLBACK;
          }}
        />
      </div>

      <div className="body">
        <p className="category">{item.category}</p>

        <h3 className="itemName">{item.itemname}</h3>

        <div className="divider"></div>

        <div className="props">
          {item.itemprops.slice(0, 2).map((prop) => (
            <div key={prop.label} className="prop">
              <span className="propLabel">{prop.label}</span>
              <span className="propVal">{prop.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}