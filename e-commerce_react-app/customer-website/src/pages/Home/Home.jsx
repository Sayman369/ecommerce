import { useEffect, useState } from "react";
import ProductsGrid from "./ProductsGrid";
import api from "../../api/axios";
import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      let url = `/api/products`;

      if (selectedCategory) {
        url += `?category=${selectedCategory}`;
      }
      const response = await api.get(url);

      setProducts(response.data.products);
    };

    fetchProducts();
  }, [selectedCategory]);

  useEffect(() => {
    const fetchCategories = async () => {
      const response = await api.get(`/api/categories`);

      setCategories(response.data.categories);
    };

    fetchCategories();
  }, []);

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  return (
    <>
      <title>Home</title>

      <div className="home-container">
        <div className="filter-container">
          <label htmlFor="category-select" className="filter-label">
            Filter by Category:
          </label>
          <select
            id="category-select"
            className="category-dropdown"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category._id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <ProductsGrid products={products} />
      </div>
    </>
  );
}

export default Home;
