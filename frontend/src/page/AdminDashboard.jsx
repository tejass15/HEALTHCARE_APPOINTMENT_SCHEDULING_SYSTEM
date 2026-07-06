import { useEffect, useState } from "react";

import axios from "axios";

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
  Legend
} from "recharts";

import AdminSidebar from "../components/AdminLayout";

import "../css/adminDashboard.css";

const AdminDashboard = () => {

  const [stats, setStats] =
    useState({});

  const [loading, setLoading] =
    useState(true);

  const adminName =
    sessionStorage.getItem("fullName");

  useEffect(() => {

    // eslint-disable-next-line react-hooks/immutability
    loadDashboard();

  }, []);

  const loadDashboard =
    async () => {

      try {

        const token =
          sessionStorage.getItem("token");

        const response =
          await axios.get(

            "http://localhost:8080/api/admin/dashboard",

            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );

        setStats(response.data);

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);
      }
    };

  // CHART DATA

  const pieData = [

    {
      name: "Doctors",
      value: stats.totalDoctors || 0
    },

    {
      name: "Patients",
      value: stats.totalPatients || 0
    },

    {
      name: "Appointments",
      value: stats.totalAppointments || 0
    }
  ];

  const barData = [

    {
      name: "Doctors",
      total: stats.totalDoctors || 0
    },

    {
      name: "Patients",
      total: stats.totalPatients || 0
    },

    {
      name: "Appointments",
      total: stats.totalAppointments || 0
    }
  ];

  const COLORS = [
    "#3b82f6",
    "#10b981",
    "#f59e0b"
  ];

  return (

    <div className="admin-dashboard-wrapper">

      {/* SIDEBAR */}

      <AdminSidebar />

      {/* MAIN CONTENT */}

      <div className="admin-main-content">

        {/* TOP BAR */}

        <div className="admin-topbar">

          <div>

            <h1>
              Admin Dashboard
            </h1>

            <p>
              Welcome back,
              {" "}
              <strong>
                {adminName}
              </strong>
            </p>

          </div>

          <div className="admin-profile-box">

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="admin"
            />

            <div>

              <h4>
                {adminName}
              </h4>

              <span>
                Administrator
              </span>

            </div>

          </div>

        </div>

        {/* LOADING */}

        {
          loading ? (

            <div className="loading-box">

              <div className="spinner-border text-primary"></div>

            </div>

          ) : (

            <>
              {/* CARDS */}

              <div className="dashboard-grid">

                <div className="dashboard-card blue-card">

                  <div>

                    <h2>
                      {stats.totalDoctors}
                    </h2>

                    <p>
                      Total Doctors
                    </p>

                  </div>

                  <i className="bi bi-person-badge"></i>

                </div>

                <div className="dashboard-card green-card">

                  <div>

                    <h2>
                      {stats.totalPatients}
                    </h2>

                    <p>
                      Total Patients
                    </p>

                  </div>

                  <i className="bi bi-people"></i>

                </div>

                <div className="dashboard-card orange-card">

                  <div>

                    <h2>
                      {stats.totalAppointments}
                    </h2>

                    <p>
                      Appointments
                    </p>

                  </div>

                  <i className="bi bi-calendar-check"></i>

                </div>

              </div>

              {/* CHART SECTION */}

              <div className="chart-grid">

                {/* PIE CHART */}

                <div className="chart-card">

                  <h3>
                    System Overview
                  </h3>

                  <ResponsiveContainer
                    width="100%"
                    height={300}
                  >

                    <PieChart>

                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label
                      >

                        {
                          pieData.map((entry, index) => (

                            <Cell
                              key={index}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))
                        }

                      </Pie>

                      <Tooltip />

                    </PieChart>

                  </ResponsiveContainer>

                </div>

                {/* BAR CHART */}

                <div className="chart-card">

                  <h3>
                    Healthcare Analytics
                  </h3>

                  <ResponsiveContainer
                    width="100%"
                    height={300}
                  >

                    <BarChart
                      data={barData}
                    >

                      <CartesianGrid
                        strokeDasharray="3 3"
                      />

                      <XAxis
                        dataKey="name"
                      />

                      <YAxis />

                      <Tooltip />

                      <Legend />

                      <Bar
                        dataKey="total"
                        fill="#3b82f6"
                        radius={[10,10,0,0]}
                      />

                    </BarChart>

                  </ResponsiveContainer>

                </div>

              </div>

              {/* EXTRA INFO */}

              <div className="admin-extra-section">

                <div className="extra-card">

                  <h3>
                    System Status
                  </h3>

                  <p>
                    All healthcare services are running normally.
                  </p>

                  <span className="status-active">
                    Active
                  </span>

                </div>

                <div className="extra-card">

                  <h3>
                    Security
                  </h3>

                  <p>
                    JWT Authentication enabled successfully.
                  </p>

                  <span className="status-active">
                    Protected
                  </span>

                </div>

                <div className="extra-card">

                  <h3>
                    Database
                  </h3>

                  <p>
                    MySQL database connected successfully.
                  </p>

                  <span className="status-active">
                    Connected
                  </span>

                </div>

              </div>
            </>
          )
        }

      </div>

    </div>
  );
};

export default AdminDashboard;