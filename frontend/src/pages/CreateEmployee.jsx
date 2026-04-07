import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { createEmployee } from "../services/employeeApi";
import "../css/CreateEmployee.css";

export default function CreateEmployee() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    password: "",
    department: "",
    salary: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const payload = {
        employeeId: form.id,
        employeeName: form.name,
        email: form.email,
        password: form.password,
        department: form.department,
        salary: Number(form.salary)
      };

      await createEmployee(payload);

      toast.success("Employee created successfully");

      setForm({
        id: "",
        name: "",
        email: "",
        password: "",
        department: "",
        salary: ""
      });

    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to create employee");
    }
  };

  return (
    <div className="page">
      <Toaster position="top-right" />

      <button className="back-btn" onClick={() => navigate("/")}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Back
      </button>

      <h2>Employee Registration</h2>

      <div className="card">

        <form onSubmit={handleSubmit}>

          <div className="field">
            <input
              type="text"
              name="id"
              required
              value={form.id}
              onChange={handleChange}
            />
            <label>Employee ID</label>
            <span></span>
          </div>

          <div className="field">
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
            />
            <label>Full Name</label>
            <span></span>
          </div>

          <div className="field">
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
            />
            <label>Email</label>
            <span></span>
          </div>

          <div className="field">
            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
            />
            <label>Password</label>
            <span></span>
          </div>

          <div className="field">
            <input
              type="text"
              name="department"
              required
              value={form.department}
              onChange={handleChange}
            />
            <label>Department</label>
            <span></span>
          </div>

          <div className="field">
            <input
              type="number"
              name="salary"
              required
              value={form.salary}
              onChange={handleChange}
            />
            <label>Salary</label>
            <span></span>
          </div>

          <button>Create Employee</button>

        </form>
      </div>
    </div>
  );
}