
function Navbar({ onMenuClick }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <button
          className="menu-button"
          onClick={onMenuClick}
          aria-label="Toggle filters"
          aria-expanded={undefined}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <h2>Leegality Store</h2>

        <span className="navbar-label">Products</span>
      </div>
    </header>
  );
}

export default Navbar;
