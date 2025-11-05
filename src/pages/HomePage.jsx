import React, { useState } from "react";
import { MdOutlineBloodtype } from "react-icons/md";
import { HiOutlineLogout } from "react-icons/hi";
import { FaUserAlt } from "react-icons/fa";

// ===== HEADER COMPONENT =====
const Header = () => {
  return (
    <nav className="flex justify-between items-center bg-white shadow-md px-6 py-3 border-b border-gray-200">
      <h1 className="text-2xl font-bold text-red-600 flex items-center gap-2">
        <MdOutlineBloodtype />LIFE<span className="text-yellow-500">LINE</span>
      </h1>
      <div className="flex items-center gap-6">
        <p className="text-gray-600 flex items-center gap-2">
          <FaUserAlt /> Welcome{" "}
          <span className="text-red-600 font-semibold">Role</span>
          <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-md ml-2">
            Name
          </span>
        </p>
        <button className="flex items-center gap-2 bg-red-600 text-white px-4 py-1.5 rounded-md hover:bg-red-700 transition">
          <HiOutlineLogout /> Logout
        </button>
      </div>
    </nav>
  );
};

// ===== SIDEBAR COMPONENT =====
const Sidebar = () => {
  return (
    <aside className="w-64 bg-white shadow-lg border-r border-gray-200 min-h-screen p-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-6">
        Menu
      </h2>
     <ul className="space-y-3">
  <li>
    <a href="/" className="flex items-center gap-3 text-gray-700 bg-red-100 p-3 rounded-xl hover:text-red-600">
      <i className="fa-solid fa-cubes"></i> Inventory
    </a>
  </li>
  
</ul>

    </aside>
  );
};

// ===== LAYOUT COMPONENT =====
const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
};

// ===== MODAL COMPONENT (Tailwind) =====
const InventoryModal = ({ show, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    type: "IN",
    bloodGroup: "",
    email: "",
    quantity: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <h2 className="text-xl font-bold text-red-600 mb-4 text-center">
          Manage Blood Record
        </h2>

        {/* Type Selection */}
        <div className="flex justify-center gap-6 mb-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="type"
              value="IN"
              checked={form.type === "IN"}
              onChange={handleChange}
              className="accent-red-600"
            />
            IN
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="type"
              value="OUT"
              checked={form.type === "OUT"}
              onChange={handleChange}
              className="accent-red-600"
            />
            OUT
          </label>
        </div>

        {/* Blood Group */}
        <select
          name="bloodGroup"
          value={form.bloodGroup}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <option value="">Select Blood Group</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
        </select>

        {/* Email */}
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter Donor/Hospital Email"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
        />

        {/* Quantity */}
        <input
          type="number"
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
          placeholder="Enter Quantity (ml)"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-red-500"
        />

        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400 transition"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onSubmit(form);
              onClose();
            }}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

// ===== HOMEPAGE =====
const HomePage = () => {
  const [modalOpen, setModalOpen] = useState(false);

  // Dummy inventory data
  const [inventory, setInventory] = useState([
    {
      id: 1,
      bloodGroup: "A+",
      type: "IN",
      quantity: 500,
      email: "donor1@example.com",
      date: "03/11/2025 10:45 AM",
    },
    {
      id: 2,
      bloodGroup: "B+",
      type: "OUT",
      quantity: 300,
      email: "hospital@example.com",
      date: "02/11/2025 01:20 PM",
    },
    {
      id: 3,
      bloodGroup: "O+",
      type: "IN",
      quantity: 600,
      email: "donor2@example.com",
      date: "01/11/2025 08:50 AM",
    },
  ]);

  // Handle form submission
  const handleAddRecord = (form) => {
    if (!form.bloodGroup || !form.quantity || !form.email)
      return alert("Please fill all fields");
    setInventory([
      ...inventory,
      {
        id: inventory.length + 1,
        bloodGroup: form.bloodGroup,
        type: form.type,
        quantity: form.quantity,
        email: form.email,
        date: new Date().toLocaleString(),
      },
    ]);
  };

  return (
    <Layout>
      <div className="bg-white shadow-lg rounded-xl p-6 animate-fadeIn">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-red-600">Blood Inventory</h2>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
          >
            <i className="fa-solid fa-square-plus"></i> Add To Inventory
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg">
            <thead className="bg-red-600 text-white">
              <tr>
                <th className="py-3 px-6 text-left font-semibold">
                  Blood Group
                </th>
                <th className="py-3 px-6 text-left font-semibold">
                  Inventory Type
                </th>
                <th className="py-3 px-6 text-left font-semibold">Quantity</th>
                <th className="py-3 px-6 text-left font-semibold">
                  Donor/Hospital Email
                </th>
                <th className="py-3 px-6 text-left font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((record, index) => (
                <tr
                  key={record.id}
                  className={`${
                    record.type === "IN" ? "bg-green-50" : "bg-red-50"
                  } hover:bg-gray-100 transition`}
                >
                  <td className="py-3 px-6 border-b border-gray-200">
                    {record.bloodGroup}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200 font-semibold">
                    {record.type}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {record.quantity} ml
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {record.email}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {record.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <InventoryModal
        show={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddRecord}
      />
    </Layout>
  );
};

export default HomePage;
