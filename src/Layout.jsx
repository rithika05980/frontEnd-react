import { Link, Outlet } from "react-router-dom";
import { useState } from "react";
import "./Layout.css";

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="layout">

      <div className="mobile-navbar">
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          ☰
        </button>
        <h3>Tasks</h3>
      </div>

      
      <div className={`sidebar ${open ? "show" : ""}`}>
        <h3>Tasks</h3>

        <Link to="/todo">Todo</Link>

        <Link to="/calculator">Calculator</Link>

        <Link to="/create">Crud</Link>

        <Link to="/WeatherApp">WeatherApp</Link>

        <Link to="/Dashboard">Dashboard</Link>

        <Link to="/form">Form</Link>

        <Link to="/inventorymanagement">InventoryManagement</Link>
      </div>

     
      <div className="content">
        <Outlet />
      </div>

      
    </div>
  );
}