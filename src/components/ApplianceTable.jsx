export default function ApplianceTable({ appliances }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-200 dark:border-gray-700 rounded-lg">
        <thead className="bg-gray-100 dark:bg-gray-700">
          <tr>
            <th className="px-4 py-3 text-left">Appliance</th>
            <th className="px-4 py-3 text-center">Power (kW)</th>
            <th className="px-4 py-3 text-center">Hours / Day</th>
            <th className="px-4 py-3 text-center">Daily Units</th>
            <th className="px-4 py-3 text-center">Monthly Units</th>
          </tr>
        </thead>

        <tbody>
          {appliances.map((item, index) => (
            <tr
              key={index}
              className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <td className="px-4 py-3 font-medium">
                {item.name}
              </td>
              <td className="px-4 py-3 text-center">
                {item.power}
              </td>
              <td className="px-4 py-3 text-center">
                {item.hoursPerDay}
              </td>
              <td className="px-4 py-3 text-center">
                {item.dailyUnits} kWh
              </td>
              <td className="px-4 py-3 text-center font-semibold">
                {item.monthlyUnits} kWh
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
