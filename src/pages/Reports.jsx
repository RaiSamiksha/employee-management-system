import Sidebar from "../components/Sidebar";

import Header from "../components/Header";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function Reports() {
  // Get Employees
  const employees = JSON.parse(localStorage.getItem("employees")) || [];

  // Salary Calculations
  const totalPayroll = employees.reduce(
    (total, employee) => total + Number(employee.salary || 0),
    0,
  );

  const averageSalary =
    employees.length > 0 ? Math.floor(totalPayroll / employees.length) : 0;

  const highestSalary =
    employees.length > 0
      ? Math.max(...employees.map((employee) => Number(employee.salary)))
      : 0;

  // Department Counts
  const departmentCounts = {};

  employees.forEach((employee) => {
    const department = employee.department;

    if (departmentCounts[department]) {
      departmentCounts[department] += 1;
    } else {
      departmentCounts[department] = 1;
    }
  });

  const departmentData = Object.keys(departmentCounts).map((department) => ({
    name: department,
    value: departmentCounts[department],
  }));

  // Status Data
  const statusData = [
    {
      name: "Present",
      employees: employees.filter((employee) => employee.status === "Present")
        .length,
    },
    {
      name: "Absent",
      employees: employees.filter((employee) => employee.status === "Absent")
        .length,
    },
    {
      name: "Leave",
      employees: employees.filter((employee) => employee.status === "Leave")
        .length,
    },
  ];

  const COLORS = ["#14b8a6", "#f59e0b", "#ef4444", "#3b82f6", "#8b5cf6"];

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1">
        {/* Header */}
        <Header
          title="Reports"
          description="Analyze employee statistics, payroll, departments, and attendance."
        />

        {/* Page Content */}
        <section className="p-6">
          {/* Top Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            {/* Total Payroll */}
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Total Payroll</p>

              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                ₹ {totalPayroll}
              </h2>
            </div>

            {/* Average Salary */}
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Average Salary</p>

              <h2 className="mt-3 text-3xl font-bold text-teal-600">
                ₹ {averageSalary}
              </h2>
            </div>

            {/* Highest Salary */}
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Highest Salary</p>

              <h2 className="mt-3 text-3xl font-bold text-cyan-600">
                ₹ {highestSalary}
              </h2>
            </div>
          </div>

          {/* Charts */}
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {/* Department Pie Chart */}
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <div>
                <p className="text-sm font-medium text-teal-600">Departments</p>

                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                  Employee Distribution
                </h3>
              </div>

              <div className="mt-6 h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={120}
                      label
                    >
                      {departmentData.map((entry, index) => (
                        <Cell
                          key={index}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Attendance Chart */}
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <div>
                <p className="text-sm font-medium text-teal-600">Attendance</p>

                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                  Employee Status
                </h3>
              </div>

              <div className="mt-6 h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={statusData}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Bar
                      dataKey="employees"
                      fill="#14b8a6"
                      radius={[10, 10, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Employee Table */}
          <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
            <div>
              <p className="text-sm font-medium text-teal-600">
                Employee Records
              </p>

              <h3 className="mt-1 text-2xl font-bold text-slate-900">
                Employee Details Table
              </h3>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-left">
                    <th className="pb-4 text-sm font-semibold text-slate-600">
                      Name
                    </th>

                    <th className="pb-4 text-sm font-semibold text-slate-600">
                      Department
                    </th>

                    <th className="pb-4 text-sm font-semibold text-slate-600">
                      Role
                    </th>

                    <th className="pb-4 text-sm font-semibold text-slate-600">
                      Status
                    </th>

                    <th className="pb-4 text-sm font-semibold text-slate-600">
                      Salary
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id} className="border-b border-slate-100">
                      <td className="py-4 text-slate-900">{employee.name}</td>

                      <td className="py-4 text-slate-600">
                        {employee.department}
                      </td>

                      <td className="py-4 text-slate-600">{employee.role}</td>

                      <td className="py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            employee.status === "Present"
                              ? "bg-green-100 text-green-700"
                              : employee.status === "Absent"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {employee.status}
                        </span>
                      </td>

                      <td className="py-4 font-medium text-slate-900">
                        ₹ {employee.salary}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Reports;
