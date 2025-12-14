// src/components/WeeklyChart.jsx
import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", kwh: 12.3 },
  { day: "Tue", kwh: 14.5 },
  { day: "Wed", kwh: 11.9 },
  { day: "Thu", kwh: 15.1 },
  { day: "Fri", kwh: 16.0 },
  { day: "Sat", kwh: 18.2 },
  { day: "Sun", kwh: 17.0 },
];

const WeeklyChart = () => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="kwh"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeeklyChart;
