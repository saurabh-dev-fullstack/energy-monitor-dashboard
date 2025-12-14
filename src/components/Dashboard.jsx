import { useMemo, useState, useEffect } from "react";
import { ELECTRICITY_DATA } from "../data/electricityData";
import { APPLIANCE_DATA } from "../data/applianceData";
import { useNavigate } from "react-router-dom";

import StatCard from "../components/StatCard";
import DataTable from "../components/DataTable";
import ApplianceTable from "../components/ApplianceTable";

const ELECTRICITY_RATE = 6.5; // ₹ per kWh

export default function Dashboard() {
  const [view, setView] = useState("hourly");
  const [darkMode, setDarkMode] = useState(false);

  // 🔌 Smart Plug
  const [isConnected, setIsConnected] = useState(false);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [connectionType, setConnectionType] = useState("demo");

  // 🔴 Fake Live Data
  const [livePower, setLivePower] = useState(0);

  // 🤖 AI Prediction
  const [aiPrediction, setAiPrediction] = useState(null);

  const navigate = useNavigate();
  const current = ELECTRICITY_DATA[view];

  /* ======================
     PREVIOUS MONTHS DATA
  ====================== */
  const previousBills = [
    { month: "April", units: 210, amount: 1365 },
    { month: "May", units: 225, amount: 1463 },
    { month: "June", units: 240, amount: 1560 },
    { month: "July", units: 260, amount: 1690 },
    { month: "August", units: 255, amount: 1658 },
    { month: "September", units: 270, amount: 1755 },
  ];

  /* ======================
     FAKE LIVE SENSOR DATA
  ====================== */
  useEffect(() => {
    if (!isConnected) return;

    const interval = setInterval(() => {
      const simulatedPower = (Math.random() * 2 + 0.5).toFixed(2);
      setLivePower(simulatedPower);
    }, 2000);

    return () => clearInterval(interval);
  }, [isConnected]);

  /* ======================
     CALCULATED STATS
  ====================== */
  const stats = useMemo(() => {
    const values = current.rows.map((r) => r.kwh);
    const total = values.reduce((a, b) => a + b, 0);
    const avg = total / values.length;
    const peak = Math.max(...values);

    return {
      total: total.toFixed(2),
      avg: avg.toFixed(2),
      peak: peak.toFixed(2),
    };
  }, [current]);

  /* ======================
     AI ENERGY PREDICTION
  ====================== */
  useEffect(() => {
    const predictedUnits = (stats.avg * 24 * 30 * 1.08).toFixed(1);
    const predictedCost = (predictedUnits * ELECTRICITY_RATE).toFixed(0);

    setAiPrediction({
      units: predictedUnits,
      cost: predictedCost,
    });
  }, [stats]);

  /* ======================
     MONTHLY BILL
  ====================== */
  const monthlyEstimate = useMemo(() => {
    const dailyAvg = view === "hourly" ? stats.avg * 24 : stats.avg;
    const units = dailyAvg * 30;

    return {
      units: units.toFixed(1),
      amount: (units * ELECTRICITY_RATE).toFixed(0),
    };
  }, [stats, view]);

  /* ======================
     APPLIANCE SUMMARY
  ====================== */
  const applianceSummary = useMemo(() => {
    const units = APPLIANCE_DATA.reduce(
      (sum, a) => sum + a.monthlyUnits,
      0
    );

    return {
      units: units.toFixed(1),
      cost: (units * ELECTRICITY_RATE).toFixed(0),
    };
  }, []);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-8">

          {/* HERO */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl font-bold">
                  Electricity Usage Dashboard ⚡
                </h1>
                <p className="text-gray-500 mt-2">
                  Real-time monitoring with AI insights
                </p>
              </div>

              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() =>
                    setView(view === "hourly" ? "daily" : "hourly")
                  }
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  {view === "hourly" ? "Daily" : "Hourly"}
                </button>

                <button
                  onClick={() => navigate("/how-to-monitor")}
                  className="px-4 py-2 bg-gray-900 text-white rounded-lg"
                >
                  How to Monitor?
                </button>

                <button
                  onClick={() => setShowConnectModal(true)}
                  className={`px-4 py-2 rounded-lg ${
                    isConnected
                      ? "bg-green-600 text-white"
                      : "bg-orange-500 text-white"
                  }`}
                >
                  {isConnected ? "🟢 Connected" : "🔌 Connect Plug"}
                </button>
              </div>
            </div>
          </div>

          {/* LIVE DATA */}
          {isConnected && (
            <div className="bg-black text-green-400 font-mono p-4 rounded-lg mb-8 animate-pulse">
              LIVE POWER: {livePower} kW ⚡
            </div>
          )}

          {/* STATS */}
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            <StatCard title="Total Usage" value={`${stats.total} kWh`} />
            <StatCard title="Average Usage" value={`${stats.avg} kWh`} />
            <StatCard title="Peak Usage" value={`${stats.peak} kWh`} />
          </div>

          {/* AI PREDICTION */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold mb-2">🤖 AI Energy Prediction</h2>
            <p>Next Month Usage: <b>{aiPrediction?.units} kWh</b></p>
            <p>Estimated Cost: <b>₹{aiPrediction?.cost}</b></p>
            <p className="text-sm mt-2 opacity-80">
              Based on historical consumption trends
            </p>
          </div>

          {/* PREVIOUS MONTH BILLS */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">📊 Previous Electricity Bills</h2>

            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <th className="p-3 text-left">Month</th>
                  <th className="p-3 text-left">Units (kWh)</th>
                  <th className="p-3 text-left">Amount (₹)</th>
                  <th className="p-3 text-left">Trend</th>
                </tr>
              </thead>
              <tbody>
                {previousBills.map((bill, i) => {
                  const prev = previousBills[i - 1];
                  const trend =
                    prev && bill.units > prev.units
                      ? "⬆ Increased"
                      : prev && bill.units < prev.units
                      ? "⬇ Decreased"
                      : "—";

                  return (
                    <tr key={i} className="border-b dark:border-gray-700">
                      <td className="p-3">{bill.month}</td>
                      <td className="p-3">{bill.units}</td>
                      <td className="p-3 text-green-600 font-semibold">
                        ₹{bill.amount}
                      </td>
                      <td className="p-3">{trend}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* BAR CHART */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl mb-8">
            <h2 className="font-bold mb-4">📈 Usage Chart</h2>
            <div className="flex items-end gap-2 h-40">
              {current.rows.slice(0, 10).map((r, i) => (
                <div
                  key={i}
                  className="bg-blue-500 w-full rounded-t"
                  style={{ height: `${r.kwh * 20}px` }}
                  title={`${r.kwh} kWh`}
                />
              ))}
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl mb-8">
            <DataTable
              title={current.title}
              label={current.label}
              rows={current.rows}
            />
          </div>

          {/* APPLIANCES */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl mb-8">
            <ApplianceTable appliances={APPLIANCE_DATA} />
            <div className="flex justify-between mt-4 font-semibold">
              <span>{applianceSummary.units} kWh</span>
              <span className="text-green-600">
                ₹{applianceSummary.cost}
              </span>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500">
            Smart Energy Monitoring System · Demo + AI
          </div>
        </div>
      </div>

      {/* CONNECT MODAL */}
      {showConnectModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-80">
            <h2 className="font-bold mb-4">Connect Smart Plug</h2>

            <select
              value={connectionType}
              onChange={(e) => setConnectionType(e.target.value)}
              className="w-full border p-2 rounded mb-4"
            >
              <option value="demo">Demo Simulation</option>
              <option value="wifi">Wi-Fi Plug</option>
              <option value="mqtt">MQTT IoT</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConnectModal(false)}
                className="border px-3 py-1 rounded"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setIsConnected(true);
                  setShowConnectModal(false);
                }}
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Connect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
