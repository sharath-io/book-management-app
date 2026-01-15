import { Link, NavLink } from "react-router-dom";
import { menuItems } from "../utils/constants.jsx";

const Sidebar = () => {
  return (
    <div className="p-6 bg-gray-800 w-full md:w-64 md:min-h-screen text-white text-center">
      <div className="text-2xl mb-10">
        <Link to="/dashboard">Book Management</Link>
      </div>
      <nav>
        <ul className="space-y-4">
          {menuItems.map(({ label, icon, path }) => (
            <li key={label}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `block bg-gray-700 p-3 rounded-md transition-all duration-300 tracking-wide  ${
                    isActive ? "bg-purple-500" : ""
                  }`
                }
              >
                <div className="flex items-center">
                  {icon} {label}
                </div>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-5 md:mt-20">
        <div className="p-2 text-center">
          <p>Logged in with email:</p>
          <p className="text-sm font-semibold">alex@example.com</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
