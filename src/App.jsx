import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import HowToMonitor from "./components/HowToMonitor";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
      <Route path="/how-to-monitor" element={<HowToMonitor />} />
      </Routes>
    </BrowserRouter>
  );
}

