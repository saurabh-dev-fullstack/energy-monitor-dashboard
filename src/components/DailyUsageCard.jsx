// src/components/DailyUsageCard.js

import React from 'react';

// Example data structure for the day's total energy
const usageData = {
  kwh: 14.5, // Kilowatt-hours consumed today
  cost: 2.18, // Estimated cost for today ($)
  comparison: 10, // Percentage change compared to yesterday
  tariffRate: 0.15, // Cost per kWh
};

const DailyUsageCard = () => {
  const { kwh, cost, comparison, tariffRate } = usageData;

  // Conditional classes for the comparison indicator
  const comparisonColor = comparison > 0 ? 'text-red-500 bg-red-100' : 'text-green-500 bg-green-100';
  const comparisonArrow = comparison > 0 ? '▲' : '▼';
  const formattedComparison = Math.abs(comparison).toFixed(1);

  return (
    <div className="bg-white p-6 rounded-xl shadow-2xl border-b-4 border-teal-500">
      <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
        Daily Electricity Summary 🗓️
      </h2>
      
      {/* --- Main Metric: kWh --- */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <p className="text-sm font-medium text-gray-500">
            Total Energy Used
          </p>
          <p className="text-4xl font-extrabold text-teal-600">
            {kwh} kWh
          </p>
        </div>
        
        {/* --- Comparison Chip --- */}
        <span className={`px-3 py-1 text-sm rounded-full font-bold ${comparisonColor}`}>
          {comparisonArrow} {formattedComparison}%
          <span className="ml-1 text-gray-600 font-normal">vs. yesterday</span>
        </span>
      </div>

      {/* --- Financial Metric: Cost --- */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-sm font-medium text-gray-500">
          Estimated Daily Cost (at ${tariffRate}/kWh)
        </p>
        <p className="text-3xl font-bold text-gray-900">
          ${cost.toFixed(2)}
        </p>
      </div>

      {/* --- Action/Insight --- */}
      <button className="w-full mt-6 py-2 bg-indigo-500 text-white font-semibold rounded-lg hover:bg-indigo-600 transition duration-150 shadow-md">
        View Hourly Breakdown
      </button>
    </div>
  );
};

export default DailyUsageCard;