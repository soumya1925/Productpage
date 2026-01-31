import { useState } from "react";
import { FaAngleDown, FaBars, FaTimes } from "react-icons/fa";
import "../../styles/NavBar.css"

export default function Navbar(){

    const [menuOpen, setMenuOpen] = useState(false);


    return(
        <>
        <nav className="navbar">
  <div className="logo">APURA</div>

  {/* Hamburger */}
  <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
    {menuOpen ? <FaTimes /> : <FaBars />}
  </div>

  <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
    <li className="nav-item">
      Products <span className="arrow"><FaAngleDown /></span>
    </li>

    <li className="nav-item">
      Road Map <span className="arrow"><FaAngleDown /></span>
    </li>

    <li>Our Mission</li>
    <li>For Devs</li>
    <li>Contact Us</li>
  </ul>
</nav>
        
        </>
    )
}