import Navbar from "./../../Components/Navbar/Navbar.jsx";
import Button from "./../../Components/Button/Button.jsx";

function Contact() {
  return (
    <div>
      <h1>Contact</h1>
      <Navbar  activeMenu="/contact"/>
       <Button title="Remove" varient="secondary"/>
    <Button title="Reset" varient="tartery"/>
    </div>
  )
}

export default Contact;
