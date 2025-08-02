import Navbar from "./../../Components/Navbar/Navbar.jsx";
import Button from "./../../Components/Button/Button.jsx";
import Card from "./../../Components/Card/Card.jsx";

function Home() {
  return (   
    <>
    <h1>Home</h1>
    <Navbar activeMenu="/"/>
    <Button title= "Save" varient="primary" size="sm" onClick={()=>{
      alert("Button Clicked");
    }}/>
    <Button title="Delete" varient="secondary" size="md" onClick={()=>{
      alert("Delete Button Clicked");
    }}/>
    <Button title="Cancel" varient="tartery" size="lg" onClick={()=>{
      alert("Cancel Button Clicked");
    }}/>
    
    <Card type={"video"} data="lecture 1" onClick={()=>{
      alert("video card clicked");
    }}/>
    <Card type={"tiger"} data="Tiger is a big cat" onClick={()=>{
      alert("Tiger card clicked");
    }}/>

    </>
  )
}

export default Home;
