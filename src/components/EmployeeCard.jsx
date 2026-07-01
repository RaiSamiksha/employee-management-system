import { useState } from "react";

function EmployeeCard({ employee, deleteEmployee, updateEmployee }) {
  const [showDetails, setShowDetails] = useState(false);

  const [isEditing, setIsEditing] = useState(false);

  const [editedEmployee, setEditedEmployee] = useState({
    ...employee,
  });

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditedEmployee({
      ...editedEmployee,
      [name]: value,
    });
  };

  // Save Updated Employee
  const handleUpdate = () => {
    updateEmployee(editedEmployee);

    setIsEditing(false);
  };

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {employee.name}
          </h2>

          <p className="text-slate-500">{employee.role}</p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="rounded-xl bg-slate-900 px-4 py-2 text-white"
          >
            {showDetails ? "Hide Details" : "Details"}
          </button>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="rounded-xl bg-yellow-500 px-4 py-2 text-white"
          >
            {isEditing ? "Cancel" : "Update"}
          </button>

          <button
            onClick={() => deleteEmployee(employee.id)}
            className="rounded-xl bg-red-500 px-4 py-2 text-white"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Details Section */}
      {showDetails && !isEditing && (
        <div className="mt-6 grid gap-4 rounded-2xl bg-slate-50 p-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Email</p>

            <p className="font-medium text-slate-900">{employee.email}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Phone</p>

            <p className="font-medium text-slate-900">{employee.phone}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Department</p>

            <p className="font-medium text-slate-900">{employee.department}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Status</p>

            <p className="font-medium text-slate-900">{employee.status}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Joining Date</p>

            <p className="font-medium text-slate-900">{employee.joiningDate}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Salary</p>

            <p className="font-medium text-slate-900">₹ {employee.salary}</p>
          </div>
        </div>
      )}

      {/* Edit Section */}
      {isEditing && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input
            type="text"
            name="name"
            value={editedEmployee.name}
            onChange={handleChange}
            placeholder="Name"
            className="rounded-2xl border border-slate-300 p-3"
          />

          <input
            type="email"
            name="email"
            value={editedEmployee.email}
            onChange={handleChange}
            placeholder="Email"
            className="rounded-2xl border border-slate-300 p-3"
          />

          <input
            type="text"
            name="phone"
            value={editedEmployee.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="rounded-2xl border border-slate-300 p-3"
          />

          <input
            type="text"
            name="role"
            value={editedEmployee.role}
            onChange={handleChange}
            placeholder="Role"
            className="rounded-2xl border border-slate-300 p-3"
          />

          <input
            type="text"
            name="department"
            value={editedEmployee.department}
            onChange={handleChange}
            placeholder="Department"
            className="rounded-2xl border border-slate-300 p-3"
          />

          <select
            name="status"
            value={editedEmployee.status}
            onChange={handleChange}
            className="rounded-2xl border border-slate-300 p-3"
          >
            <option value="Present">Present</option>

            <option value="Absent">Absent</option>

            <option value="Leave">Leave</option>
          </select>

          <input
            type="date"
            name="joiningDate"
            value={editedEmployee.joiningDate}
            onChange={handleChange}
            className="rounded-2xl border border-slate-300 p-3"
          />

          <input
            type="number"
            name="salary"
            value={editedEmployee.salary}
            onChange={handleChange}
            placeholder="Salary"
            className="rounded-2xl border border-slate-300 p-3"
          />

          <button
            onClick={handleUpdate}
            className="rounded-2xl bg-teal-600 px-5 py-3 text-white"
          >
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
}

export default EmployeeCard;
