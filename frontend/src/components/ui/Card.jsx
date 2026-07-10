import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
  hoverEffect = false,
  onClick,
  ...props
}) {
  const CardComponent = onClick ? motion.div : "div";
  
  const motionProps = onClick
    ? {
        whileHover: hoverEffect ? { y: -3, scale: 1.01 } : {},
        whileTap: { scale: 0.99 },
      }
    : {};

  return (
    <CardComponent
      onClick={onClick}
      className={`bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-xl p-5 shadow-xl transition-all duration-300 ${
        hoverEffect ? "hover:border-indigo-500/30 hover:bg-slate-900/85 hover:shadow-indigo-500/5" : ""
      } ${onClick ? "cursor-pointer" : ""} ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </CardComponent>
  );
}
