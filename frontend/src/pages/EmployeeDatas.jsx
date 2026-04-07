import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllEmployees } from "../services/employeeApi";
import "../css/EmployeeDatas.css";

export default function EmployeeDatas() {

  const navigate = useNavigate();

  const [totalEmployees, setTotalEmployees] = useState(0);
  const [departments, setDepartments] = useState(0);
  const [newThisMonth, setNewThisMonth] = useState(0);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getAllEmployees();

      // Total employees
      setTotalEmployees(data.length);

      // Unique departments
      const uniqueDepts = new Set(data.map(emp => emp.department));
      setDepartments(uniqueDepts.size);

      // New this month (using createdAt from timestamps)
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();
      const newCount = data.filter(emp => {
        const created = new Date(emp.createdAt);
        return created.getMonth() === currentMonth && created.getFullYear() === currentYear;
      }).length;
      setNewThisMonth(newCount);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="home-page">

      <h1 className="home-title">Employee Management System</h1>
      <p className="home-subtitle">Manage your workforce efficiently and effortlessly</p>

      <div className="home-actions">
        <button onClick={() => navigate("/createEmployee")} >
          <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="16"></line>
            <line x1="8" y1="12" x2="16" y2="12"></line>
          </svg>
          Create Employee
        </button>

        <button onClick={() => navigate("/employeeDetails")} >
          <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          View Employees
        </button>
      </div>

      {/* Dashboard cards - Real data */}
      <div className="stats">

        <div className="stat-card">
          <h3>Total Employees</h3>
          <p>{totalEmployees}</p>
        </div>

        <div className="stat-card">
          <h3>Departments</h3>
          <p>{departments}</p>
        </div>

        <div className="stat-card">
          <h3>New This Month</h3>
          <p>{newThisMonth}</p>
        </div>

      </div>

      {/* Features Section */}
      <div className="features">

        <h2>System Features</h2>

        <ul>
          <li>Create new employees</li>
          <li>View all employees</li>
          <li>Search employee by name</li>
          <li>Future support for edit & delete</li>
          <li>API ready structure for backend</li>
          <li>Clean and professional UI</li>
        </ul>

      </div>

    </div>
  );
}