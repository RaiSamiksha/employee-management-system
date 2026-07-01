import EmployeeCard from "./EmployeeCard";

function EmployeeList({ employees, deleteEmployee, updateEmployee }) {
  return (
    <div className="grid gap-4">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          deleteEmployee={deleteEmployee}
          updateEmployee={updateEmployee}
        />
      ))}
    </div>
  );
}

export default EmployeeList;
