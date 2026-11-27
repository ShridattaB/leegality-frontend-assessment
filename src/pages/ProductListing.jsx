
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { getProducts, getCategories } from "../services/productService";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";

function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [selectedCategories, setSelectedCategories] = useState(
    searchParams.get("category")
      ? searchParams.get("category").split(",")
      : []
  );

  const [selectedBrands, setSelectedBrands] = useState(
    searchParams.get("brand")
      ? searchParams.get("brand").split(",")
      : []
  );

  const [minPrice, setMinPrice] = useState(
    searchParams.get("minPrice") || ""
  );

  const [maxPrice, setMaxPrice] = useState(
    searchParams.get("maxPrice") || ""
  );

  const [currentPage, setCurrentPage] = useState(
    Math.max(1, Number(searchParams.get("page")) || 1)
  );

  const productsPerPage = 12;

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [productData, categoryData] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);

      setProducts(productData.products);

      const uniqueBrands = [
        ...new Set(
          productData.products
            .map((product) => product.brand)
            .filter(Boolean)
        ),
      ];

      setBrands(uniqueBrands);
      setCategories(categoryData.map((category) => category.slug));
    } catch (err) {
      console.error(err);
      setError("Failed to fetch products. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    const params = new URLSearchParams();

    if (selectedCategories.length > 0) {
      params.set("category", selectedCategories.join(","));
    }

    if (selectedBrands.length > 0) {
      params.set("brand", selectedBrands.join(","));
    }

    if (minPrice) {
      params.set("minPrice", minPrice);
    }

    if (maxPrice) {
      params.set("maxPrice", maxPrice);
    }

    if (currentPage > 1) {
      params.set("page", String(currentPage));
    }

    setSearchParams(params, { replace: true });
  }, [
    selectedCategories,
    selectedBrands,
    minPrice,
    maxPrice,
    currentPage,
    setSearchParams,
  ]);

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    const brandMatch =
      selectedBrands.length === 0 ||
      selectedBrands.includes(product.brand);

    const minPriceMatch =
      minPrice === "" || product.price >= Number(minPrice);

    const maxPriceMatch =
      maxPrice === "" || product.price <= Number(maxPrice);

    return (
      categoryMatch &&
      brandMatch &&
      minPriceMatch &&
      maxPriceMatch
    );
  });

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    } else if (totalPages === 0 && currentPage !== 1) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * productsPerPage;

  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  if (loading) {
    return <div className="status-message">Loading products...</div>;
  }

  if (error) {
    return (
      <div className="status-message">
        <p>{error}</p>
        <button onClick={fetchData}>Retry</button>
      </div>
    );
  }

  return (
    <div className="listing-page">
      <Navbar
        onMenuClick={() => setSidebarOpen((previous) => !previous)}
      />

      <div className="listing-container">
        {sidebarOpen && (
          <Sidebar
            categories={categories}
            brands={brands}
            selectedCategories={selectedCategories}
            selectedBrands={selectedBrands}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onCategoryChange={(value) => {
              setSelectedCategories(value);
              setCurrentPage(1);
            }}
            onBrandChange={(value) => {
              setSelectedBrands(value);
              setCurrentPage(1);
            }}
            onMinPriceChange={(value) => {
              setMinPrice(value);
              setCurrentPage(1);
            }}
            onMaxPriceChange={(value) => {
              setMaxPrice(value);
              setCurrentPage(1);
            }}
          />
        )}

        <main className="products-section">
          <div className="products-heading">
            <h2>All Products</h2>
            <p>Showing {filteredProducts.length} products</p>
          </div>

          <ProductGrid products={paginatedProducts} />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </main>
      </div>
    </div>
  );
}

export default ProductListing;
