
import React, { useEffect, useMemo, useState } from "react";
import {
  adminProductService,
  categoryService,
} from "../../services/apiService";
import "../../admin/CSS/AdminProducts.css";

const emptyForm = {
  name: "",
  description: "",
  sku: "",
  categoryId: "",
  price: "",
  mrp: "",
  stockQuantity: "",
  imageUrl: "",
  active: true,
  featured: false,
};

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [pageError, setPageError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // ------------------------------------
  // LOAD PRODUCTS AND CATEGORIES
  // ------------------------------------

  const loadData = async () => {
    try {
      setLoading(true);
      setPageError("");

      const [productResponse, categoryResponse] = await Promise.all([
        adminProductService.getAll(),
        categoryService.getAll(),
      ]);

      setProducts(Array.isArray(productResponse) ? productResponse : []);
      setCategories(Array.isArray(categoryResponse) ? categoryResponse : []);
    } catch (error) {
      console.error("Failed to load admin products:", error);
      setPageError(
        error.response?.data?.message ||
          "Unable to load products. Please check your admin login and backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ------------------------------------
  // NORMALIZED CATEGORY NAME
  // ------------------------------------

  const getCategoryName = (product) => {
    return (
      product.categoryName ||
      categories.find(
        (item) => Number(item.id) === Number(product.categoryId)
      )?.name ||
      "Uncategorized"
    );
  };

  // ------------------------------------
  // FILTER PRODUCTS
  // ------------------------------------

  const filteredProducts = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        (product.name || "").toLowerCase().includes(searchText) ||
        (product.sku || "").toLowerCase().includes(searchText);

      const matchesCategory =
        category === "All" || getCategoryName(product) === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category, categories]);

  // ------------------------------------
  // SUMMARY COUNTS
  // ------------------------------------

  const activeCount = products.filter((product) => product.active).length;

  const lowStockCount = products.filter(
    (product) =>
      Number(product.stockQuantity) > 0 &&
      Number(product.stockQuantity) <= 5
  ).length;

  const outOfStockCount = products.filter(
    (product) => Number(product.stockQuantity) === 0
  ).length;

  // ------------------------------------
  // OPEN ADD FORM
  // ------------------------------------

  const openAddForm = () => {
    setEditingProduct(null);
    setFormData({
      ...emptyForm,
      categoryId: categories.length ? String(categories[0].id) : "",
    });
    setFormError("");
    setShowForm(true);
  };

  // ------------------------------------
  // OPEN EDIT FORM
  // ------------------------------------

  const openEditForm = (product) => {
    setEditingProduct(product);

    setFormData({
      name: product.name || "",
      description: product.description || "",
      sku: product.sku || "",
      categoryId: String(product.categoryId || ""),
      price: String(product.price ?? ""),
      mrp: String(product.mrp ?? ""),
      stockQuantity: String(product.stockQuantity ?? ""),
      imageUrl: product.imageUrl || "",
      active: Boolean(product.active),
      featured: Boolean(product.featured),
    });

    setFormError("");
    setShowForm(true);
  };

  // ------------------------------------
  // CLOSE FORM
  // ------------------------------------

  const closeForm = () => {
    setShowForm(false);
    setEditingProduct(null);
    setFormError("");
  };

  // ------------------------------------
  // INPUT CHANGE
  // ------------------------------------

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ------------------------------------
  // FORM SUBMIT: CREATE / UPDATE
  // ------------------------------------

  const handleSubmit = async (event) => {
    event.preventDefault();

    setFormError("");
    setSuccessMessage("");

    const price = Number(formData.price);
    const mrp = Number(formData.mrp);
    const stockQuantity = Number(formData.stockQuantity);
    const categoryId = Number(formData.categoryId);

    if (
      !formData.name.trim() ||
      !formData.sku.trim() ||
      !formData.description.trim()
    ) {
      setFormError("Please complete all required product details.");
      return;
    }

    if (
      !Number.isFinite(price) ||
      !Number.isFinite(mrp) ||
      price <= 0 ||
      mrp <= 0 ||
      !Number.isInteger(stockQuantity) ||
      stockQuantity < 0
    ) {
      setFormError(
        "Enter valid selling price, MRP and stock quantity."
      );
      return;
    }

    if (mrp < price) {
      setFormError("MRP must be equal to or greater than selling price.");
      return;
    }

    if (!Number.isInteger(categoryId) || categoryId <= 0) {
      setFormError("Please select a valid category.");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      sku: formData.sku.trim(),
      price,
      mrp,
      stockQuantity,
      categoryId,
      imageUrl: formData.imageUrl.trim() || null,
      active: Boolean(formData.active),
      featured: Boolean(formData.featured),
    };

    try {
      setSaving(true);

      if (editingProduct) {
        await adminProductService.update(editingProduct.id, payload);
        setSuccessMessage("Product updated successfully.");
      } else {
        await adminProductService.create(payload);
        setSuccessMessage("Product added successfully.");
      }

      closeForm();
      await loadData();
    } catch (error) {
      console.error("Product save failed:", error);

      const responseMessage = error.response?.data?.message;

      setFormError(
        responseMessage ||
          "Unable to save product. Please check the entered details."
      );
    } finally {
      setSaving(false);
    }
  };

  // ------------------------------------
  // DELETE PRODUCT
  // ------------------------------------

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    setPageError("");
    setSuccessMessage("");

    try {
      await adminProductService.delete(id);
      setSuccessMessage("Product deleted successfully.");
      await loadData();
    } catch (error) {
      console.error("Product delete failed:", error);

      setPageError(
        error.response?.data?.message ||
          "Unable to delete product. Please try again."
      );
    }
  };

  // ------------------------------------
  // ACTIVATE / DEACTIVATE PRODUCT
  // ------------------------------------

  const handleStatusChange = async (product) => {
    try {
      setPageError("");
      setSuccessMessage("");

      await adminProductService.updateStatus(
        product.id,
        !product.active
      );

      setSuccessMessage(
        `Product ${product.active ? "deactivated" : "activated"} successfully.`
      );

      await loadData();
    } catch (error) {
      console.error("Product status update failed:", error);

      setPageError(
        error.response?.data?.message ||
          "Unable to update product status."
      );
    }
  };

  // ------------------------------------
  // FORMAT PRICE
  // ------------------------------------

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  // ------------------------------------
  // PAGE UI
  // ------------------------------------

  return (
    <div className="admin-products">
      {/* PAGE HEADING */}

      <div className="products-page-heading">
        <div>
          <span className="products-eyebrow">STORE CATALOGUE</span>
          <h1>Product Management</h1>
          <p>
            Manage your products, photos, prices and stock.
          </p>
        </div>

        <button
          type="button"
          className="add-product-btn"
          onClick={openAddForm}
          disabled={categories.length === 0}
        >
          + Add New Product
        </button>
      </div>

      {/* MESSAGES */}

      {pageError && (
        <p className="product-form-error">{pageError}</p>
      )}

      {successMessage && (
        <p className="product-success-message">{successMessage}</p>
      )}

      {/* SUMMARY CARDS */}

      <div className="product-summary-cards">
        <div className="product-summary-card">
          <span>Total Products</span>
          <h2>{products.length}</h2>
        </div>

        <div className="product-summary-card">
          <span>Active Products</span>
          <h2>{activeCount}</h2>
        </div>

        <div className="product-summary-card">
          <span>Low Stock</span>
          <h2>{lowStockCount}</h2>
        </div>

        <div className="product-summary-card">
          <span>Out of Stock</span>
          <h2>{outOfStockCount}</h2>
        </div>
      </div>

      {/* PRODUCT TABLE */}

      <div className="products-table-panel">
        <div className="products-toolbar">
          <div>
            <h3>All Products</h3>
            <p>Search and manage your product catalogue.</p>
          </div>

          <div className="products-filters">
            <input
              type="search"
              placeholder="Search name or SKU..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>

              {categories.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="products-table-wrapper">
          <table className="products-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="empty-products">
                    Loading products...
                  </td>
                </tr>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => {
                  const stock = Number(product.stockQuantity || 0);

                  return (
                    <tr key={product.id}>
                      <td>
                        <div className="product-table-info">
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              onError={(event) => {
                                event.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <div className="product-image-placeholder">
                              <span>IE</span>
                            </div>
                          )}

                          <div className="product-details-cell">
                            <strong className="product-name">
                              {product.name}
                            </strong>
                            <small>
                              {product.featured
                                ? "Featured Product"
                                : "Regular Product"}
                            </small>
                          </div>
                        </div>
                      </td>

                      <td>{product.sku}</td>

                      <td>{getCategoryName(product)}</td>

                      <td className="admin-product-price">
                        ₹{formatPrice(product.price)}
                      </td>

                      <td>
                        <span
                          className={`stock-label ${
                            stock === 0
                              ? "out"
                              : stock <= 5
                                ? "low"
                                : "available"
                          }`}
                        >
                          {stock}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`product-status ${
                            product.active ? "active" : "inactive"
                          }`}
                        >
                          {product.active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td>
                        <div className="product-action-buttons">
                          <button
                            type="button"
                            className="edit-product-btn"
                            onClick={() => openEditForm(product)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="edit-product-btn"
                            onClick={() => handleStatusChange(product)}
                          >
                            {product.active ? "Deactivate" : "Activate"}
                          </button>

                          <button
                            type="button"
                            className="delete-product-btn"
                            onClick={() => handleDelete(product.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="empty-products">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="products-table-footer">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}

      {showForm && (
        <div
          className="product-modal-overlay"
          onClick={closeForm}
        >
          <div
            className="product-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="product-modal-heading">
              <div>
                <span className="products-eyebrow">
                  PRODUCT CATALOGUE
                </span>

                <h2>
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>

                <p>
                  Enter product information, pricing, stock and image URL.
                </p>
              </div>

              <button
                type="button"
                className="close-product-modal"
                onClick={closeForm}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* BASIC INFORMATION */}

              <section className="product-form-section">
                <div className="product-form-section-heading">
                  <span className="product-form-step">01</span>
                  <div>
                    <h3>Basic Information</h3>
                    <p>Enter the main details of your product.</p>
                  </div>
                </div>

                <div className="product-form-grid">
                  <div className="product-form-group full-width">
                    <label>Product Name *</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Kirloskar Water Pump 1HP"
                      maxLength="150"
                      required
                    />
                  </div>

                  <div className="product-form-group full-width">
                    <label>Product Description *</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe product features, usage and benefits..."
                      rows="4"
                      maxLength="3000"
                      required
                    />
                  </div>

                  <div className="product-form-group">
                    <label>Category *</label>
                    <select
                      name="categoryId"
                      value={formData.categoryId}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Category</option>

                      {categories.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="product-form-group">
                    <label>SKU / Product Code *</label>
                    <input
                      name="sku"
                      value={formData.sku}
                      onChange={handleChange}
                      placeholder="e.g. WP-001"
                      maxLength="100"
                      required
                    />
                  </div>

                  <div className="product-form-group">
                    <label>Product Status</label>
                    <select
                      name="active"
                      value={String(formData.active)}
                      onChange={(event) =>
                        setFormData((previous) => ({
                          ...previous,
                          active: event.target.value === "true",
                        }))
                      }
                    >
                      <option value="true">Active</option>
                      <option value="false">Inactive</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* PRICING AND INVENTORY */}

              <section className="product-form-section">
                <div className="product-form-section-heading">
                  <span className="product-form-step">02</span>
                  <div>
                    <h3>Pricing & Inventory</h3>
                    <p>Set selling price and available stock.</p>
                  </div>
                </div>

                <div className="product-form-grid">
                  <div className="product-form-group">
                    <label>Selling Price (₹) *</label>
                    <input
                      type="number"
                      name="price"
                      min="0.01"
                      step="0.01"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="Enter selling price"
                      required
                    />
                  </div>

                  <div className="product-form-group">
                    <label>MRP (₹) *</label>
                    <input
                      type="number"
                      name="mrp"
                      min="0.01"
                      step="0.01"
                      value={formData.mrp}
                      onChange={handleChange}
                      placeholder="Enter MRP"
                      required
                    />
                  </div>

                  <div className="product-form-group">
                    <label>Available Stock *</label>
                    <input
                      type="number"
                      name="stockQuantity"
                      min="0"
                      step="1"
                      value={formData.stockQuantity}
                      onChange={handleChange}
                      placeholder="Enter quantity"
                      required
                    />
                  </div>

                  <div className="product-form-group">
                    <label>Discount</label>
                    <div className="product-discount-display">
                      {Number(formData.mrp) > Number(formData.price) &&
                      Number(formData.mrp) > 0
                        ? `${Math.round(
                            ((Number(formData.mrp) -
                              Number(formData.price)) /
                              Number(formData.mrp)) *
                              100
                          )}% OFF`
                        : "No discount"}
                    </div>
                  </div>
                </div>
              </section>

              {/* PRODUCT IMAGE URL */}

              <section className="product-form-section">
                <div className="product-form-section-heading">
                  <span className="product-form-step">03</span>
                  <div>
                    <h3>Product Photo</h3>
                    <p>
                      Enter an image URL. The backend currently stores one
                      image URL per product.
                    </p>
                  </div>
                </div>

                <div className="product-form-grid">
                  <div className="product-form-group full-width">
                    <label>Product Image URL</label>
                    <input
                      type="url"
                      name="imageUrl"
                      value={formData.imageUrl}
                      onChange={handleChange}
                      placeholder="https://example.com/product-image.jpg"
                      maxLength="1000"
                    />
                  </div>
                </div>

                {formData.imageUrl.trim() && (
                  <div className="product-image-preview-grid">
                    <div className="product-image-preview">
                      <img
                        src={formData.imageUrl}
                        alt="Product preview"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                      <span className="main-product-image-label">
                        MAIN PHOTO
                      </span>
                    </div>
                  </div>
                )}
              </section>

              {/* FEATURED PRODUCT */}

              <section className="product-form-section">
                <div className="product-form-section-heading">
                  <span className="product-form-step">04</span>
                  <div>
                    <h3>Store Display</h3>
                    <p>Choose whether to feature this product.</p>
                  </div>
                </div>

                <label className="product-featured-option">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(event) =>
                      setFormData((previous) => ({
                        ...previous,
                        featured: event.target.checked,
                      }))
                    }
                  />

                  <span>
                    <strong>Featured Product</strong>
                    <small>
                      Mark this product for special promotion on your store.
                    </small>
                  </span>
                </label>
              </section>

              {formError && (
                <p className="product-form-error">{formError}</p>
              )}

              <div className="product-modal-actions">
                <button
                  type="button"
                  className="cancel-product-btn"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-product-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingProduct
                      ? "Update Product"
                      : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;
