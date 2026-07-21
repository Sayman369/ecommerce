import { useState, useEffect, useMemo, useRef } from "react";
import DataTable from "react-data-table-component";
import api from "../../api/axios";
import Header from "../../components/Header/Header";
import "./Product.css";

function Product() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [editingProductId, setEditingProductId] = useState(null);
  const fileInputRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Reusable fetching logic
  const fetchProducts = async () => {
    try {
      const response = await api.get("/api/products");
      setProducts(response.data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get("/api/categories");
      setCategories(response.data.categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    const fetchData = () => {
      fetchProducts();
      fetchCategories();
    };

    fetchData();
  }, []);

  const handleInputChange = (e) => {
    let { name, value } = e.target;
    if (name === "stock" || name === "price") {
      value = Math.max(Number(value), 0);
    }
    setProductForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProductForm((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const startEditProduct = (product) => {
    setEditingProductId(product._id);
    console.log(product);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category._id,
      stock: product.stock,
      image: null,
    });

    const existingImage = product.image
      ? `${import.meta.env.VITE_BACKEND_BASEURL}/${product.image}`
      : null;

    setImagePreview(existingImage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingProductId(null);
    setProductForm({
      name: "",
      description: "",
      price: "",
      category: "",
      stock: "",
      image: null,
    });
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAddProduct = async () => {
    const formData = new FormData();
    formData.append("name", productForm.name);
    formData.append("description", productForm.description);
    formData.append("price", productForm.price);
    formData.append("category", productForm.category);
    formData.append("stock", productForm.stock);

    if (productForm.image) {
      formData.append("image", productForm.image);
    }

    await api.post("/api/products", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    await fetchProducts();
  };

  const handleEditProduct = async () => {
    const formData = new FormData();
    formData.append("name", productForm.name);
    formData.append("description", productForm.description);
    formData.append("price", productForm.price);
    formData.append("category", productForm.category);
    formData.append("stock", productForm.stock);

    if (productForm.image) {
      formData.append("image", productForm.image);
    }

    await api.put(`/api/products/${editingProductId}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    await fetchProducts();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProductId) {
        await handleEditProduct();
      } else {
        await handleAddProduct();
      }
      cancelEdit();
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      await api.delete(`/api/products/${productId}`);
      await fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const columns = [
    {
      name: "Image",
      cell: (row) => (
        <img
          src={`${import.meta.env.VITE_BACKEND_BASEURL}/${row.image}`}
          alt={row.name}
          className="table-thumbnail"
        />
      ),
      width: "80px",
    },
    {
      name: "Product Name",
      selector: (row) => row.name,
      sortable: true,
      wrap: true,
    },
    {
      name: "Category",
      selector: (row) => row.category?.name || "Uncategorized",
      sortable: true,
      sortFunction: (rowA, rowB) => {
        const a = rowA.category?.name;
        const b = rowB.category?.name;
        return a.localeCompare(b);
      },
    },
    {
      name: "Price",
      selector: (row) => Number(row.price),
      sortable: true,
      cell: (row) => <span>EGP {Number(row.price).toFixed(2)}</span>,
    },
    {
      name: "Stock",
      selector: (row) => Number(row.stock),
      sortable: true,
      cell: (row) => (
        <span className={`stock-badge ${row.stock <= 5 ? "low-stock" : ""}`}>
          {row.stock} left
        </span>
      ),
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="table-actions">
          <button
            onClick={() => startEditProduct(row)}
            className="edit-btn"
            title="Edit Product"
          >
            Edit
          </button>
          <button
            onClick={() => handleDeleteProduct(row._id)}
            className="delete-btn"
            title="Delete Product"
          >
            Delete
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      width: "160px",
    },
  ];

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    const lowerSearch = searchTerm.toLowerCase();
    return products.filter((product) => {
      const nameMatch = product.name?.toLowerCase().includes(lowerSearch);
      const categoryMatch = product.category.name
        ?.toLowerCase()
        .includes(lowerSearch);
      return nameMatch || categoryMatch;
    });
  }, [products, searchTerm]);

  return (
    <>
      <Header />
      <div className="admin-products-container">
        <h1>Manage Products</h1>

        <div className="admin-form-card">
          <h2>{editingProductId ? "Edit Product Info" : "Add New Product"}</h2>
          <form
            onSubmit={handleSubmit}
            className="add-product-form"
            encType="multipart/form-data"
          >
            <div className="form-main-layout">
              <div className="form-inputs-column">
                <div className="form-grid">
                  <div className="form-group">
                    <label>Product Name</label>
                    <input
                      type="text"
                      name="name"
                      value={productForm.name}
                      onChange={handleInputChange}
                      placeholder="Atomic Habits"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Price (EGP)</label>
                    <input
                      type="text"
                      name="price"
                      min="0"
                      value={productForm.price}
                      onChange={handleInputChange}
                      placeholder="990"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select
                      name="category"
                      value={productForm.category}
                      onChange={handleInputChange}
                      required
                      className="category-select"
                    >
                      <option value="" disabled>
                        Select a category
                      </option>
                      {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Stock Quantity</label>
                    <input
                      type="text"
                      name="stock"
                      min="0"
                      value={productForm.stock}
                      onChange={handleInputChange}
                      placeholder="50"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Product Description</label>
                  <input
                    type="text"
                    name="description"
                    value={productForm.description}
                    onChange={handleInputChange}
                    placeholder="Nice materials with premium quality"
                    required
                  />
                </div>
              </div>

              <div className="form-image-column">
                <div className="form-group">
                  <label>Product Image</label>
                  <div className="image-uploader-box">
                    {imagePreview ? (
                      <div className="preview-container">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="image-form-preview"
                        />
                        <button
                          type="button"
                          className="remove-preview-btn"
                          onClick={() => {
                            setImagePreview(null);
                            setProductForm((prev) => ({
                              ...prev,
                              image: null,
                            }));
                            if (fileInputRef.current)
                              fileInputRef.current.value = "";
                          }}
                        >
                          ✕ Remove Image
                        </button>
                      </div>
                    ) : (
                      <div
                        className="upload-placeholder"
                        onClick={() => fileInputRef.current.click()}
                      >
                        <span className="upload-text">
                          Click to upload product image
                        </span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                      className="hidden-file-input"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-actions-row">
              {!editingProductId ? (
                <button type="submit" className="add-btn">
                  Add Product
                </button>
              ) : (
                <>
                  <button type="submit" className="update-btn">
                    Update Product
                  </button>
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="cancel-edit-btn"
                  >
                    Cancel Editing
                  </button>
                </>
              )}
            </div>
          </form>
        </div>

        <div className="products-list-card">
          <div className="catalog-header-row">
            <h2>Products Catalog ({filteredProducts.length})</h2>
            <div className="table-search-box">
              <input
                type="text"
                placeholder="Search products or categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="table-search-input"
              />
            </div>
          </div>

          <div className="table-responsive">
            <DataTable
              columns={columns}
              data={filteredProducts}
              keyField="_id"
              pagination
              paginationPerPage={5}
              paginationRowsPerPageOptions={[5, 10, 15, 20]}
              noDataComponent={
                <div className="no-data-cell">No products found</div>
              }
              highlightOnHover
              pointerOnHover
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Product;
