
import { useLocation, useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const location = useLocation();

  const openProductDetails = () => {
    navigate(`/product/${product.id}${location.search}`);
  };

  return (
    <div
      className="product-card"
      onClick={openProductDetails}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProductDetails();
        }
      }}
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-image"
      />

      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <p>Brand: {product.brand || "N/A"}</p>
        <p>Rating: {product.rating} ⭐</p>
      </div>
    </div>
  );
}

export default ProductCard;
