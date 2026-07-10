import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../contexts/AuthContext";
import { Cloud, Lock, Mail, User as UserIcon, ArrowRight } from "lucide-react";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

export default function Login() {
  const navigate = useNavigate();
  const { token, login, register } = useAuth();
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [loading, setLoading] = useState(false);

  // Automatic redirect if already logged in
  useEffect(() => {
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [token, navigate]);

  const {
    register: registerField,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Reset form errors when switching tabs
  useEffect(() => {
    reset();
  }, [isLoginTab, reset]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (isLoginTab) {
        await login(data.email, data.password);
      } else {
        await register(data.username, data.email, data.password);
      }
      navigate("/dashboard");
    } catch (err) {
      console.error("Authentication action failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
      {/* Background glowing decorations */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-8 shadow-2xl z-10">
        {/* Brand Header */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <div className="p-3 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400">
            <Cloud className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent tracking-wide">
            CloudPilot AI
          </h1>
          <p className="text-xs text-slate-500 text-center font-medium">
            Enterprise multi-cloud cost & metrics optimizer
          </p>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-950/80 p-1 rounded-lg border border-slate-800/60 mb-6">
          <button
            onClick={() => setIsLoginTab(true)}
            className={`flex-1 py-2 text-xs font-semibold rounded-md transition-all cursor-pointer ${
              isLoginTab ? "bg-slate-900 text-slate-100 shadow-md" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsLoginTab(false)}
            className={`flex-1 py-2 text-xs font-semibold rounded-md transition-all cursor-pointer ${
              !isLoginTab ? "bg-slate-900 text-slate-100 shadow-md" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {!isLoginTab && (
            <Input
              label="Username"
              type="text"
              placeholder="username"
              error={errors.username}
              {...registerField("username", {
                required: "Username is required",
                minLength: { value: 3, message: "Min length is 3" },
              })}
            />
          )}

          <Input
            label="Email Address"
            type="email"
            placeholder="name@company.com"
            error={errors.email}
            {...registerField("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address",
              },
            })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password}
            {...registerField("password", {
              required: "Password is required",
              minLength: { value: 8, message: "Min length is 8 characters" },
            })}
          />

          <Button
            type="submit"
            className="w-full mt-2"
            loading={loading}
          >
            <span>{isLoginTab ? "Sign In" : "Register"}</span>
            {!loading && <ArrowRight className="w-4 h-4 ml-1.5" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
