const employeeService = require("../services/employeeService");

const createEmployee = async (req, res) => {
  try {
    const data = req.body;

    // console.log("Received employee data:", data);

    const savedEmployee = await employeeService.createEmployee(data);

    res.status(201).json({
      message: "Employee created successfully",
      employeeId: savedEmployee.employeeId
    });

  } catch (error) {

    // duplicate employeeId
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Employee ID already exists"
      });
    }

    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getAllEmployees = async (req, res) => {
  try {
    const employees = await employeeService.getAllEmployees();
    res.json(employees);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getEmployeeById = async (req, res) => {
  try {

    const employeeId = req.params.employeeId;

    const employee = await employeeService.getEmployeeById(employeeId);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.json(employee);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createEmployee,
  getAllEmployees,
  getEmployeeById
};