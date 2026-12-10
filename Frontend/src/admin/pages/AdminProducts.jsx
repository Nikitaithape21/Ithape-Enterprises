
import React, { useMemo, useState } from "react";
import "../../admin/CSS/AdminProducts.css";

const categories = [
  "Water Pumps",
  "Paints",
  "Plumbing",
  "Electronics",
  "Agriculture",
];

const categorySpecifications = {
  "Water Pumps": ["Horsepower (HP)", "Voltage", "Phase", "Motor Type"],
  Paints: ["Color", "Finish", "Volume", "Coverage"],
  Plumbing: ["Material", "Diameter", "Length", "Pressure Rating"],
  Electronics: ["Wattage", "Voltage", "Material", "Model Number"],
  Agriculture: ["Machine Type", "Capacity", "Power", "Model Number"],
};

const initialProducts = [
  {
    id: 1,
    name: "Kirloskar Water Pump 1HP",
    sku: "WP-001",
    category: "Water Pumps",
    brand: "Kirloskar",
    description: "1 HP water pump for domestic and agricultural use.",
    price: 4500,
    mrp: 5000,
    stock: 25,
    status: "Active",
    images: [],
    weight: "8 kg",
    warranty: "1 Year",
    featured: true,
    specifications: {
      "Horsepower (HP)": "1 HP",
      Voltage: "220 V",
      Phase: "Single Phase",
      "Motor Type": "Electric",
    },
  },
  {
    id: 2,
    name: "Asian Paints Royale 20L",
    sku: "AP-002",
    category: "Paints",
    brand: "Asian Paints",
    description: "Premium interior wall paint.",
    price: 3200,
    mrp: 3500,
    stock: 18,
    status: "Active",
    images: [],
    weight: "20 L",
    warranty: "",
    featured: false,
    specifications: {
      Color: "White",
      Finish: "Smooth",
      Volume: "20 L",
      Coverage: "High",
    },
  },
  {
    id: 3,
    name: "PVC Agriculture Pipe",
    sku: "PP-003",
    category: "Plumbing",
    brand: "Generic",
    description: "Durable PVC pipe for agricultural water supply.",
    price: 850,
    mrp: 950,
    stock: 4,
    status: "Active",
    images: [],
    weight: "5 kg",
    warranty: "",
    featured: false,
    specifications: {
      Material: "PVC",
      Diameter: "2 inch",
      Length: "3 m",
      "Pressure Rating": "Standard",
    },
  },
  {
    id: 4,
    name: "Electric Water Motor",
    sku: "EM-004",
    category: "Electronics",
    brand: "Generic",
    description: "Electric motor for water pumping applications.",
    price: 5800,
    mrp: 6200,
    stock: 0,
    status: "Inactive",
    images: [],
    weight: "12 kg",
    warranty: "1 Year",
    featured: false,
    specifications: {
      Wattage: "750 W",
      Voltage: "220 V",
      Material: "Metal",
      "Model Number": "EM-004",
    },
  },
  {
    id: 5,
    name: "Agriculture Cutter Machine",
    sku: "AG-005",
    category: "Agriculture",
    brand: "Generic",
    description: "Agricultural cutting machine.",
    price: 8900,
    mrp: 9500,
    stock: 12,
    status: "Active",
    images: [],
    weight: "25 kg",
    warranty: "6 Months",
    featured: true,
    specifications: {
      "Machine Type": "Cutter",
      Capacity: "Standard",
      Power: "Electric",
      "Model Number": "AG-005",
    },
  },
];

const emptyForm = {
  name: "",
  description: "",
  sku: "",
  category: "Water Pumps",
  brand: "",
  price: "",
  mrp: "",
  stock: "",
  status: "Active",
  images: [],
  weight: "",
  warranty: "",
  featured: false,
  specifications: {},
};

function AdminProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [imageError, setImageError] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.sku.toLowerCase().includes(searchText) ||
        (product.brand || "").toLowerCase().includes(searchText);

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const lowStockCount = products.filter(
    (product) => product.stock > 0 && product.stock <= 5
  ).length;

  const outOfStockCount = products.filter(
    (product) => product.stock === 0
  ).length;

  const openAddForm = () => {
    setEditingProduct(null);
    setFormData({ ...emptyForm, specifications: {}, images: [] });
    setFormError("");
    setImageError("");
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingProduct(product);

    setFormData({
      ...emptyForm,
      ...product,
      specifications: { ...product.specifications },
      images: [...(product.images || [])],
      price: String(product.price),
      mrp: String(product.mrp || ""),
      stock: String(product.stock),
    });

    setFormError("");
    setImageError("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingProduct(null);
    setFormError("");
    setImageError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleCategoryChange = (event) => {
    const newCategory = event.target.value;

    setFormData((previous) => ({
      ...previous,
      category: newCategory,
      specifications: {},
    }));
  };

  const handleSpecificationChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      specifications: {
        ...previous.specifications,
        [name]: value,
      },
    }));
  };

  const handleImageUpload = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    setImageError("");

    const remainingSlots = 6 - formData.images.length;

    if (remainingSlots <= 0) {
      setImageError("You can upload a maximum of 6 images.");
      event.target.value = "";
      return;
    }

    const validFiles = selectedFiles.filter((file) =>
      file.type.startsWith("image/")
    );

    if (validFiles.length !== selectedFiles.length) {
      setImageError("Please select only image files.");
    }

    const filesToAdd = validFiles.slice(0, remainingSlots);

    if (filesToAdd.length < validFiles.length) {
      setImageError("Maximum 6 images are allowed.");
    }

    const oversizedFile = filesToAdd.find(
      (file) => file.size > 5 * 1024 * 1024
    );

    if (oversizedFile) {
      setImageError("Each image must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    const newImages = filesToAdd.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setFormData((previous) => ({
      ...previous,
      images: [...previous.images, ...newImages],
    }));

    event.target.value = "";
  };

  const removeImage = (index) => {
    const imageToRemove = formData.images[index];

    if (imageToRemove?.file && imageToRemove.preview) {
      URL.revokeObjectURL(imageToRemove.preview);
    }

    setFormData((previous) => ({
      ...previous,
      images: previous.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setFormError("");
    setImageError("");

    const price = Number(formData.price);
    const mrp = Number(formData.mrp || formData.price);
    const stock = Number(formData.stock);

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
      !Number.isInteger(stock) ||
      price <= 0 ||
      mrp < price ||
      stock < 0
    ) {
      setFormError(
        "Check your price, MRP and stock. MRP must be equal to or greater than selling price."
      );
      return;
    }

    const updatedProduct = {
      ...formData,
      name: formData.name.trim(),
      sku: formData.sku.trim(),
      brand: formData.brand.trim(),
      description: formData.description.trim(),
      price,
      mrp,
      stock,
      specifications: { ...formData.specifications },
    };

    if (editingProduct) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingProduct.id
            ? { ...product, ...updatedProduct }
            : product
        )
      );
    } else {
      setProducts((previous) => [
        {
          id: Date.now(),
          ...updatedProduct,
        },
        ...previous,
      ]);
    }

    closeForm();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmed) {
      setProducts((previous) =>
        previous.filter((product) => product.id !== id)
      );
    }
  };

  const formatPrice = (price) =>
    Number(price).toLocaleString("en-IN");

  return (
    <div className="admin-products">
      {/* PAGE HEADING */}

      <div className="products-page-heading">
        <div>
          <span className="products-eyebrow">STORE CATALOGUE</span>
          <h1>Product Management</h1>
          <p>
            Manage your products, photos, prices, stock and specifications.
          </p>
        </div>

        <button
          type="button"
          className="add-product-btn"
          onClick={openAddForm}
        >
          + Add New Product
        </button>
      </div>

      {/* SUMMARY CARDS */}

      <div className="product-summary-cards">
        <div className="product-summary-card">
          <span>Total Products</span>
          <h2>{products.length}</h2>
        </div>

        <div className="product-summary-card">
          <span>Active Products</span>
          <h2>{products.filter((p) => p.status === "Active").length}</h2>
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
              placeholder="Search name, brand or SKU..."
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
                <option key={item} value={item}>
                  {item}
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
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="product-table-info">
                        {product.images?.[0]?.preview ? (
                          <img
                            src={product.images[0].preview}
                            alt={product.name}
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
                          <small>{product.brand || "No brand"}</small>
                        </div>
                      </div>
                    </td>

                    <td>{product.sku}</td>

                    <td>{product.category}</td>

                    <td className="admin-product-price">
                      ₹{formatPrice(product.price)}
                    </td>

                    <td>
                      <span
                        className={`stock-label ${
                          product.stock === 0
                            ? "out"
                            : product.stock <= 5
                              ? "low"
                              : "available"
                        }`}
                      >
                        {product.stock}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`product-status ${product.status.toLowerCase()}`}
                      >
                        {product.status}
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
                          className="delete-product-btn"
                          onClick={() => handleDelete(product.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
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
                  Add product information, images, pricing and specifications.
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
                      required
                    />
                  </div>

                  <div className="product-form-group">
                    <label>Category *</label>
                    <select
                      value={formData.category}
                      onChange={handleCategoryChange}
                      required
                    >
                      {categories.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="product-form-group">
                    <label>Brand</label>
                    <input
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      placeholder="Enter brand name"
                    />
                  </div>

                  <div className="product-form-group">
                    <label>SKU / Product Code *</label>
                    <input
                      name="sku"
                      value={formData.sku}
                      onChange={handleChange}
                      placeholder="e.g. WP-001"
                      required
                    />
                  </div>

                  <div className="product-form-group">
                    <label>Product Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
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
                    <label>MRP (₹)</label>
                    <input
                      type="number"
                      name="mrp"
                      min="0"
                      step="0.01"
                      value={formData.mrp}
                      onChange={handleChange}
                      placeholder="Enter MRP"
                    />
                  </div>

                  <div className="product-form-group">
                    <label>Available Stock *</label>
                    <input
                      type="number"
                      name="stock"
                      min="0"
                      step="1"
                      value={formData.stock}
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

              {/* PRODUCT PHOTOS */}

              <section className="product-form-section">
                <div className="product-form-section-heading">
                  <span className="product-form-step">03</span>
                  <div>
                    <h3>Product Photos</h3>
                    <p>
                      Upload up to 6 images. The first image is the main
                      product photo.
                    </p>
                  </div>
                </div>

                <div className="product-image-upload-area">
                  <input
                    id="productImages"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    disabled={formData.images.length >= 6}
                  />

                  <label htmlFor="productImages">
                    <span className="product-upload-icon">＋</span>
                    <strong>Upload Product Images</strong>
                    <small>
                      Choose JPG, PNG or WEBP images · Max 5 MB each
                    </small>
                    <span className="product-upload-button">
                      Browse Images
                    </span>
                  </label>
                </div>

                {imageError && (
                  <p className="product-form-error">{imageError}</p>
                )}

                {formData.images.length > 0 && (
                  <div className="product-image-preview-grid">
                    {formData.images.map((image, index) => (
                      <div
                        className="product-image-preview"
                        key={`${image.preview}-${index}`}
                      >
                        <img
                          src={image.preview}
                          alt={`Product preview ${index + 1}`}
                        />

                        {index === 0 && (
                          <span className="main-product-image-label">
                            MAIN PHOTO
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          aria-label={`Remove image ${index + 1}`}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* SPECIFICATIONS */}

              <section className="product-form-section">
                <div className="product-form-section-heading">
                  <span className="product-form-step">04</span>
                  <div>
                    <h3>Specifications</h3>
                    <p>
                      Add technical details based on the selected category.
                    </p>
                  </div>
                </div>

                <div className="product-form-grid">
                  {categorySpecifications[formData.category].map(
                    (specification) => (
                      <div
                        className="product-form-group"
                        key={specification}
                      >
                        <label>{specification}</label>
                        <input
                          name={specification}
                          value={
                            formData.specifications[specification] || ""
                          }
                          onChange={handleSpecificationChange}
                          placeholder={`Enter ${specification.toLowerCase()}`}
                        />
                      </div>
                    )
                  )}

                  <div className="product-form-group">
                    <label>Weight / Volume</label>
                    <input
                      name="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      placeholder="e.g. 10 kg or 20 L"
                    />
                  </div>

                  <div className="product-form-group">
                    <label>Warranty</label>
                    <input
                      name="warranty"
                      value={formData.warranty}
                      onChange={handleChange}
                      placeholder="e.g. 1 Year"
                    />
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
                >
                  Cancel
                </button>

                <button type="submit" className="save-product-btn">
                  {editingProduct ? "Update Product" : "Save Product"}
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
