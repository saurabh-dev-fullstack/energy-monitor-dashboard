const rows = [
  { time: "00–01", units: 0.4 },
  { time: "01–02", units: 0.3 },
  { time: "02–03", units: 0.2 },
  { time: "03–04", units: 0.25 },
];

export default function HourlyTable() {
  return (
    <table className="w-full text-sm border mt-6">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2 border">Hour</th>
          <th className="p-2 border">kWh</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td className="p-2 border">{r.time}</td>
            <td className="p-2 border">{r.units}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
