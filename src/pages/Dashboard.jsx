import Sidebar from "../components/Sidebar";

import Header from "../components/Header";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  // Get Employees From localStorage
  const employees = JSON.parse(localStorage.getItem("employees")) || [];

  // Employee Counts
  const totalEmployees = employees.length;

  const presentEmployees = employees.filter(
    (employee) => employee.status === "Present",
  ).length;

  const absentEmployees = employees.filter(
    (employee) => employee.status === "Absent",
  ).length;

  const leaveEmployees = employees.filter(
    (employee) => employee.status === "Leave",
  ).length;

  // Chart Data
  const attendanceData = [
    {
      name: "Present",
      employees: presentEmployees,
    },
    {
      name: "Absent",
      employees: absentEmployees,
    },
    {
      name: "Leave",
      employees: leaveEmployees,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <div className="flex min-h-screen flex-col lg:flex-row">
        {/* Sidebar */}
        <Sidebar />
        {/* Main Content */}
        <main className="flex-1">
          {/* Header */}
          <Header description="Monitor employee attendance, leave requests, and workforce statistics from a single dashboard interface." />

          {/* Dashboard Section */}
          <section className="px-4 py-6 sm:px-6 lg:px-8">
            {/* Employee Stats */}
            <div className="grid gap-4 md:grid-cols-4">
              <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm text-slate-500">Total Employees</p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {totalEmployees}
                </p>

                <p className="mt-1 text-sm text-slate-500">Company workforce</p>
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm text-slate-500">Present</p>

                <p className="mt-2 text-3xl font-bold text-green-600">
                  {presentEmployees}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Employees working today
                </p>
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm text-slate-500">Absent</p>

                <p className="mt-2 text-3xl font-bold text-red-500">
                  {absentEmployees}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Not available today
                </p>
              </div>

              <div className="rounded-3xl bg-gradient-to-br from-teal-500 to-cyan-500 p-5 text-white shadow-lg shadow-teal-500/20">
                <p className="text-sm text-teal-50/90">On Leave</p>

                <p className="mt-2 text-3xl font-bold">{leaveEmployees}</p>

                <p className="mt-1 text-sm text-teal-50/90">
                  Approved leave requests
                </p>
              </div>
            </div>

            {/* Dashboard Overview */}
            <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-teal-600">Workspace</p>

                  <h3 className="text-xl font-semibold text-slate-900">
                    Dashboard overview
                  </h3>
                </div>

                <span className="inline-flex w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                  Employee Management System
                </span>
              </div>

              {/* Dashboard Grid */}
              <div className="mt-6 grid gap-4 lg:grid-cols-[1.35fr_0.85fr]">
                {/* Chart Card */}
                <div className="rounded-3xl bg-white p-6 ring-1 ring-slate-200">
                  <div>
                    <p className="text-sm font-medium text-teal-600">
                      Attendance Overview
                    </p>

                    <h4 className="mt-1 text-2xl font-bold text-slate-900">
                      Employee Attendance
                    </h4>
                  </div>

                  {/* Chart */}
                  <div className="mt-6 h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={attendanceData}>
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

                  {/* Summary */}
                  <div className="mt-6">
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                      Employee Summary
                    </p>

                    <h4 className="mt-3 text-2xl font-bold text-slate-900">
                      HR dashboard management
                    </h4>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                      Monitor employee attendance, leave requests, and workforce
                      statistics from a single dashboard interface.
                    </p>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-200">
                  <p className="text-sm font-medium text-slate-500">
                    Quick info
                  </p>

                  <ul className="mt-4 space-y-3 text-sm text-slate-600">
                    <li className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                      <span>Total Employees</span>

                      <span className="font-semibold text-slate-900">
                        {totalEmployees}
                      </span>
                    </li>

                    <li className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                      <span>Attendance</span>

                      <span className="font-semibold text-green-600">
                        {presentEmployees} Present
                      </span>
                    </li>

                    <li className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                      <span>Leave Requests</span>

                      <span className="font-semibold text-cyan-600">
                        {leaveEmployees} Pending
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
