import React from 'react';
import './Navbar.css';
import { assets } from "../../assets/assets/admin_assets/assets";


const Navbar = () => {
  return (
    <div className="Navbar">
      <img src={assets.logo} alt="Logo" className="logo" />

      <ul className="navbar-menu">
        <li>Home</li>
        <li>Menu</li>
        <li>Mobile App</li>
        <li>Contact Us</li>
      </ul>

      <div className="navbar-right">
        <div className="navbar-search-icon">
          <img src={assets.search_icon} alt="Search" />
        </div>

        <div className="navbar-basket-icon">
          <img src={assets.basket_icon} alt="Basket" />
          <div className="dot"></div>
        </div>

        <button className="sign-in-btn">Sign In</button>
      </div>
    </div>
  );
};

export default Navbar;
