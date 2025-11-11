import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import "./App.css";

const AppLayout = () => {
  const location = useLocation();

  return (
    <div>
      <header>
        <div className="container">
          <h1>Employee Dashboard</h1>
          <nav>
            <Link to="/">All Employees</Link>
            <Link to="/add">Add Employee</Link>
          </nav>
        </div>
      </header>

      <main>
        <Outlet key={location.key} />
      </main>

      <footer>© 2025 Employee Management System</footer>
    </div>
  );
};

export default AppLayout;
