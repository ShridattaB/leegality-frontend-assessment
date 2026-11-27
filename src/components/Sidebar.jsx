
function Sidebar({
  categories,
  brands,
  selectedCategories,
  selectedBrands,
  minPrice,
  maxPrice,
  onCategoryChange,
  onBrandChange,
  onMinPriceChange,
  onMaxPriceChange,
}) {
  const handleCategoryChange = (category) => {
    const updatedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category];

    onCategoryChange(updatedCategories);
  };

  const handleBrandChange = (brand) => {
    const updatedBrands = selectedBrands.includes(brand)
      ? selectedBrands.filter((item) => item !== brand)
      : [...selectedBrands, brand];

    onBrandChange(updatedBrands);
  };

  const clearFilters = () => {
    onCategoryChange([]);
    onBrandChange([]);
    onMinPriceChange("");
    onMaxPriceChange("");
  };

  return (
    <aside className="sidebar">
      <h3>Filters</h3>

      <div className="filter-group">
        <h4>Categories</h4>

        <div className="checkbox-list">
          {categories.map((category) => (
            <label className="checkbox-item" key={category}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>Price Range</h4>

        <div className="price-inputs">
          <input
            type="number"
            min="0"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
          />

          <input
            type="number"
            min="0"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
          />
        </div>
      </div>

      <div className="filter-group">
        <h4>Brands</h4>

        <div className="checkbox-list">
          {brands.map((brand) => (
            <label className="checkbox-item" key={brand}>
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <button className="clear-button" onClick={clearFilters}>
        Clear Filters
      </button>
    </aside>
  );
}

export default Sidebar;
