import profile from "../assets/profile.jpg";
import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';


function Navbar() {
return (
<nav className="navbar">
<h2 className="logo">My Portfolio</h2>
<ul>
<li><Link to="/">Home</Link></li>
<li><Link to="/about">About</Link></li>
<li><Link to="/projects">Projects</Link></li>
<li><Link to="/contact">Contact</Link></li>
</ul>
</nav>

);
}

<img 
  src={profile} 
  alt="Logo"
  style={{ width: "50px", height: "50px", borderRadius: "50%" }}
/>
export default Navbar;

