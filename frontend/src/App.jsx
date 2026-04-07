import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreateEmployee from './pages/CreateEmployee'
import EmployeeDatas from './pages/EmployeeDatas'
import ShowEmployeeData from './pages/ShowEmployeeData'

function App() {
  

  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EmployeeDatas/>} />
        <Route path="/createEmployee" element={<CreateEmployee/>} />
        <Route path="/employeeDetails" element={<ShowEmployeeData/>} />
      </Routes>
    </BrowserRouter>
    // <>
    //   <EmployeeDatas/>
    //   <CreateEmployee/>
    //   <ShowEmployeeData/>
    // </>
  )
}

export default App
