import "./../Navbar/Navbar.css";
import { Link } from "react-router"
function Navbar({activeMenu}) {
  return (
    <div className="Navbar">
      <Link to="./" className= {activeMenu=="/" ? "active" : ""}>Home </Link>
      <Link to="/about"className= {activeMenu=="/about" ? "active" : ""}> About</Link>
      <Link to="/contact" className= {activeMenu=="/contact" ? "active" : ""}>Contact</Link>
    </div>
  )
}

export default Navbar;
