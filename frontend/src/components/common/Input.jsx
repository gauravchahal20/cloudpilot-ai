import { forwardRef } from "react";

const Input = forwardRef(({ label, error, type = "text", className = "", ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        className={`px-3.5 py-2.5 bg-slate-900 border rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
          error ? "border-red-500/80 focus:ring-red-500/30" : "border-slate-800 focus:border-indigo-500"
        } ${className}`}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-400 font-medium">
          {error.message || error}
        </span>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
