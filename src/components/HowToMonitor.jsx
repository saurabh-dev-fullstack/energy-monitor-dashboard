import { useEffect, useState } from "react";
import device from "../assets/device.png";
import ai from"../assets/ai.jpg"



const technologies = [
  {
    icon: "⚡",
    title: "Smart Meters",
    desc: "Measure total electricity usage in real time.",
  },
  {
    icon: "🔌",
    title: "Smart Plugs",
    desc: "Track and control individual appliances.",
  },
  {
    icon: "📡",
    title: "IoT Sensors",
    desc: "Transmit live data using Wi-Fi or Internet.",
  },
  {
    icon: "☁️",
    title: "Cloud Servers",
    desc: "Secure storage and intelligent processing.",
  },
  {
    icon: "📱",
    title: "Web & Mobile Apps",
    desc: "Visual dashboards, alerts, and analytics.",
  },
];

const steps = [
  "Smart meters & plugs collect data",
  "IoT devices send data automatically",
  "Cloud stores & processes information",
  "Dashboard generates insights",
  "Users reduce energy consumption",
];

export default function HowToMonitor() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 200);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 px-6 py-12">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl p-10">

        {/* TITLE */}
        <div
          className={`text-center transition-all duration-700 ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            How to Monitor Electricity Usage ⚡
          </h1>

          <p className="text-gray-600 max-w-3xl mx-auto">
            A smart electricity monitoring system using IoT, smart devices,
            and real-time dashboards for energy efficiency.
          </p>

          {/* 👇 IMAGE ADDED HERE */}
          <div className="mt-10 flex justify-center">
            <img
              src={device}
              alt="Smart Energy Monitoring System"
              className="w-full max-w-3xl rounded-2xl shadow-xl hover:scale-105 transition-transform duration-500"
            />
          </div>
            {/* 👇 IMAGE ADDED HERE */}
          <div className="mt-10 flex justify-center">
            <img
              src={ai}
              alt="Smart Energy Monitoring System"
              className="w-full max-w-3xl rounded-2xl shadow-xl hover:scale-105 transition-transform duration-500"
            />
          </div>

        </div>

        {/* WHAT IS */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-4">
            What is Electricity Monitoring?
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Electricity monitoring is the continuous measurement of electrical
            energy usage using smart devices. It helps analyze consumption
            patterns, control appliances, and reduce power wastage.
          </p>
        </section>

        {/* TECHNOLOGIES */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-8">Technologies Used</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, i) => (
              <div
                key={i}
                className="group bg-gray-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition">
                  {tech.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{tech.title}</h3>
                <p className="text-gray-600">{tech.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-8">How Does It Work?</h2>

          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-1 bg-blue-200 rounded"></div>

            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-6 mb-8 relative">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold z-10">
                  {i + 1}
                </div>
                <div className="bg-white rounded-xl shadow p-4 w-full hover:bg-blue-50 transition">
                  {step}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SYSTEM FLOW */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-8">System Flow Diagram</h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-center">
            {[
              "🏠 Home",
              "⚡ Smart Devices",
              "📡 IoT Network",
              "☁️ Cloud",
              "📊 Dashboard",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gradient-to-r from-gray-100 to-blue-50 rounded-xl p-6 font-semibold shadow hover:scale-105 transition"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* PUBLIC DATA */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-6">What Users Can See</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Hourly / Daily usage",
              "Total kWh consumption",
              "Appliance-wise analysis",
              "Estimated monthly bill",
              "Peak usage trends",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-green-50 border border-green-200 rounded-lg p-4"
              >
                ✅ {item}
              </div>
            ))}
          </div>
        </section>

        {/* PRIVACY */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-6">Privacy & Security</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Personal identity details",
              "Exact location",
              "Private billing data",
              "Behavior tracking",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-red-50 border border-red-200 rounded-lg p-4"
              >
                ❌ {item}
              </div>
            ))}
          </div>

          <p className="mt-4 text-gray-600">
            Only safe, summarized data is shown publicly. User privacy is
            strictly protected.
          </p>
        </section>

        {/* FOOTER */}
        <div className="text-center text-sm text-gray-500 mt-16">
          Smart Energy Monitoring System · Academic & Demo Project
        </div>
      </div>
    </div>
  );
}
