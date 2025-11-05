import React from "react";
import { MdOutlineBloodtype } from "react-icons/md";
import { HiOutlineLogout } from "react-icons/hi";
import { FaUserAlt } from "react-icons/fa";

const Header = () => {
  return (
    <nav className="flex justify-between items-center bg-white shadow-md px-6 py-3 border-b border-gray-200">
      <h1 className="text-2xl font-bold text-red-600 flex items-center gap-2">
        <MdOutlineBloodtype /> RED <span className="text-yellow-500">GOLD</span>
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

const Analytics = () => {
  // Dummy blood group data
  const bloodGroupData = [
    { bloodGroup: "A+", totalIn: 4500, totalOut: 3200, available: 1300 },
    { bloodGroup: "B+", totalIn: 3800, totalOut: 2500, available: 1300 },
    { bloodGroup: "O+", totalIn: 5200, totalOut: 4000, available: 1200 },
    { bloodGroup: "AB+", totalIn: 3000, totalOut: 1500, available: 1500 },
    { bloodGroup: "A-", totalIn: 2000, totalOut: 500, available: 1500 },
    { bloodGroup: "B-", totalIn: 1700, totalOut: 900, available: 800 },
    { bloodGroup: "O-", totalIn: 2400, totalOut: 1100, available: 1300 },
    { bloodGroup: "AB-", totalIn: 1800, totalOut: 600, available: 1200 },
  ];

  const colors = [
    "#98D8FF",
    "#FF8080",
    "#F8F0E5",
    "#F6FDC3",
    "#CDFAD5",
    "#CDF0EA",
    "#F6C6EA",
    "#DFCCFB",
  ];

  // Dummy recent logs
  const logs = [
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
      quantity: 400,
      email: "hospital@example.com",
      date: "02/11/2025 03:10 PM",
    },
    {
      id: 3,
      bloodGroup: "O+",
      type: "IN",
      quantity: 600,
      email: "donor2@example.com",
      date: "01/11/2025 08:20 AM",
    },
    {
      id: 4,
      bloodGroup: "AB+",
      type: "OUT",
      quantity: 350,
      email: "cityhospital@example.com",
      date: "31/10/2025 06:45 PM",
    },
  ];

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gray-100 p-6">
        {/* Blood Group Summary Cards */}
        <div className="flex flex-wrap justify-center gap-6">
          {bloodGroupData.map((record, i) => (
            <div
              key={i}
              className="w-72 rounded-xl shadow-md text-center text-gray-800 overflow-hidden hover:scale-[1.02] transition transform"
              style={{ backgroundColor: colors[i] }}
            >
              <div className="bg-white/80 py-3">
                <h2 className="text-xl font-bold text-red-700">
                  {record.bloodGroup}
                </h2>
              </div>
              <div className="p-4">
                <p className="text-gray-700 mb-2">
                  Total In:{" "}
                  <span className="font-semibold">{record.totalIn} ml</span>
                </p>
                <p className="text-gray-700 mb-2">
                  Total Out:{" "}
                  <span className="font-semibold">{record.totalOut} ml</span>
                </p>
              </div>
              <div className="bg-gray-800 text-white py-2 text-sm font-medium">
                Available: {record.available} ml
              </div>
            </div>
          ))}
        </div>

        {/* Recent Logs Table */}
        <div className="bg-white shadow-lg rounded-xl p-6 mt-10 mx-auto w-full md:w-3/4 animate-fadeIn">
          <h2 className="text-2xl font-bold text-red-600 mb-6 text-center">
            Recent Blood Logs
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
                  <th className="py-3 px-6 text-left font-semibold">
                    Quantity
                  </th>
                  <th className="py-3 px-6 text-left font-semibold">
                    Donor/Hospital Email
                  </th>
                  <th className="py-3 px-6 text-left font-semibold">
                    Date & Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {logs.map((record) => (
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
        </div> <br />
            <a href="/donation" className="flex  max-w-xl mx-auto items-center gap-3 border border-red-300  text-black bg-red-300 p-3 rounded-xl hover:text-red-600">
      <i className="fa-solid fa-cubes"></i> Donation History
    </a>
      </div>
    </>
  );
};

export default Analytics;
