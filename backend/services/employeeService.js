const Employee = require("../models/Employee");

const createEmployee = async (employeeData) => {
  const employee = new Employee(employeeData);
  return await employee.save();
};

const getAllEmployees = async () => {
  return await Employee.find(
    {},
    {
      _id: 0,
      employeeId: 1,
      employeeName: 1,
      email:1,
      department: 1,
      salary: 1
    }
  );
};

const getEmployeeById = async (employeeId) => {
  return await Employee.findOne(
    { employeeId: employeeId },
    {
      _id: 0,
      employeeId: 1,
      employeeName: 1,
      email: 1,
      department: 1,
      salary: 1
    }
  );
};

module.exports = {
  createEmployee,
  getAllEmployees,
  getEmployeeById
};