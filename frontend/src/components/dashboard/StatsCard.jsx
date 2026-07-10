import Card from "../ui/Card";

export default function StatsCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  trendType = "neutral", // "up", "down", "neutral"
  loading = false,
}) {
  if (loading) {
    return (
      <Card className="flex flex-col gap-2.5 animate-pulse">
        <div className="h-4 w-24 bg-slate-800 rounded" />
        <div className="h-8 w-16 bg-slate-800 rounded my-1" />
        <div className="h-3 w-36 bg-slate-800 rounded" />
      </Card>
    );
  }

  const trendColors = {
    up: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    down: "text-red-400 bg-red-500/10 border-red-500/20",
    neutral: "text-slate-400 bg-slate-800 border-slate-700",
  };

  return (
    <Card hoverEffect className="flex flex-col justify-between min-h-[120px]">
      <div className="flex items-start justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        {Icon && (
          <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-baseline gap-2.5">
        <span className="text-2xl font-bold tracking-tight text-slate-100">
          {value}
        </span>
        {trend && (
          <span className={`text-[10px] font-semibold px-2 py-0.5 border rounded-full ${trendColors[trendType]}`}>
            {trend}
          </span>
        )}
      </div>

      {description && (
        <p className="mt-2 text-xs text-slate-500 font-medium">
          {description}
        </p>
      )}
    </Card>
  );
}
