// src/components/DataTable.jsx
export default function DataTable({ title, label, rows }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        {title}
      </h2>

      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
        <table className="min-w-full bg-white dark:bg-gray-800">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 border-b">
                {label}
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-gray-100 border-b">
                Consumption (kWh)
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={index}
                className={`${
                  index % 2 === 0
                    ? "bg-white dark:bg-gray-800"
                    : "bg-gray-50 dark:bg-gray-900"
                } hover:bg-blue-50 dark:hover:bg-gray-700 transition`}
              >
                <td className="px-6 py-3 text-sm text-gray-900 dark:text-gray-100">
                  {row.time || row.day}
                </td>
                <td className="px-6 py-3 text-sm text-right font-medium text-gray-900 dark:text-gray-100">
                  {row.kwh}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
