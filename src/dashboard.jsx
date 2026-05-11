import React, { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const yearlyData = [
    { month: "Jan", category: "Sales", sales: 12000, profit: 4000 },
    { month: "Feb", category: "Sales", sales: 15000, profit: 5000 },
    { month: "Mar", category: "Sales", sales: 18000, profit: 6000 },
    { month: "Apr", category: "Marketing", sales: 10000, profit: 3000 },
    { month: "May", category: "Marketing", sales: 14000, profit: 4500 },
    { month: "Jun", category: "Marketing", sales: 17000, profit: 5200 },
    { month: "Jul", category: "Finance", sales: 16000, profit: 5100 },
    { month: "Aug", category: "Finance", sales: 19000, profit: 6200 },
    { month: "Sep", category: "Finance", sales: 21000, profit: 7000 },
    { month: "Oct", category: "IT", sales: 13000, profit: 3900 },
    { month: "Nov", category: "IT", sales: 22000, profit: 8000 },
    { month: "Dec", category: "IT", sales: 25000, profit: 9500 }
  ];

  const [category, setCategory] = useState("All");

  const filteredData = useMemo(() => {
    if (category === "All") return yearlyData;
    return yearlyData.filter((item) => item.category === category);
  }, [category]);

  const pieData = filteredData.map((item) => ({
    name: item.month,
    value: item.sales
  }));

  const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div style={{ padding: "20px", background: "#f5f5f5" }}>
      <h1 style={{ textAlign: "center" }}>Business Dashboard</h1>

      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: "10px", fontSize: "16px" }}
        >
          <option value="All">All Categories</option>
          <option value="Sales">Sales</option>
          <option value="Marketing">Marketing</option>
          <option value="Finance">Finance</option>
          <option value="IT">IT</option>
        </select>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
          gap: "20px"
        }}
      >
        <div style={{ background: "white", padding: "15px" }}>
          <h3>Sales Bar Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sales" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "white", padding: "15px" }}>
          <h3>Profit Line Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="profit" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "white", padding: "15px" }}>
          <h3>Sales Pie Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={colors[index % colors.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Area Chart */}
        <div style={{ background: "white", padding: "15px" }}>
          <h3>Sales Area Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="sales"
                stroke="#ff7300"
                fill="#ff7300"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;