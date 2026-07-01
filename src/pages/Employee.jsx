import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

function Employees() {
  // Load From localStorage
  const [employees, setEmployees] = useState(() => {
    const storedEmployees = localStorage.getItem("employees");

    return storedEmployees ? JSON.parse(storedEmployees) : [];
  });

  // Save To localStorage
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // Add Employee
  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);
  };

  // Delete Employee
  const deleteEmployee = (id) => {
    const updatedEmployees = employees.filter((employee) => employee.id !== id);

    setEmployees(updatedEmployees);
  };

  // Update Employee
  const updateEmployee = (updatedEmployee) => {
    const updatedEmployees = employees.map((employee) =>
      employee.id === updatedEmployee.id ? updatedEmployee : employee,
    );

    setEmployees(updatedEmployees);
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1">
        {/* Header */}
        <Header
          title="Employees"
          description="Manage employee records, update details, and monitor workforce information."
        />

        {/* Content */}
        <section className="p-6">
          {/* Page Title */}
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Employee Management
            </h1>

            <p className="mt-2 text-slate-500">
              Add, update, and manage employee records.
            </p>
          </div>

          {/* Form */}
          <div className="mt-6">
            <EmployeeForm addEmployee={addEmployee} />
          </div>

          {/* Employee List */}
          <div className="mt-6">
            <EmployeeList
              employees={employees}
              deleteEmployee={deleteEmployee}
              updateEmployee={updateEmployee}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default Employees;
