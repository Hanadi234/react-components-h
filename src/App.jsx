import React from "react";
import Navbar from "./assets/components/Navbar";
import Card from "./assets/components/Card";
import User from "./assets/components/User";
const menus = {
  menu1: "Home",
  menu2: "About",
  menu3: "Contact"
};

function App() {
  return (
    <div>
      <Navbar {...menus} />
      <h1>Welcome to my React APP</h1>
      <User Name="Hanadi" Email="hanadi@gmail.com" Role="Admin" />
      <Card title="Card Title" description="This is a description." buttonText="Click Me" />
    </div>
  );
}
export default App;