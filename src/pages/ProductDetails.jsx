
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import { getProductById } from "../services/productService";
import Navbar from "../components/Navbar";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(Number(id));
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleBack = () => {
    navigate({
      pathname: "/",
      search: location.search,
    });
  };

  if (loading) {
    return <div className="status-message">Loading product details...</div>;
  }

  if (error || !product) {
    return (
      <div className="status-message">
        <p>{error || "Product not found."}</p>
        <button onClick={handleBack}>Back to Products</button>
      </div>
    );
  }

  return (
    <div className="details-page">
      <Navbar />

      <div className="details-container">
        <button className="back-button" onClick={handleBack}>
          ← Back to Products
        </button>

        <div className="details-card">
          <div className="details-image-section">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="details-image"
            />
          </div>

          <div className="details-info">
            <h1>{product.title}</h1>

            <p className="details-price">
              ${product.price.toFixed(2)}
            </p>

            <p className="details-rating">
              Rating: {product.rating} ⭐
            </p>

            <div className="details-divider" />

            <p>
              <strong>Brand:</strong> {product.brand || "N/A"}
            </p>

            <p>
              <strong>Category:</strong> {product.category}
            </p>

            <div className="details-divider" />

            <h3>Description</h3>

            <p className="details-description">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
