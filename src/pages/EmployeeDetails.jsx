// import { useParams } from "react-router-dom";
// import { getEmployeeById } from "../api";
// import { useEffect, useState } from "react";

// const EmployeeDetails = () => {
//   const [employee, setEmployee] = useState({});
//   const { id } = useParams();
//   // console.log(id);
//   useEffect(() => {
//     async function getEmployee() {
//       const data = await getEmployeeById(id);
//       setEmployee(data);
//     }
//     getEmployee();
//   }, []);

//   return (
//     <div>
//       <h2>name- {emp.name}</h2>
//       <p>role - {emp.role}</p>
//     </div>
//   );
// };

// export default EmployeeDetails;
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getEmployeeById } from "../api";
import "../App.css";

const EmployeeDetails = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const data = await getEmployeeById(id);
        setEmployee(data);
      } catch (error) {
        console.error("Error fetching employee:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id]);

  if (loading) {
    return <h3 style={{ textAlign: "center" }}>Loading...</h3>;
  }

  if (!employee) {
    return <h3 style={{ textAlign: "center" }}>Employee not found 😕</h3>;
  }

  return (
    <div className="employee-details">
      <div className="employee-card">
        <img src={employee.imageUrl} alt={employee.name} />
        <h2>{employee.name}</h2>
        <p><strong>Role:</strong> {employee.role}</p>
      </div>
    </div>
  );
};

export default EmployeeDetails;
