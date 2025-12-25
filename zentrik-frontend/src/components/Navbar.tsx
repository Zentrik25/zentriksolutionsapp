import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo.svg";
import {
  Home,
  Info,
  Layers,
  BriefcaseBusiness,
  IdCard
} from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        {/* LOGO */}
        <Link to="/" className="logo-wrap">
          <img
            src={logo}
            alt="Zentrik Solutions"
            className="logo-img"
          />
        </Link>

        {/* NAVIGATION */}
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className="nav-item">
            <Home size={18} />
            <span>Home</span>
          </NavLink>

          <NavLink to="/about" className="nav-item">
            <Info size={18} />
            <span>About</span>
          </NavLink>

          <NavLink to="/services" className="nav-item">
            <BriefcaseBusiness size={18} />
            <span>Services</span>
          </NavLink>

          <NavLink to="/industries" className="nav-item">
            <Layers size={18} />
            <span>Industries</span>
          </NavLink>

          <NavLink to="/contact" className="nav-item">
            <IdCard size={18} />
            <span>Contact</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
