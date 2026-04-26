import "./Navbar.css";

export default function Navbar({
  onLogoClick,
  itemCount,
  catCount,
}) {
  return (
    <nav className="navbar">
      <div className="logo" onClick={onLogoClick}>
        Catalog<span>X</span>
      </div>

      <span className="count">
        {itemCount} items · {catCount} categories
      </span>
    </nav>
  );
}