const express = require("express");
const router = express.Router();

const employeeController = require("../controllers/employeeController");

// create employee
router.post("/employees", employeeController.createEmployee);

// get all employees
router.get("/employees", employeeController.getAllEmployees);

// get single employee
router.get("/employees/:employeeId", employeeController.getEmployeeById);

module.exports = router;