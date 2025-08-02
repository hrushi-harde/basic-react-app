import video from "./../../Components/Card/video.png";
import notes from "./../../Components/Card/notes.png/";

const cardStyle= {
    width: "400px",
    border: "1px solid black",
    borderRadius: "10px",
    padding: "15px",
    display: "flex",
    flexDirection: "column",
  
}
const cardImgStyle ={
    width: "50%",
    height: "50px",
    borderRadius: "10px",
    objectFit: "contain",
    marginBottom: "10px",
    borderRadius: "8px 8px 0 0",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
}

function Card({ type, data,onClick }) {
  return (
    <div style={cardStyle}> 
        <img style={cardImgStyle} src={type== "video" ? video : notes } onClick={onClick}/>
        {data}
    </div>
  )
}

export default Card;
