import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../contexts/AuthContext";
import Card from "../components/ui/Card";
import Button from "../components/common/Button";
import { User, ShieldAlert, Cpu, Terminal, Key, LogOut } from "lucide-react";

export default function Settings() {
  const { user, token, logout } = useAuth();

  return (
    <MainLayout>
      {/* Title Header */}
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
          <User className="w-5 h-5 text-indigo-400" />
          <span>System Settings</span>
        </h2>
        <p className="text-xs text-slate-500">
          Manage user profiles, retrieve system configurations, and configure authentication tokens.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="flex flex-col gap-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-100">User Profile</h3>
              <p className="text-xs text-slate-500 mt-1">Credentials linked to your session context</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-900 pt-4">
              <div>
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                  Username
                </label>
                <p className="text-sm font-semibold text-slate-200 mt-1">{user?.username || "N/A"}</p>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                  Email Address
                </label>
                <p className="text-sm font-semibold text-slate-200 mt-1">{user?.email || "N/A"}</p>
              </div>
            </div>
          </Card>

          {/* API Configuration Details */}
          <Card className="flex flex-col gap-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-100">Platform Integration</h3>
              <p className="text-xs text-slate-500 mt-1">Endpoint details for CloudPilot data models</p>
            </div>

            <div className="space-y-4 border-t border-slate-900 pt-4 text-xs">
              <div className="flex items-center justify-between gap-4 py-1.5 border-b border-slate-900/50">
                <span className="text-slate-400 font-medium flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-indigo-400/80" />
                  <span>REST API URL</span>
                </span>
                <code className="text-indigo-400 font-semibold bg-slate-950 px-2.5 py-1 rounded border border-slate-900">
                  {import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"}
                </code>
              </div>

              <div className="flex items-center justify-between gap-4 py-1.5 border-b border-slate-900/50">
                <span className="text-slate-400 font-medium flex items-center gap-2">
                  <Key className="w-4 h-4 text-indigo-400/80" />
                  <span>Access Token</span>
                </span>
                <code className="text-slate-400 truncate max-w-[240px] bg-slate-950 px-2.5 py-1 rounded border border-slate-900" title={token}>
                  {token ? `${token.substring(0, 18)}...${token.substring(token.length - 12)}` : "No active session"}
                </code>
              </div>

              <div className="flex items-center justify-between gap-4 py-1.5">
                <span className="text-slate-400 font-medium flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-indigo-400/80" />
                  <span>JWT Algorithm</span>
                </span>
                <code className="text-slate-300 font-semibold bg-slate-950 px-2.5 py-1 rounded border border-slate-900">
                  HS256
                </code>
              </div>
            </div>
          </Card>
        </div>

        {/* Security / System Operations */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="flex flex-col gap-5 border border-red-500/10">
            <div>
              <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-red-400" />
                <span>Session Operations</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">Actions to revoke access controls</p>
            </div>

            <div className="border-t border-slate-900 pt-4 flex flex-col gap-3">
              <p className="text-xs text-slate-400 leading-relaxed">
                Revoking your access token clears the cookie/storage buffer and terminates authentication.
              </p>
              <Button
                variant="danger"
                className="w-full"
                onClick={logout}
              >
                <LogOut className="w-4 h-4 mr-1.5" />
                <span>Sign Out Account</span>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
