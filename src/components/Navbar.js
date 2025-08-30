import { NavLink } from "react-router-dom";
import LogOut from "./authentication/LogOut";

import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar-container">
      <h2 className="navbar-title">FitApp</h2>
      <nav>
        <ul className="navbar-menu">
          <li>
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) => 
                `navbar-link ${isActive ? "active" : ""}`
              }
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/products" 
              className={({ isActive }) => 
                `navbar-link ${isActive ? "active" : ""}`
              }
            >
              Products
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/account"
              className={({ isActive }) => 
                `navbar-link ${isActive ? "active" : ""}`
            }
            >
              Account
            </NavLink>
          </li>
        </ul>
      </nav>
      <LogOut/>
    </div>
  );
};

export default Navbar;
