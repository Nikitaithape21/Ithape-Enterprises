
import React, { useMemo, useState } from "react";
import "../../admin/CSS/AdminCategories.css";

const initialCategories = [
  {
    id: 1,
    name: "Water Pumps & Electrical",
    slug: "water-pumps-electrical",
    description: "Water pumps, motors and electrical essentials.",
    products: 45,
    status: "Active",
  },
  {
    id: 2,
    name: "Asian Paints",
    slug: "asian-paints",
    description: "Interior, exterior paints and painting accessories.",
    products: 68,
    status: "Active",
  },
  {
    id: 3,
    name: "Plumbing & Pipes",
    slug: "plumbing-pipes",
    description: "PVC pipes, fittings and plumbing products.",
    products: 52,
    status: "Active",
  },
  {
    id: 4,
    name: "Agriculture Equipment",
    slug: "agriculture-equipment",
    description: "Agriculture machines and farming equipment.",
    products: 34,
    status: "Active",
  },
  {
    id: 5,
    name: "Electrical Accessories",
    slug: "electrical-accessories",
    description: "Wires, switches, lights and accessories.",
    products: 27,
    status: "Inactive",
  },
];

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  status: "Active",
};

function AdminCategories() {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const matchesSearch =
        category.name.toLowerCase().includes(search.toLowerCase()) ||
        category.slug.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || category.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [categories, search, statusFilter]);

  const openAddModal = () => {
    setEditingCategory(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);

    setFormData({
      name: category.name,
      slug: category.slug,
      description: category.description,
      status: category.status,
    });

    setShowModal(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "name" && !editingCategory
        ? {
            slug: value
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, ""),
          }
        : {}),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedSlug = formData.slug
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-");

    const duplicate = categories.some(
      (category) =>
        category.slug === normalizedSlug &&
        category.id !== editingCategory?.id
    );

    if (duplicate) {
      alert("A category with this slug already exists.");
      return;
    }

    const categoryData = {
      ...formData,
      slug: normalizedSlug,
    };

    if (editingCategory) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingCategory.id
            ? { ...category, ...categoryData }
            : category
        )
      );
    } else {
      setCategories((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...categoryData,
          products: 0,
        },
      ]);
    }

    setShowModal(false);
    setEditingCategory(null);
    setFormData(emptyForm);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (confirmed) {
      setCategories((previous) =>
        previous.filter((category) => category.id !== id)
      );
    }
  };

  const totalProducts = categories.reduce(
    (total, category) => total + category.products,
    0
  );

  return (
    <div className="admin-categories">
      <div className="categories-page-heading">
        <div>
          <h1>Category Management</h1>
          <p>Organize and manage your store product categories.</p>
        </div>

        <button
          className="add-category-btn"
          onClick={openAddModal}
        >
          + Add Category
        </button>
      </div>

      <div className="category-summary-grid">
        <div className="category-summary-card">
          <span>Total Categories</span>
          <h2>{categories.length}</h2>
          <small>All store categories</small>
        </div>

        <div className="category-summary-card">
          <span>Active Categories</span>
          <h2>
            {categories.filter((item) => item.status === "Active").length}
          </h2>
          <small>Currently available</small>
        </div>

        <div className="category-summary-card">
          <span>Inactive Categories</span>
          <h2>
            {categories.filter((item) => item.status === "Inactive").length}
          </h2>
          <small>Currently disabled</small>
        </div>

        <div className="category-summary-card">
          <span>Total Products</span>
          <h2>{totalProducts}</h2>
          <small>Across all categories</small>
        </div>
      </div>

      <div className="categories-table-panel">
        <div className="categories-toolbar">
          <div>
            <h3>All Categories</h3>
            <p>Manage category details and availability.</p>
          </div>

          <div className="categories-filters">
            <input
              type="search"
              placeholder="Search categories..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by status"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="categories-table-wrapper">
          <table className="categories-table">
            <thead>
              <tr>
                <th>Category Name</th>
                <th>Slug</th>
                <th>Description</th>
                <th>Products</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((category) => (
                  <tr key={category.id}>
                    <td>
                      <strong className="category-name">
                        {category.name}
                      </strong>
                    </td>

                    <td className="category-slug">
                      {category.slug}
                    </td>

                    <td className="category-description">
                      {category.description}
                    </td>

                    <td>
                      <span className="category-product-count">
                        {category.products}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`category-status ${category.status.toLowerCase()}`}
                      >
                        {category.status}
                      </span>
                    </td>

                    <td>
                      <div className="category-action-buttons">
                        <button
                          type="button"
                          className="edit-category-btn"
                          onClick={() => openEditModal(category)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-category-btn"
                          onClick={() => handleDelete(category.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-categories">
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="categories-table-footer">
          Showing {filteredCategories.length} of {categories.length} categories
        </div>
      </div>

      {showModal && (
        <div
          className="category-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="category-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="category-modal-heading">
              <div>
                <h2>
                  {editingCategory ? "Edit Category" : "Add New Category"}
                </h2>
                <p>Enter your category information.</p>
              </div>

              <button
                type="button"
                className="close-category-modal"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="category-form-group">
                <label>Category Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter category name"
                  required
                />
              </div>

              <div className="category-form-group">
                <label>Category Slug</label>
                <input
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="category-slug"
                  required
                />
              </div>

              <div className="category-form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter category description"
                  rows="4"
                />
              </div>

              <div className="category-form-group">
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="category-modal-actions">
                <button
                  type="button"
                  className="cancel-category-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-category-btn"
                >
                  {editingCategory ? "Update Category" : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCategories;
