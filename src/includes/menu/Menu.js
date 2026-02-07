import { Link } from "react-router-dom";

function Menu() {
  return (
    <div id="menu">
      <Link to="/" className="menu-box">Home</Link>
      <Link to="/about" className="menu-box">About Us</Link>
      <Link to="/contact" className="menu-box">Contact Us</Link>
      <Link to="/gallery" className="menu-box">Gallery</Link>
      <Link to="/login" className="menu-box">Login</Link>
    </div>
  );
}

export default Menu;
