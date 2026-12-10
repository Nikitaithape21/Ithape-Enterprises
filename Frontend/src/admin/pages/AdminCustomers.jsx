
import React, { useMemo, useState } from "react";
import "../../admin/CSS/AdminCustomers.css";

const initialCustomers = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@example.com",
    phone: "9876543210",
    address: "Kolhapur, Maharashtra",
    orders: 8,
    totalSpent: 24500,
    joined: "2026-09-12",
    status: "Active",
  },
  {
    id: 2,
    name: "Sneha Jadhav",
    email: "sneha@example.com",
    phone: "9876501234",
    address: "Pandharwadi, Maharashtra",
    orders: 5,
    totalSpent: 12800,
    joined: "2026-09-20",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Shinde",
    email: "amit@example.com",
    phone: "9876512340",
    address: "Sangli, Maharashtra",
    orders: 12,
    totalSpent: 45800,
    joined: "2026-08-15",
    status: "Active",
  },
  {
    id: 4,
    name: "Priya More",
    email: "priya@example.com",
    phone: "9876523410",
    address: "Satara, Maharashtra",
    orders: 2,
    totalSpent: 3500,
    joined: "2026-11-02",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Sagar Desai",
    email: "sagar@example.com",
    phone: "9876534120",
    address: "Pune, Maharashtra",
    orders: 6,
    totalSpent: 18700,
    joined: "2026-10-05",
    status: "Active",
  },
];

const emptyCustomer = {
  name: "",
  email: "",
  phone: "",
  address: "",
  status: "Active",
};

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function AdminCustomers() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState(emptyCustomer);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        customer.name.toLowerCase().includes(searchValue) ||
        customer.email.toLowerCase().includes(searchValue) ||
        customer.phone.includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || customer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [customers, search, statusFilter]);

  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const totalSpent = customers.reduce(
    (total, customer) => total + customer.totalSpent,
    0
  );

  const openAddModal = () => {
    setEditingCustomer(null);
    setFormData(emptyCustomer);
    setShowModal(true);
  };

  const openEditModal = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      status: customer.status,
    });
    setShowModal(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const duplicatePhone = customers.some(
      (customer) =>
        customer.phone === formData.phone &&
        customer.id !== editingCustomer?.id
    );

    if (duplicatePhone) {
      alert("A customer with this phone number already exists.");
      return;
    }

    if (editingCustomer) {
      setCustomers((previous) =>
        previous.map((customer) =>
          customer.id === editingCustomer.id
            ? { ...customer, ...formData }
            : customer
        )
      );

      setSelectedCustomer((previous) =>
        previous?.id === editingCustomer.id
          ? { ...previous, ...formData }
          : previous
      );
    } else {
      setCustomers((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...formData,
          orders: 0,
          totalSpent: 0,
          joined: new Date().toISOString().slice(0, 10),
        },
      ]);
    }

    setShowModal(false);
    setEditingCustomer(null);
    setFormData(emptyCustomer);
  };

  const handleDelete = (customerId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmed) return;

    setCustomers((previous) =>
      previous.filter((customer) => customer.id !== customerId)
    );

    if (selectedCustomer?.id === customerId) {
      setSelectedCustomer(null);
    }
  };

  return (
    <div className="admin-customers">
      <div className="customers-page-heading">
        <div>
          <h1>Customer Management</h1>
          <p>Manage customer profiles and view their purchase activity.</p>
        </div>

        <button
          type="button"
          className="add-customer-btn"
          onClick={openAddModal}
        >
          + Add Customer
        </button>
      </div>

      <div className="customers-summary-grid">
        <div className="customers-summary-card">
          <span>Total Customers</span>
          <h2>{customers.length}</h2>
          <small>Registered customers</small>
        </div>

        <div className="customers-summary-card">
          <span>Active Customers</span>
          <h2>{activeCustomers}</h2>
          <small>Currently active</small>
        </div>

        <div className="customers-summary-card">
          <span>Inactive Customers</span>
          <h2>{customers.length - activeCustomers}</h2>
          <small>Currently inactive</small>
        </div>

        <div className="customers-summary-card">
          <span>Total Customer Spending</span>
          <h2>{formatCurrency(totalSpent)}</h2>
          <small>Across all listed customers</small>
        </div>
      </div>

      <div className="customers-table-panel">
        <div className="customers-toolbar">
          <div>
            <h3>All Customers</h3>
            <p>Search and manage your registered customers.</p>
          </div>

          <div className="customers-filters">
            <input
              type="search"
              placeholder="Search name, phone or email..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter customers by status"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="customers-table-wrapper">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-name-cell">
                        <div className="customer-avatar">
                          {customer.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{customer.name}</strong>
                          <span>{customer.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{customer.phone}</td>

                    <td>
                      <span className="customer-order-count">
                        {customer.orders}
                      </span>
                    </td>

                    <td className="customer-spending">
                      {formatCurrency(customer.totalSpent)}
                    </td>

                    <td>{customer.joined}</td>

                    <td>
                      <span
                        className={`customer-status ${customer.status.toLowerCase()}`}
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td>
                      <div className="customer-action-buttons">
                        <button
                          type="button"
                          className="view-customer-btn"
                          onClick={() => setSelectedCustomer(customer)}
                        >
                          View
                        </button>

                        <button
                          type="button"
                          className="edit-customer-btn"
                          onClick={() => openEditModal(customer)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-customer-btn"
                          onClick={() => handleDelete(customer.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-customers">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="customers-table-footer">
          Showing {filteredCustomers.length} of {customers.length} customers
        </div>
      </div>

      {selectedCustomer && (
        <div
          className="customer-modal-overlay"
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            className="customer-details-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="customer-modal-heading">
              <div>
                <h2>Customer Details</h2>
                <p>Customer ID: {selectedCustomer.id}</p>
              </div>

              <button
                type="button"
                className="close-customer-modal"
                onClick={() => setSelectedCustomer(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="customer-profile-overview">
              <div className="customer-large-avatar">
                {selectedCustomer.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3>{selectedCustomer.name}</h3>
                <span
                  className={`customer-status ${selectedCustomer.status.toLowerCase()}`}
                >
                  {selectedCustomer.status}
                </span>
              </div>
            </div>

            <div className="customer-detail-grid">
              <div>
                <span>Email Address</span>
                <strong>{selectedCustomer.email}</strong>
              </div>

              <div>
                <span>Phone Number</span>
                <strong>{selectedCustomer.phone}</strong>
              </div>

              <div>
                <span>Delivery Address</span>
                <strong>{selectedCustomer.address}</strong>
              </div>

              <div>
                <span>Registration Date</span>
                <strong>{selectedCustomer.joined}</strong>
              </div>

              <div>
                <span>Total Orders</span>
                <strong>{selectedCustomer.orders}</strong>
              </div>

              <div>
                <span>Total Spending</span>
                <strong>
                  {formatCurrency(selectedCustomer.totalSpent)}
                </strong>
              </div>
            </div>

            <div className="customer-details-footer">
              <button
                type="button"
                className="edit-customer-btn"
                onClick={() => {
                  openEditModal(selectedCustomer);
                  setSelectedCustomer(null);
                }}
              >
                Edit Customer
              </button>

              <button
                type="button"
                className="close-customer-btn"
                onClick={() => setSelectedCustomer(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div
          className="customer-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="customer-form-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="customer-modal-heading">
              <div>
                <h2>
                  {editingCustomer ? "Edit Customer" : "Add New Customer"}
                </h2>
                <p>Enter the customer information below.</p>
              </div>

              <button
                type="button"
                className="close-customer-modal"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="customer-form-group">
                <label>Full Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter customer name"
                  required
                />
              </div>

              <div className="customer-form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className="customer-form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter 10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <div className="customer-form-group">
                <label>Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter customer address"
                  rows="3"
                />
              </div>

              <div className="customer-form-group">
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

              <div className="customer-modal-actions">
                <button
                  type="button"
                  className="cancel-customer-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-customer-btn"
                >
                  {editingCustomer ? "Update Customer" : "Save Customer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCustomers;
