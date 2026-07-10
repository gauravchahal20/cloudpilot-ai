import LineChart from "./LineChart";

export default function DiskChart({ data = [] }) {
  return (
    <LineChart
      data={data}
      dataKey="disk"
      xAxisKey="timestamp"
      color="#f59e0b"
      gradientId="disk-grad"
      unit="%"
    />
  );
}
