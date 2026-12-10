
import React, { useMemo, useState } from "react";
import "../../admin/CSS/AdminInventory.css";

const initialInventory = [
  {
    id: 1,
    name: "1 HP Water Pump",
    sku: "WP-001",
    category: "Water Pumps",
    stock: 24,
    minimumStock: 5,
    price: 4500,
  },
  {
    id: 2,
    name: "Asian Paints 20L",
    sku: "AP-001",
    category: "Paints",
    stock: 8,
    minimumStock: 10,
    price: 3200,
  },
  {
    id: 3,
    name: "PVC Pipe 1 inch",
    sku: "PP-001",
    category: "Plumbing",
    stock: 65,
    minimumStock: 15,
    price: 400,
  },
  {
    id: 4,
    name: "Agriculture Cutter",
    sku: "AG-001",
    category: "Agriculture",
    stock: 0,
    minimumStock: 3,
    price: 8500,
  },
  {
    id: 5,
    name: "Electrical Wire Bundle",
    sku: "EL-001",
    category: "Electronics",
    stock: 12,
    minimumStock: 10,
    price: 650,
  },
  {
    id: 6,
    name: "Paint Brush Set",
    sku: "AP-002",
    category: "Paints",
    stock: 4,
    minimumStock: 8,
    price: 450,
  },
];

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getStockStatus(item) {
  if (item.stock === 0) return "Out of Stock";
  if (item.stock <= item.minimumStock) return "Low Stock";
  return "In Stock";
}

function AdminInventory() {
  const [inventory, setInventory] = useState(initialInventory);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const [stockInput, setStockInput] = useState("");

  const totalStock = inventory.reduce(
    (total, item) => total + item.stock,
    0
  );

  const lowStockCount = inventory.filter(
    (item) => item.stock > 0 && item.stock <= item.minimumStock
  ).length;

  const outOfStockCount = inventory.filter(
    (item) => item.stock === 0
  ).length;

  const totalStockValue = inventory.reduce(
    (total, item) => total + item.stock * item.price,
    0
  );

  const categories = [
    "All",
    ...new Set(inventory.map((item) => item.category)),
  ];

  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        item.name.toLowerCase().includes(searchValue) ||
        item.sku.toLowerCase().includes(searchValue);

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All" ||
        getStockStatus(item) === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [inventory, search, categoryFilter, statusFilter]);

  const openStockModal = (item) => {
    setSelectedItem(item);
    setStockInput(String(item.stock));
  };

  const updateStock = (event) => {
    event.preventDefault();

    const newStock = Number(stockInput);

    if (!Number.isInteger(newStock) || newStock < 0) {
      alert("Please enter a valid non-negative whole number.");
      return;
    }

    setInventory((previous) =>
      previous.map((item) =>
        item.id === selectedItem.id
          ? { ...item, stock: newStock }
          : item
      )
    );

    setSelectedItem(null);
    setStockInput("");
  };

  return (
    <div className="admin-inventory">
      <div className="inventory-page-heading">
        <div>
          <h1>Inventory Management</h1>
          <p>Monitor stock levels and manage product availability.</p>
        </div>
      </div>

      <div className="inventory-summary-grid">
        <div className="inventory-summary-card">
          <span>Total Stock Units</span>
          <h2>{totalStock}</h2>
          <small>Units across all products</small>
        </div>

        <div className="inventory-summary-card">
          <span>In Stock Products</span>
          <h2>
            {inventory.filter(
              (item) => getStockStatus(item) === "In Stock"
            ).length}
          </h2>
          <small>Healthy stock levels</small>
        </div>

        <div className="inventory-summary-card warning">
          <span>Low Stock Products</span>
          <h2>{lowStockCount}</h2>
          <small>Need stock replenishment</small>
        </div>

        <div className="inventory-summary-card danger">
          <span>Out of Stock</span>
          <h2>{outOfStockCount}</h2>
          <small>Unavailable products</small>
        </div>
      </div>

      <div className="inventory-value-card">
        <div>
          <span>Estimated Inventory Value</span>
          <h2>{formatCurrency(totalStockValue)}</h2>
          <p>Calculated using current stock quantity × product price.</p>
        </div>

        <div className="inventory-value-icon">₹</div>
      </div>

      {(lowStockCount > 0 || outOfStockCount > 0) && (
        <div className="inventory-alert">
          <div className="inventory-alert-icon">!</div>
          <div>
            <strong>Stock attention required</strong>
            <p>
              {lowStockCount} products have low stock and {outOfStockCount}{" "}
              products are out of stock.
            </p>
          </div>
        </div>
      )}

      <div className="inventory-table-panel">
        <div className="inventory-toolbar">
          <div>
            <h3>Product Inventory</h3>
            <p>View and update your current stock quantities.</p>
          </div>

          <div className="inventory-filters">
            <input
              type="search"
              placeholder="Search product or SKU..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              aria-label="Filter by category"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All Categories" : category}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by stock status"
            >
              <option value="All">All Stock Status</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
        </div>

        <div className="inventory-table-wrapper">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Available Stock</th>
                <th>Minimum Stock</th>
                <th>Stock Status</th>
                <th>Stock Value</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredInventory.length > 0 ? (
                filteredInventory.map((item) => {
                  const stockStatus = getStockStatus(item);

                  return (
                    <tr key={item.id}>
                      <td>
                        <strong className="inventory-product-name">
                          {item.name}
                        </strong>
                      </td>

                      <td className="inventory-sku">{item.sku}</td>

                      <td>{item.category}</td>

                      <td>
                        <strong
                          className={`inventory-stock-number ${
                            item.stock === 0
                              ? "zero"
                              : stockStatus === "Low Stock"
                                ? "low"
                                : ""
                          }`}
                        >
                          {item.stock}
                        </strong>
                      </td>

                      <td>{item.minimumStock}</td>

                      <td>
                        <span
                          className={`inventory-status ${
                            stockStatus === "In Stock"
                              ? "in-stock"
                              : stockStatus === "Low Stock"
                                ? "low-stock"
                                : "out-of-stock"
                          }`}
                        >
                          {stockStatus}
                        </span>
                      </td>

                      <td className="inventory-stock-value">
                        {formatCurrency(item.stock * item.price)}
                      </td>

                      <td>
                        <button
                          type="button"
                          className="update-stock-btn"
                          onClick={() => openStockModal(item)}
                        >
                          Update Stock
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" className="empty-inventory">
                    No inventory products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="inventory-table-footer">
          Showing {filteredInventory.length} of {inventory.length} products
        </div>
      </div>

      {selectedItem && (
        <div
          className="inventory-modal-overlay"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="inventory-stock-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="inventory-modal-heading">
              <div>
                <h2>Update Stock</h2>
                <p>{selectedItem.name}</p>
              </div>

              <button
                type="button"
                className="close-inventory-modal"
                onClick={() => setSelectedItem(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={updateStock}>
              <div className="inventory-current-stock">
                <span>Current Available Stock</span>
                <strong>{selectedItem.stock} Units</strong>
              </div>

              <div className="inventory-form-group">
                <label htmlFor="newStock">New Stock Quantity</label>
                <input
                  id="newStock"
                  type="number"
                  min="0"
                  step="1"
                  value={stockInput}
                  onChange={(event) => setStockInput(event.target.value)}
                  required
                />
              </div>

              <div className="inventory-modal-actions">
                <button
                  type="button"
                  className="cancel-inventory-btn"
                  onClick={() => setSelectedItem(null)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-inventory-btn"
                >
                  Save Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminInventory;
