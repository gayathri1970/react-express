import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEmployeeById, updateEmployee } from "../api";
import "../App.css";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    password: "",
    imageUrl: "",
    role: "",
  });
  const [isFake, setIsFake] = useState(false);

  useEffect(() => {
    async function getEmployee() {
      try {
        const data = await getEmployeeById(id);
        if (data && data.name) {
          setForm({
            name: data.name || "",
            password: data.password || "",
            imageUrl: data.imageUrl || "",
            role: data.role || "",
          });
        } else {
          throw new Error("Not found in API");
        }
      } catch (error) {
        // fallback to fake data
        const fake = fakeEmployees.find((e) => e._id === id);
        if (fake) {
          setForm(fake);
          setIsFake(true);
        }
      }
    }
    getEmployee();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isFake) {
      alert("This is a fake employee — changes won’t be saved to backend!");
      navigate("/");
      return;
    }
    await updateEmployee(id, form);
    navigate("/");
  };

  return (
    <div className="edit-employee-container">
      <h2>Edit Employee</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter employee name"
          required
        />
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter password"
        />
        <input
          type="text"
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
          placeholder="Enter image URL"
        />
        <input
          type="text"
          name="role"
          value={form.role}
          onChange={handleChange}
          placeholder="Enter role"
        />
        <button type="submit">Update Employee</button>
      </form>
    </div>
  );
};

export default EditEmployee;
