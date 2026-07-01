import { useState } from "react";

function EmployeeForm({ addEmployee }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("Present");
  const [joiningDate, setJoiningDate] = useState("");
  const [salary, setSalary] = useState("");

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    // Name Validation
    if (!name.trim()) {
      newErrors.name = "Employee name is required";
    }

    // Email Validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      newErrors.email = "Invalid email address";
    }

    // Phone Validation
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    // Role Validation
    if (!role.trim()) {
      newErrors.role = "Role is required";
    }

    // Department Validation
    if (!department) {
      newErrors.department = "Department is required";
    }

    // Joining Date Validation
    if (!joiningDate) {
      newErrors.joiningDate = "Joining date is required";
    }

    // Salary Validation
    if (!salary) {
      newErrors.salary = "Salary is required";
    } else if (salary <= 0) {
      newErrors.salary = "Salary must be greater than 0";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name,
      email,
      phone,
      role,
      department,
      status,
      joiningDate,
      salary,
    };

    addEmployee(newEmployee);

    // Reset Form
    setName("");
    setEmail("");
    setPhone("");
    setRole("");
    setDepartment("");
    setStatus("Present");
    setJoiningDate("");
    setSalary("");
    setErrors({});
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-sm"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {/* Name */}
        <div>
          <input
            type="text"
            placeholder="Employee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`w-full rounded-2xl border p-3 outline-none ${
              errors.name
                ? "border-red-500"
                : "border-slate-300 focus:border-teal-500"
            }`}
          />

          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            placeholder="Employee Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full rounded-2xl border p-3 outline-none ${
              errors.email
                ? "border-red-500"
                : "border-slate-300 focus:border-teal-500"
            }`}
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={`w-full rounded-2xl border p-3 outline-none ${
              errors.phone
                ? "border-red-500"
                : "border-slate-300 focus:border-teal-500"
            }`}
          />

          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
          )}
        </div>

        {/* Role */}
        <div>
          <input
            type="text"
            placeholder="Employee Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={`w-full rounded-2xl border p-3 outline-none ${
              errors.role
                ? "border-red-500"
                : "border-slate-300 focus:border-teal-500"
            }`}
          />

          {errors.role && (
            <p className="mt-1 text-sm text-red-500">{errors.role}</p>
          )}
        </div>

        {/* Department */}
        <div>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className={`w-full rounded-2xl border p-3 outline-none ${
              errors.department
                ? "border-red-500"
                : "border-slate-300 focus:border-teal-500"
            }`}
          >
            <option value="">Select Department</option>

            <option value="HR">HR</option>

            <option value="Engineering">Engineering</option>

            <option value="Sales">Sales</option>

            <option value="Marketing">Marketing</option>

            <option value="Finance">Finance</option>
          </select>

          {errors.department && (
            <p className="mt-1 text-sm text-red-500">{errors.department}</p>
          )}
        </div>

        {/* Status */}
        <div>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 p-3 outline-none focus:border-teal-500"
          >
            <option value="Present">Present</option>

            <option value="Absent">Absent</option>

            <option value="Leave">Leave</option>
          </select>
        </div>

        {/* Joining Date */}
        <div>
          <input
            type="date"
            placeholder="Joining Date"
            value={joiningDate}
            onChange={(e) => setJoiningDate(e.target.value)}
            className={`w-full rounded-2xl border p-3 outline-none ${
              errors.joiningDate
                ? "border-red-500"
                : "border-slate-300 focus:border-teal-500"
            }`}
          />

          {errors.joiningDate && (
            <p className="mt-1 text-sm text-red-500">{errors.joiningDate}</p>
          )}
        </div>

        {/* Salary */}
        <div>
          <input
            type="number"
            placeholder="Salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className={`w-full rounded-2xl border p-3 outline-none ${
              errors.salary
                ? "border-red-500"
                : "border-slate-300 focus:border-teal-500"
            }`}
          />

          {errors.salary && (
            <p className="mt-1 text-sm text-red-500">{errors.salary}</p>
          )}
        </div>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="mt-6 rounded-2xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
      >
        Add Employee
      </button>
    </form>
  );
}

export default EmployeeForm;
