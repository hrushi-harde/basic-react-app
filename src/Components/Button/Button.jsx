import "./Button.css";

function Button({ title, varient, size, onClick }) {
  return (
    <div>
      <button className={`btn-${varient} ${size}`} onClick={onClick}>{title}</button>
    </div>
  )
}
export default Button;
