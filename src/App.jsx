
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProductListing from "./pages/ProductListing";
import ProductDetails from "./pages/ProductDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductListing />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="*" element={<ProductListing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
