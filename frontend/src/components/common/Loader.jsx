import { motion } from "framer-motion";

export default function Loader({ size = "md", fullScreen = false, text = "Loading CloudPilot..." }) {
  const sizeClasses = {
    sm: "w-6 h-6 border-2",
    md: "w-10 h-10 border-3",
    lg: "w-16 h-16 border-4",
  };

  const containerClasses = fullScreen
    ? "fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-md"
    : "flex flex-col items-center justify-center p-8 w-full";

  return (
    <div className={containerClasses}>
      <div className="relative flex items-center justify-center">
        {/* Animated outer ring */}
        <motion.div
          className={`${sizeClasses[size]} rounded-full border-t-indigo-500 border-r-transparent border-b-cyan-500 border-l-transparent`}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        />
        {/* Inner static point */}
        <div className={`absolute rounded-full bg-indigo-500/20 ${size === "lg" ? "w-8 h-8" : size === "md" ? "w-5 h-5" : "w-3 h-3"}`} />
      </div>
      {text && (
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-sm font-medium text-slate-400 tracking-wide animate-pulse"
        >
          {text}
        </motion.p>
      )}
    </div>
  );
}
