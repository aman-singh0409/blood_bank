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
          <span className="text-red-600 font-semibold">User</span>
          <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-md ml-2">
            donor / hospital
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
      <h2 className="text-lg font-semibold text-gray-700 mb-6">User Menu</h2>

      {/* for org */}
     <ul className="space-y-3">
  <li>
    <a href="/organisation" className="flex items-center gap-3 text-red-600 bg-red-100 px-4 py-2 rounded-md font-semibold">
      <i className="fa-solid fa-building-ngo"></i> Organisations
    </a>
  </li>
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

// ===== ORGANISATION PAGE =====
const OrganisationPage = () => {
  // Dummy organisation data
  const organisations = [
    {
      id: 1,
      organisationName: "Red Cross Society",
      email: "contact@redcross.org",
      phone: "9876543210",
      address: "Connaught Place, New Delhi",
      date: "03/11/2025 10:45 AM",
    },
    {
      id: 2,
      organisationName: "BloodCare Foundation",
      email: "support@bloodcare.in",
      phone: "9812345678",
      address: "Gachibowli, Hyderabad",
      date: "02/11/2025 09:30 AM",
    },
    {
      id: 3,
      organisationName: "Lifeline NGO",
      email: "info@lifeline.org",
      phone: "9823456721",
      address: "Koregaon Park, Pune",
      date: "01/11/2025 02:15 PM",
    },
    {
      id: 4,
      organisationName: "HealIndia Trust",
      email: "contact@healindia.org",
      phone: "9998877665",
      address: "Koramangala, Bangalore",
      date: "31/10/2025 04:30 PM",
    },
  ];

  return (
    <Layout>
      <div className="bg-white shadow-lg rounded-xl p-6 animate-fadeIn">
        <h2 className="text-2xl font-bold text-red-600 mb-6 text-center">
          Registered Organisations
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg">
            <thead className="bg-red-600 text-white">
              <tr>
                <th className="py-3 px-6 text-left font-semibold">Name</th>
                <th className="py-3 px-6 text-left font-semibold">Email</th>
                <th className="py-3 px-6 text-left font-semibold">Phone</th>
                <th className="py-3 px-6 text-left font-semibold">Address</th>
                <th className="py-3 px-6 text-left font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {organisations.map((org, index) => (
                <tr
                  key={org.id}
                  className={`${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-red-50 transition`}
                >
                  <td className="py-3 px-6 border-b border-gray-200">
                    {org.organisationName}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {org.email}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {org.phone}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {org.address}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {org.date}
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

export default OrganisationPage;
