import React from "react";
import { MdOutlineBloodtype } from "react-icons/md";
import { HiOutlineLogout } from "react-icons/hi";
import { FaUserAlt } from "react-icons/fa";

// ===== HEADER COMPONENT =====
const Header = () => {
  return (
    <nav className="flex justify-between items-center bg-white shadow-md px-6 py-3 border-b border-gray-200">
      <h1 className="text-2xl font-bold text-red-600 flex items-center gap-2">
        <MdOutlineBloodtype /> RED <span className="text-yellow-500">GOLD</span>
      </h1>
      <div className="flex items-center gap-6">
        <p className="text-gray-600 flex items-center gap-2">
          <FaUserAlt /> Welcome{" "}
          <span className="text-red-600 font-semibold">Hospital</span>
          <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-md ml-2">
            hospital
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
      <h2 className="text-lg font-semibold text-gray-700 mb-6">Menu</h2>

      {/* for org */}
     <ul className="space-y-3">
  
  <li>
    <a href="/donation" className="flex items-center gap-3 text-gray-700 hover:text-red-600">
      <i className="fa-solid fa-book-medical"></i> Donation Log
    </a>
  </li>

  {/* for hospitals */}
  <li>
    <a href="/consumer" className="flex items-center gap-3 text-gray-700 hover:text-red-600">
      <i className="fa-solid fa-users-between-lines"></i> Consumer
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

// ===== CONSUMER PAGE =====
const Consumer = () => {
  // Dummy consumption records
  const records = [
    {
      id: 1,
      bloodGroup: "A+",
      inventoryType: "OUT",
      quantity: 500,
      email: "apollo@hospital.com",
      date: "03/11/2025 10:45 AM",
    },
    {
      id: 2,
      bloodGroup: "B+",
      inventoryType: "OUT",
      quantity: 400,
      email: "fortis@hospital.com",
      date: "02/11/2025 02:30 PM",
    },
    {
      id: 3,
      bloodGroup: "O+",
      inventoryType: "OUT",
      quantity: 600,
      email: "citycare@hospital.com",
      date: "01/11/2025 09:10 AM",
    },
    {
      id: 4,
      bloodGroup: "AB+",
      inventoryType: "OUT",
      quantity: 350,
      email: "lifeline@hospital.com",
      date: "31/10/2025 05:20 PM",
    },
  ];

  return (
    <Layout>
      <div className="bg-white shadow-lg rounded-xl p-6 animate-fadeIn">
        <h2 className="text-2xl font-bold text-red-600 mb-6 text-center">
          Blood Consumption Logs
        </h2>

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
                <th className="py-3 px-6 text-left font-semibold">Email</th>
                <th className="py-3 px-6 text-left font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record, index) => (
                <tr
                  key={record.id}
                  className={`${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-red-50 transition`}
                >
                  <td className="py-3 px-6 border-b border-gray-200">
                    {record.bloodGroup}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200 font-semibold text-red-600">
                    {record.inventoryType}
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
    </Layout>
  );
};

export default Consumer;
