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
          <span className="text-red-600 font-semibold">Admin</span>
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

// ===== ADMIN HOME PAGE =====
const AdminHome = () => {
  return (
    <Layout>
      <div className="bg-white shadow-lg rounded-xl p-8 animate-fadeIn">
        <h1 className="text-3xl font-bold text-red-600 mb-4">Welcome Admin</h1>
        <h3 className="text-lg text-gray-700 mb-6">
          Manage your Blood Bank Dashboard
        </h3>
        <hr className="mb-6 border-gray-300" />

        <p className="text-gray-600 leading-relaxed">
          Welcome to the Blood Bank Management Dashboard. From here, you can
          manage all aspects of the Red Gold system, including donor records,
          hospital partnerships, and organizational activities. This dashboard
          provides an overview of operations, user management, and system
          monitoring in one place. Use the sidebar to navigate between different
          sections like Donor Lists, Hospital Records, and Organisation
          Management.  
          <br />
          <br />
          Our mission is to make blood donation management smoother and more
          transparent, ensuring that every drop counts. Stay organized, stay
          efficient, and help save lives.
          <br />
          <br />
          The dashboard also allows future integration of analytics for blood
          stock levels, real-time donor activity, and hospital demand tracking.
          These features will help administrators take informed decisions and
          coordinate efficiently with organizations.
        </p>
      </div>
    </Layout>
  );
};

export default AdminHome;
