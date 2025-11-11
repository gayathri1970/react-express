import { useEffect, useState } from "react";
import { getEmployees } from "../api";
import { Link } from "react-router-dom";
import "../App.css";


const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
  async function fetchEmployees() {
    const data = await getEmployees();
    setEmployees(data);
  }
  fetchEmployees();
}, []); 


  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}> All Employees</h2>
      <div className="employee-list">
        {employees.map((emp) => (
          <div key={emp._id} className="employee-card">
            <img src={emp.imageUrl} alt={emp.name} />
            <h3>{emp.name}</h3>
            <p>{emp.role}</p>
            <div className="employee-actions">
  <Link to={`/employee/${emp._id}`} className="view">
     View
  </Link>
  <Link to={`/edit/${emp._id}`} className="edit">
     Edit
  </Link>
  <Link to={`/delete/${emp._id}`} className="delete">
     Delete
  </Link>
</div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeList;
