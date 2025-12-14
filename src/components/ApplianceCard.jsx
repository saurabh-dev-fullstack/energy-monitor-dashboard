// src/components/ApplianceCard.jsx
import React from "react";

const ApplianceCard = ({ name, power, color, textColor }) => {
  return (
    <div className={`bg-white p-6 rounded-xl shadow border-l-4 ${color}`}>
      <p className="font-bold text-lg">{name}</p>
      <p className={`text-2xl ${textColor}`}>{power}</p>
    </div>
  );
};

export default ApplianceCard;
