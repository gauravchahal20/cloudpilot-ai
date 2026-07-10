import Card from "../ui/Card";

export default function MetricCard({ title, value, children }) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-slate-900 pb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold text-slate-100">{value}</span>
        </div>
      </div>
      <div className="w-full flex-1">
        {children}
      </div>
    </Card>
  );
}
