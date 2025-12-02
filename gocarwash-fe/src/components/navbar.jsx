import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Swal from "sweetalert2";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const navItems = [
    { name: "Beranda", to: "/" },
    { name: "Tentang Kami", to: "/about" },
    { name: "Layanan", to: "/services" },
  ];

  const handleProfileClick = () => {
    if (!token) {
      // Jika belum login → langsung navigate ke signin
      navigate("/signin");
      return;
    }

    navigate("/profile");
  };

  return (
    <nav className="w-full bg-white shadow-md fixed z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-sky-600">GoCarWash</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-lg font-medium items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-2 transition-all ${
                  isActive
                    ? "text-sky-600 font-semibold border-b-2 border-sky-600 pb-1"
                    : "text-gray-600 hover:text-sky-600"
                }`
              }>
              {item.name}
            </NavLink>
          ))}

          {/* Admin */}
          {role === "admin" && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `px-2 transition-all ${
                  isActive
                    ? "text-sky-600 font-semibold border-b-2 border-sky-600 pb-1"
                    : "text-gray-600 hover:text-sky-600"
                }`
              }>
              Admin
            </NavLink>
          )}

          {/* Profile / Login */}
          <button onClick={handleProfileClick} className="px-2 text-gray-600 hover:text-sky-600 transition-all">
            {token ? "Profile" : "Login"}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-sky-600" onClick={() => setOpen(!open)}>
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t shadow-sm py-4 space-y-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-6 text-lg ${isActive ? "text-sky-600 font-semibold" : "text-gray-600 hover:text-sky-600"}`
              }>
              {item.name}
            </NavLink>
          ))}

          {/* Admin mobile */}
          {role === "admin" && (
            <NavLink
              to="/admin"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-6 text-lg ${isActive ? "text-sky-600 font-semibold" : "text-gray-600 hover:text-sky-600"}`
              }>
              Admin
            </NavLink>
          )}

          {/* Profile / Login mobile */}
          <button
            onClick={() => {
              setOpen(false);
              handleProfileClick();
            }}
            className="block px-6 text-left text-lg text-gray-600 hover:text-sky-600 transition-all">
            {token ? "Profile" : "Login"}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
