import LineChart from "./LineChart";

export default function MemoryChart({ data = [] }) {
  return (
    <LineChart
      data={data}
      dataKey="memory"
      xAxisKey="timestamp"
      color="#10b981"
      gradientId="mem-grad"
      unit="%"
    />
  );
}
