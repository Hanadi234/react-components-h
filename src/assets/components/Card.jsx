function Card({ title, description, buttonText }) {
  return (
    <div style={{border: "1px solid #56a026ff",
    padding: "19px",
    margin: "10px",
    width: "200px"}}>
      <h2>{title}</h2>
      <p>{description}</p>
      <button style={{ padding: "8px 15px", backgroundColor: "#296d0eff", color: "white", borderRadius: "4px", cursor: "pointer" }}>{buttonText}</button>
    </div>
  );
};
export default Card;