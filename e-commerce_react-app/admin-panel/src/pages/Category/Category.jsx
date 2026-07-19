import { useState, useEffect, useMemo, useRef } from "react";
import DataTable from "react-data-table-component";
import api from "../../api/axios";
import Header from "../../components/Header/Header";
import "./Category.css";

function Category() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [categoryForm, setCategoryForm] = useState({
    name: "",
    description: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const fileInputRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchCategories = async () => {
    try {
      const response = await api.get("/api/categories");
      setCategories(response.data.categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await api.get("/api/products");
      setProducts(response.data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    const fetchData = () => {
      fetchCategories();
      fetchProducts();
    };

    fetchData();
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = {};
    products.forEach((product) => {
      const catId = product.category._id;
      if (catId) {
        counts[catId] = counts[catId] || 0;
        counts[catId] = counts[catId] + 1;
      }
    });

    return counts;
  }, [products]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCategoryForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCategoryForm((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const startEditCategory = (category) => {
    setEditingCategoryId(category._id);
    setCategoryForm({
      name: category.name,
      description: category.description,
      image: null,
    });

    const existingImage = category.image
      ? `${import.meta.env.VITE_BACKEND_BASEURL}/${category.image}`
      : null;

    setImagePreview(existingImage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingCategoryId(null);
    setCategoryForm({
      name: "",
      description: "",
      image: null,
    });
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAddCategory = async () => {
    const formData = new FormData();
    formData.append("name", categoryForm.name);
    formData.append("description", categoryForm.description);

    if (categoryForm.image) {
      formData.append("image", categoryForm.image);
    }

    await api.post("/api/categories", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    await fetchCategories();
  };

  const handleEditCategory = async () => {
    const formData = new FormData();
    formData.append("name", categoryForm.name);
    formData.append("description", categoryForm.description);

    if (categoryForm.image) {
      formData.append("image", categoryForm.image);
    }

    await api.put(`/api/categories/${editingCategoryId}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    await fetchCategories();
    await fetchProducts();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCategoryId) {
        await handleEditCategory();
      } else {
        await handleAddCategory();
      }
      cancelEdit();
    } catch (error) {
      console.error("Error saving category:", error);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    const categoryName =
      categories.find((c) => c._id === categoryId)?.name || "this category";

    if (!window.confirm(`Are you sure you want to delete "${categoryName}"?`))
      return;

    try {
      await api.delete(`/api/categories/${categoryId}`);
      await fetchCategories();
      if (editingCategoryId === categoryId) cancelEdit();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  const columns = [
    {
      name: "Image",
      cell: (row) =>
        row.image ? (
          <img
            src={`${import.meta.env.VITE_BACKEND_BASEURL}/${row.image}`}
            alt={row.name}
            className="table-thumbnail"
          />
        ) : (
          <div className="table-thumbnail-placeholder">No Image</div>
        ),
      width: "100px",
    },
    {
      name: "Category Name",
      selector: (row) => row.name,
      sortable: true,
      wrap: true,
      width: "200px",
    },
    {
      name: "Description",
      selector: (row) => row.description || "No description provided",
      sortable: true,
      wrap: true,
    },
    {
      name: "Products Connected",
      selector: (row) => categoryCounts[row._id] || 0,
      sortable: true,
      cell: (row) => {
        const count = categoryCounts[row._id] || 0;
        return (
          <span
            className={`count-badge ${count > 0 ? "active-count" : "empty-count"}`}
          >
            {count} {count === 1 ? "product" : "products"}
          </span>
        );
      },
      width: "180px",
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="table-actions">
          <button
            onClick={() => startEditCategory(row)}
            className="edit-btn"
            title="Edit Category"
          >
            Edit
          </button>
          <button
            onClick={() => handleDeleteCategory(row._id)}
            className="delete-btn"
            title="Delete Category"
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

  const filteredCategories = useMemo(() => {
    if (!searchTerm) return categories;
    const lowerSearch = searchTerm.toLowerCase();
    return categories.filter(
      (cat) =>
        cat.name?.toLowerCase().includes(lowerSearch) ||
        cat.description?.toLowerCase().includes(lowerSearch),
    );
  }, [categories, searchTerm]);

  return (
    <>
      <Header />
      <div className="admin-categories-container">
        <h1>Manage Categories</h1>

        <div className="admin-form-card">
          <h2>
            {editingCategoryId ? "Edit Category Info" : "Create New Category"}
          </h2>
          <form
            onSubmit={handleSubmit}
            className="add-category-form"
            encType="multipart/form-data"
          >
            <div className="form-main-layout">
              <div className="form-inputs-column">
                <div className="form-group">
                  <label>Category Name</label>
                  <input
                    type="text"
                    name="name"
                    value={categoryForm.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Winter Wear, Tech Gadgets"
                    required
                  />
                </div>
                {/* New Input Field for Category Description */}
                <div className="form-group">
                  <label>Category Description</label>
                  <input
                    type="text"
                    name="description"
                    value={categoryForm.description}
                    onChange={handleInputChange}
                    placeholder="e.g., Cozy jackets, sweaters, and winter accessories"
                  />
                </div>
              </div>

              <div className="form-image-column">
                <div className="form-group">
                  <label>Category Icon / Cover (Optional)</label>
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
                            setCategoryForm((prev) => ({
                              ...prev,
                              image: null,
                            }));
                            if (fileInputRef.current)
                              fileInputRef.current.value = "";
                          }}
                        >
                          ✕ Remove
                        </button>
                      </div>
                    ) : (
                      <div
                        className="upload-placeholder"
                        onClick={() => fileInputRef.current.click()}
                      >
                        <span className="upload-text">
                          Upload category image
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
              {!editingCategoryId ? (
                <button type="submit" className="add-btn">
                  Create Category
                </button>
              ) : (
                <>
                  <button type="submit" className="update-btn">
                    Update Category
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

        <div className="categories-list-card">
          <div className="catalog-header-row">
            <h2>Categories Directory ({filteredCategories.length})</h2>
            <div className="table-search-box">
              <input
                type="text"
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="table-search-input"
              />
            </div>
          </div>

          <div className="table-responsive">
            <DataTable
              columns={columns}
              data={filteredCategories}
              keyField="_id"
              pagination
              paginationPerPage={5}
              paginationRowsPerPageOptions={[5, 10, 15, 20]}
              noDataComponent={
                <div className="no-data-cell">No categories found</div>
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

export default Category;
