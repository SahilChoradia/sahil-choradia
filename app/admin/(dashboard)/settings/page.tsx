"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Lock,
  Save,
  MessageSquare,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function SettingsPage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(true);

  // Password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState({ type: "", text: "" });
  const [passwordLoading, setPasswordLoading] = useState(false);

  // Settings
  const [template, setTemplate] = useState("");
  const [autoMessaging, setAutoMessaging] = useState(true);
  const [settingsMsg, setSettingsMsg] = useState({ type: "", text: "" });
  const [settingsLoading, setSettingsLoading] = useState(false);

  const [needsPasswordChange, setNeedsPasswordChange] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data.settings) {
          setTemplate(data.settings.whatsappTemplate);
          setAutoMessaging(data.settings.autoMessagingEnabled);
        }
        if (data.admin) {
          setNeedsPasswordChange(data.admin.needsPasswordChange);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: "error", text: "Passwords do not match" });
      return;
    }
    if (newPassword.length < 6) {
      setPasswordMsg({ type: "error", text: "Password must be at least 6 characters" });
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "password", currentPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setPasswordMsg({ type: "success", text: "Password updated successfully!" });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setNeedsPasswordChange(false);
      } else {
        setPasswordMsg({ type: "error", text: data.error || "Failed to update password" });
      }
    } catch {
      setPasswordMsg({ type: "error", text: "An error occurred" });
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleSettingsSave = async () => {
    setSettingsLoading(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "settings",
          whatsappTemplate: template,
          autoMessagingEnabled: autoMessaging,
        }),
      });
      if (res.ok) {
        setSettingsMsg({ type: "success", text: "Settings saved!" });
      } else {
        setSettingsMsg({ type: "error", text: "Failed to save settings" });
      }
    } catch {
      setSettingsMsg({ type: "error", text: "An error occurred" });
    } finally {
      setSettingsLoading(false);
      setTimeout(() => setSettingsMsg({ type: "", text: "" }), 3000);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-100">Settings</h1>
        <div className="space-y-6">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-xl border border-slate-800 bg-slate-900/50" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-100">Settings</h1>
        <p className="mt-1 text-slate-400">Manage your account and messaging preferences.</p>
      </div>

      {needsPasswordChange && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-amber-400 shrink-0" />
          <p className="text-sm text-amber-300">
            You are using the default password. Please change it for security.
          </p>
        </div>
      )}

      {/* Password Section */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="rounded-lg bg-indigo-500/10 p-2">
            <Lock className="h-5 w-5 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-200">Change Password</h2>
            <p className="text-sm text-slate-500">Update your admin login credentials</p>
          </div>
        </div>

        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current-pw" className="text-slate-300">Current Password</Label>
            <div className="relative">
              <Input
                id="current-pw"
                type={showPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="bg-slate-950 border-slate-800 text-slate-100 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="new-pw" className="text-slate-300">New Password</Label>
              <Input
                id="new-pw"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="bg-slate-950 border-slate-800 text-slate-100"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-pw" className="text-slate-300">Confirm Password</Label>
              <Input
                id="confirm-pw"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="bg-slate-950 border-slate-800 text-slate-100"
              />
            </div>
          </div>

          {passwordMsg.text && (
            <div
              className={`flex items-center gap-2 rounded-lg p-3 text-sm ${
                passwordMsg.type === "success"
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-red-500/10 text-red-400"
              }`}
            >
              {passwordMsg.type === "success" ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <AlertCircle className="h-4 w-4" />
              )}
              {passwordMsg.text}
            </div>
          )}

          <button
            type="submit"
            disabled={passwordLoading}
            className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-50"
          >
            {passwordLoading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>

      {/* WhatsApp Template Section */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="rounded-lg bg-emerald-500/10 p-2">
            <MessageSquare className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-200">WhatsApp Settings</h2>
            <p className="text-sm text-slate-500">Configure auto-reply message template</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950 p-4">
            <div>
              <p className="font-medium text-slate-200">Auto Messaging</p>
              <p className="text-sm text-slate-500">Send WhatsApp message on form submission</p>
            </div>
            <Switch
              checked={autoMessaging}
              onCheckedChange={setAutoMessaging}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="template" className="text-slate-300">
              Message Template
            </Label>
            <p className="text-xs text-slate-500">Use {"{name}"} as a placeholder for the contact&apos;s name.</p>
            <Textarea
              id="template"
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="bg-slate-950 border-slate-800 text-slate-100 min-h-[160px] font-mono text-sm"
            />
          </div>

          {settingsMsg.text && (
            <div
              className={`flex items-center gap-2 rounded-lg p-3 text-sm ${
                settingsMsg.type === "success"
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-red-500/10 text-red-400"
              }`}
            >
              {settingsMsg.type === "success" ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <AlertCircle className="h-4 w-4" />
              )}
              {settingsMsg.text}
            </div>
          )}

          <button
            onClick={handleSettingsSave}
            disabled={settingsLoading}
            className="flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {settingsLoading ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </div>
    </div>
  );
}
