import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-lg min-h-screen">
      <div className="h-16 flex items-center px-6 font-bold text-lg border-b">
        Admin Panel
      </div>

      <nav className="p-4 space-y-1 text-sm">
        <Item to="/" label="Dashboard" icon="📊" end />
        <Item to="/booking" label="Booking" icon="📅" />
        <Item to="/users" label="Users" icon="👤" />
        <Item to="/settings" label="Settings" icon="⚙️" />
      </nav>
    </aside>
  );
}

function Item({ to, label, icon, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 rounded-lg transition ${
          isActive
            ? "bg-blue-500 text-white"
            : "text-gray-700 hover:bg-gray-100"
        }`
      }
    >
      <span>{icon}</span>
      {label}
    </NavLink>
  );
}
