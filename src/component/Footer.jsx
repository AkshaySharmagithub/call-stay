import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 sm:grid-cols-2 md:grid-cols-4">

    
        <div>
          <h2 className="text-white text-2xl font-bold mb-4">
            Landing
          </h2>
          <p className="text-sm leading-relaxed">
            Luxury rooms and premium hotel services for a comfortable
            and memorable stay.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-yellow-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/service" className="hover:text-yellow-400 transition">
                Service
              </Link>
            </li>
            <li>
              <Link to="/room" className="hover:text-yellow-400 transition">
                Room
              </Link>
            </li>
            <li>
              <Link to="/customer" className="hover:text-yellow-400 transition">
                Customer
              </Link>
            </li>
          </ul>
        </div>

    
        <div>
          <h3 className="text-white font-semibold mb-4">
            Contact
          </h3>
          <p className="text-sm">akshaysharma@landing.com</p>
          <p className="text-sm mt-2">7297961547</p>
        </div>

    
        <div>
          <h3 className="text-white font-semibold mb-4">
            Location
          </h3>
          <p className="text-sm leading-relaxed">
            Alwar, Rajasthan <br />
            India
          </p>
        </div>
      </div>

    
      <div className="border-t border-gray-800 text-center py-4 text-sm">
        © 2025 Landing. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
