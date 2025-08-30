// Navbar.jsx
import { FiSettings } from "react-icons/fi"; // Settings icon
import { FaUserCircle } from "react-icons/fa"; // Profile icon

export default function Navbar() {
  return (
    <nav className="w-full bg-gray-100  px-4 py-3 flex justify-between items-center shadow-md border-b border-gray-200">
      <h1 className="text-xl font-bold text-gray-900 ">My App</h1>

      <div className="flex items-center gap-4">
        {/* Settings */}
        <button className="flex items-center gap-1 text-gray-700  ">
          <FiSettings size={20} />
          <span className="hidden sm:inline text-black">Settings</span>
        </button>

        {/* Profile Icon */}
        <button className="text-gray-700  ">
          <FaUserCircle size={28} />
        </button>
      </div>
    </nav>
  );
}
