import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../services/authService";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { saveToken } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    try {
      setLoading(true);

      const result = await login(email, password);

      saveToken(result.access_token);

      navigate("/dashboard");

    } catch (err) {

      alert(
        err?.response?.data?.detail ||
        "Login failed"
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">

      <form
        onSubmit={handleLogin}
        className="w-96 rounded-xl bg-slate-900 p-8 shadow-2xl"
      >

        <h1 className="mb-8 text-center text-4xl font-bold text-cyan-400">
          CloudPilot AI
        </h1>

        <input
          className="mb-4 w-full rounded border border-slate-700 bg-slate-800 p-3 text-white"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          className="mb-6 w-full rounded border border-slate-700 bg-slate-800 p-3 text-white"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          className="w-full rounded bg-cyan-500 p-3 font-bold text-black"
          disabled={loading}
        >
          {loading ? "Signing In..." : "Login"}
        </button>

      </form>

    </div>
  );
}
