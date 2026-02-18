import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { RoleGuard } from "../Auth/RoleGuard";

export function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="w-64 border-r border-gray-200 bg-gray-50 flex flex-col p-6 min-h-screen">
      <div className="mb-10">
        <h1 className="text-xl font-bold text-gray-900 px-2">Admin Panel</h1>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `px-4 py-2 rounded font-medium text-sm ${
              isActive 
                ? "bg-blue-600 text-white" 
                : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          Users
        </NavLink>
        <RoleGuard allowedRoles={["ADMIN"]}>
        <NavLink 
          to="/user/create" 
          className={({ isActive }) => 
            `px-4 py-2 rounded font-medium text-sm ${
              isActive 
                ? "bg-blue-600 text-white" 
                : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          Add User
        </NavLink>
        </RoleGuard>
      </nav>

      <div className="pt-6 border-t border-gray-200">
        <button 
          onClick={logout}
          className="w-full text-left px-4 py-2 rounded text-sm font-medium text-red-600 hover:bg-red-50"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
