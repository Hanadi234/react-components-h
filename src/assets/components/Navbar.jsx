
function Navbar({title, menu1, menu2, menu3}) {
  return (
    <nav style={{display: "flex",
    // justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#323b08ff",
    color: "white"}}>
      <h2>{title}</h2>
      <ul style={{ display: "flex",
    listStyle: "none",
    gap: "15px"}}>
        <li>{menu1}</li>
        <li>{menu2}</li>
        <li>{menu3}</li>
      </ul>
    </nav>
  );
};
export default Navbar;
