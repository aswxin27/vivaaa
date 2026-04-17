import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [stocks, setStocks] = useState([
    { id: 1, name: "Laptop", category: "Electronics", quantity: 15, price: 55000 },
    { id: 2, name: "Mouse", category: "Accessories", quantity: 40, price: 500 },
  ]);

  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: "",
    price: "",
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = () => {
    if (!form.name || !form.category || !form.quantity || !form.price) {
      alert("Fill all fields");
      return;
    }

    if (editId) {
      setStocks(
        stocks.map((stock) =>
          stock.id === editId ? { ...form, id: editId } : stock
        )
      );
      setEditId(null);
    } else {
      setStocks([...stocks, { ...form, id: Date.now() }]);
    }

    setForm({
      name: "",
      category: "",
      quantity: "",
      price: "",
    });
  };

  const handleEdit = (stock) => {
    setForm(stock);
    setEditId(stock.id);
  };

  const handleDelete = (id) => {
    setStocks(stocks.filter((stock) => stock.id !== id));
  };

  const filteredStocks = stocks.filter((stock) =>
    stock.name.toLowerCase().includes(search.toLowerCase())
  );

  const sortedStocks = [...filteredStocks].sort(
    (a, b) => a.quantity - b.quantity
  );

  return (
    <div className="container">
      <h1>Inventory & Stock Management</h1>

      <div className="form">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />

        <button onClick={handleAddOrUpdate}>
          {editId ? "Update Stock" : "Add Stock"}
        </button>
      </div>

      <input
        className="search"
        type="text"
        placeholder="Search Product..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Total Products: {stocks.length}</h2>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price (₹)</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {sortedStocks.map((stock) => (
            <tr key={stock.id}>
              <td>{stock.name}</td>
              <td>{stock.category}</td>
              <td>{stock.quantity}</td>
              <td>{stock.price}</td>
              <td>
                {stock.quantity < 10 ? (
                  <span style={{ color: "red" }}>Low Stock</span>
                ) : (
                  <span style={{ color: "green" }}>Available</span>
                )}
              </td>
              <td>
                <button onClick={() => handleEdit(stock)}>Edit</button>
                <button onClick={() => handleDelete(stock.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}