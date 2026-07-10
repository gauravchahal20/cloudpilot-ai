import LineChart from "./LineChart";

export default function CpuChart({ data = [] }) {
  return (
    <LineChart
      data={data}
      dataKey="cpu"
      xAxisKey="timestamp"
      color="#6366f1"
      gradientId="cpu-grad"
      unit="%"
    />
  );
}
