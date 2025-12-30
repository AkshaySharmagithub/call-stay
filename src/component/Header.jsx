import { NavLink } from "react-router-dom";
import { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-black sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

    
        <div className="flex items-center gap-3">
          <div className="bg-yellow-400 p-2 rounded-full shadow-md">
            <img
      src="https://cdn-icons-png.flaticon.com/512/597/597177.png"
      alt="hotel logo"
      className="w-6 h-6"
    />
          </div>
          <h1 className="text-white text-2xl font-bold tracking-wide">
  Golden Stay
</h1>

        </div>

        <ul className="hidden md:flex gap-8 text-white">
          <li><NavLink to="/" className="hover:text-yellow-400">Home</NavLink></li>
          <li><NavLink to="/service" className="hover:text-yellow-400">Service</NavLink></li>
          <li><NavLink to="/room" className="hover:text-yellow-400">Room</NavLink></li>
          <li><NavLink to="/customer" className="hover:text-yellow-400">Customer</NavLink></li>
          <li><NavLink to="/signup" className="hover:text-yellow-400">Sign Up</NavLink></li>
        </ul>

    
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

    
      {open && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <ul className="flex flex-col items-center gap-6 py-6 text-white">
            <li onClick={() => setOpen(false)}>
              <NavLink to="/" className="hover:text-yellow-400">Home</NavLink>
            </li>
            <li onClick={() => setOpen(false)}>
              <NavLink to="/service" className="hover:text-yellow-400">Service</NavLink>
            </li>
            <li onClick={() => setOpen(false)}>
              <NavLink to="/room" className="hover:text-yellow-400">Room</NavLink>
            </li>
            <li onClick={() => setOpen(false)}>
              <NavLink to="/customer" className="hover:text-yellow-400">Customer</NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Header;
