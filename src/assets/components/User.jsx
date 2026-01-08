
function User ({Name, Email, Role}){
  return (
    <div style={{ border: "1px solid #545814ff",
    padding: "15px",
    width: "250px"}}>
      <p>Name:{Name}</p>
      <p>Email: {Email}</p>
      <p>Role: {Role}</p>
    </div>
  );
};
export default User;