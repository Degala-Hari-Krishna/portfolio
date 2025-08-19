import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaProjectDiagram,
  FaCertificate,
  FaUserCog,
  FaUsersCog,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

const menuItems = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: <FaTachometerAlt />,
  },
  {
    label: "Site Settings",
    path: "/admin/siteConfig",
    icon: <FaUserCog />, // unified icon for settings
  },
  {
    label: "Projects",
    icon: <FaProjectDiagram />,
    path: "/admin/projects",
  },
  {
    label: "Certificates",
    icon: <FaCertificate />,
    path: "/admin/certificates",
  },
  {
    label: "Skills",
    icon: <FaUsersCog />,
    path: "/admin/skills",
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <aside className="w-64 bg-white shadow-md flex flex-col fixed h-full">
      <div className="px-6 py-4 border-b font-bold text-lg">Admin Panel</div>
      <nav className="flex-1 px-4 py-6 overflow-y-auto">
        <ul className="flex flex-col gap-1">
          {menuItems.map((item) => (
            <li key={item.label}>
              <NavLink
                to={item.path}
                {...(item.path === "/admin" ? { end: true } : {})}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 font-medium ${
                    isActive ? "bg-cyan-100 text-cyan-700 font-semibold" : "text-gray-700"
                  }`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout button at bottom of sidebar */}
      <div className="px-6 py-4 border-t">
        <button
          onClick={handleLogout}
          className="w-full py-2 rounded bg-red-500 text-white hover:bg-red-600 transition"
          type="button"
          aria-label="Log Out"
        >
          Log Out
        </button>
      </div>
    </aside>
  );
}
