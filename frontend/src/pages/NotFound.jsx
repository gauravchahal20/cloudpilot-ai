import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 text-center">
      <div className="max-w-md w-full bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-8 shadow-2xl space-y-6 flex flex-col items-center">
        <div className="p-4 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
          <AlertCircle className="w-10 h-10 animate-bounce" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-100">404</h1>
          <h2 className="text-lg font-bold text-slate-200">Page Not Found</h2>
          <p className="text-xs text-slate-500 max-w-sm">
            The path you are trying to reach doesn't exist or has been shifted. Verify your link and try again.
          </p>
        </div>

        <Link to="/dashboard" className="w-full">
          <Button className="w-full">
            <ArrowLeft className="w-4 h-4 mr-2" />
            <span>Return to Dashboard</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
