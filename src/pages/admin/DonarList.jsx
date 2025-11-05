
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
          <FaUserAlt /> Welcome <span className="text-red-600 font-semibold">Admin</span>
          <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-md ml-2">
            admin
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
import { useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { href: "/admin", icon: "fa-house", label: "Dashboard" },
    { href: "/donar-list", icon: "fa-hand-holding-medical", label: "Donor List" },
    { href: "/hospital-list", icon: "fa-truck-medical", label: "Hospital List" },
    { href: "/org-list", icon: "fa-hospital", label: "Organisation List" },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg border-r border-gray-200 min-h-screen p-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-6">Admin Menu</h2>
      <ul className="space-y-3">
        {links.map((link) => {
          const isActive = location.pathname === link.href;
          return (
            <li key={link.href}>
              <a
                href={link.href}
                className={`flex items-center gap-3 px-4 py-2 rounded-md font-medium transition ${
                  isActive
                    ? "bg-red-100 text-red-600"
                    : "text-gray-700 hover:bg-gray-100 hover:text-red-600"
                }`}
              >
                <i className={`fa-solid ${link.icon}`}></i> {link.label}
              </a>
            </li>
          );
        })}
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

// ===== DONAR LIST PAGE =====
const DonarList = () => {
  const donors = [
    {
      id: 1,
      name: "Rohit Sharma",
      email: "rohit@example.com",
      phone: "9876543210",
      date: "03/11/2025 10:45 AM",
    },
    {
      id: 2,
      name: "Priya Mehta",
      email: "priya@gmail.com",
      phone: "9823456721",
      date: "02/11/2025 09:30 AM",
    },
    {
      id: 3,
      name: "Aditya Verma",
      email: "aditya@health.com",
      phone: "9812312123",
      date: "01/11/2025 11:00 AM",
    },
    {
      id: 4,
      name: "Rina Thomas",
      email: "rina@care.org",
      phone: "9998877665",
      date: "31/10/2025 04:15 PM",
    },
  ];

  return (
    <Layout>
      <div className="bg-white shadow-lg rounded-xl p-6 animate-fadeIn">
        <h2 className="text-2xl font-bold text-red-600 mb-6 text-center">
          Donor List
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg">
            <thead className="bg-red-600 text-white">
              <tr>
                <th className="py-3 px-6 text-left font-semibold">Name</th>
                <th className="py-3 px-6 text-left font-semibold">Email</th>
                <th className="py-3 px-6 text-left font-semibold">Phone</th>
                <th className="py-3 px-6 text-left font-semibold">Date</th>
                <th className="py-3 px-6 text-center font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {donors.map((donor, index) => (
                <tr
                  key={donor.id}
                  className={`${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-red-50 transition`}
                >
                  <td className="py-3 px-6 border-b border-gray-200">
                    {donor.name}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {donor.email}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {donor.phone}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200">
                    {donor.date}
                  </td>
                  <td className="py-3 px-6 border-b border-gray-200 text-center">
                    <button className="bg-red-600 text-white px-4 py-1 rounded-md hover:bg-red-700 transition">
                      Delete
                    </button>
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

export default DonarList;
