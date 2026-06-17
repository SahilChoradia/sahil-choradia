"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Wifi, WifiOff, RefreshCw, Loader2, Smartphone, QrCode } from "lucide-react";

export default function WhatsAppPage() {
  const [status, setStatus] = useState("INITIALIZING");
  const [qr, setQr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [pendingCount, setPendingCount] = useState<number | null>(null);
  const [sentCount, setSentCount] = useState<number | null>(null);

  const fetchStatus = async () => {
    try {
      const res = await fetch("/api/admin/whatsapp");
      const data = await res.json();
      setStatus(data.status);
      setQr(data.qr);
      setPendingCount(data.pendingCount ?? 0);
      setSentCount(data.sentCount ?? 0);
    } catch (error) {
      setStatus("DISCONNECTED");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleAction = async (action: string) => {
    setActionLoading(true);
    try {
      await fetch("/api/admin/whatsapp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      // Fetch status updates immediately after action starts
      setTimeout(fetchStatus, 1500);
    } catch (error) {
      console.error("Action failed:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const statusConfig = {
    CONNECTED: { color: "text-emerald-400", bg: "bg-emerald-500/10", icon: Wifi, label: "Connected" },
    QR_READY: { color: "text-amber-400", bg: "bg-amber-500/10", icon: QrCode, label: "Scan QR Code" },
    INITIALIZING: { color: "text-blue-400", bg: "bg-blue-500/10", icon: Loader2, label: "Initializing..." },
    DISCONNECTED: { color: "text-red-400", bg: "bg-red-500/10", icon: WifiOff, label: "Disconnected" },
  };

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.DISCONNECTED;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-100">WhatsApp Integration</h1>
        <p className="mt-1 text-slate-400">Manage your WhatsApp connection for automated messaging.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Status Card */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-200">Connection Status</h2>
              <button
                onClick={fetchStatus}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800"
                title="Refresh status"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className={`rounded-xl ${config.bg} p-4`}>
                <config.icon className={`h-8 w-8 ${config.color} ${status === "INITIALIZING" ? "animate-spin" : ""}`} />
              </div>
              <div>
                <p className={`text-lg font-semibold ${config.color}`}>{config.label}</p>
                <p className="text-sm text-slate-500">
                  {status === "CONNECTED" && "WhatsApp is ready to send messages."}
                  {status === "QR_READY" && "Scan the QR code with your WhatsApp app."}
                  {status === "INITIALIZING" && "Setting up WhatsApp client..."}
                  {status === "DISCONNECTED" && "WhatsApp is not connected. Click reconnect."}
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            {status === "CONNECTED" && (
              <button
                onClick={() => handleAction("disconnect")}
                disabled={actionLoading}
                className="flex-1 rounded-lg bg-red-500/10 py-2.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/20 disabled:opacity-50"
              >
                Disconnect
              </button>
            )}
            {(status === "DISCONNECTED" || status === "INITIALIZING") && (
              <button
                onClick={() => handleAction("reconnect")}
                disabled={actionLoading}
                className="flex-1 rounded-lg bg-indigo-500/10 py-2.5 text-sm font-medium text-indigo-400 transition-colors hover:bg-indigo-500/20 disabled:opacity-50"
              >
                {actionLoading ? "Connecting..." : "Connect / Reconnect"}
              </button>
            )}
          </div>
        </div>

        {/* QR Code Card */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col justify-center space-y-6 min-h-[260px]">
          <h2 className="text-lg font-semibold text-slate-200">QR Code</h2>

          {loading ? (
            <div className="flex h-48 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-slate-500" />
            </div>
          ) : status === "QR_READY" && qr ? (
            <div className="flex flex-col items-center space-y-4">
              <div className="rounded-2xl bg-white p-4">
                <QRCodeSVG value={qr} size={160} level="M" />
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Smartphone className="h-4 w-4" />
                Open WhatsApp → Linked Devices → Scan
              </div>
            </div>
          ) : status === "CONNECTED" ? (
            <div className="flex h-48 flex-col items-center justify-center text-center">
              <Wifi className="h-12 w-12 text-emerald-400" />
              <p className="mt-4 text-lg font-medium text-slate-200">Connected!</p>
              <p className="mt-1 text-sm text-slate-500">WhatsApp is linked and ready.</p>
            </div>
          ) : (
            <div className="flex h-48 flex-col items-center justify-center text-center">
              <WifiOff className="h-12 w-12 text-slate-600" />
              <p className="mt-4 text-sm text-slate-500">
                Click &quot;Connect&quot; to generate a QR code.
              </p>
            </div>
          )}
        </div>

        {/* Message Delivery Queue Card */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-200">Delivery Queue</h2>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="rounded-lg bg-slate-800/40 p-4 border border-slate-800">
                <p className="text-2xl font-bold text-amber-400">{pendingCount !== null ? pendingCount : "-"}</p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-semibold">Pending / Failed</p>
              </div>
              <div className="rounded-lg bg-slate-800/40 p-4 border border-slate-800">
                <p className="text-2xl font-bold text-emerald-400">{sentCount !== null ? sentCount : "-"}</p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-semibold">Sent Successfully</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-4">
            <button
              onClick={() => handleAction("process_queue")}
              disabled={actionLoading || status !== "CONNECTED" || !pendingCount}
              className="w-full rounded-lg bg-emerald-500/10 py-2.5 text-sm font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20 disabled:opacity-30 disabled:hover:bg-emerald-500/10"
              title="Manually process pending queue"
            >
              Process Queue Now
            </button>
            <button
              onClick={() => handleAction("retry_failed")}
              disabled={actionLoading || !pendingCount}
              className="w-full rounded-lg bg-amber-500/10 py-2.5 text-sm font-medium text-amber-400 transition-colors hover:bg-amber-500/20 disabled:opacity-30 disabled:hover:bg-amber-500/10"
              title="Reset failed message attempts to try again"
            >
              Retry Failed Messages
            </button>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
        <h2 className="text-lg font-semibold text-slate-200">How It Works</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { step: "1", title: "Connect", desc: "Click the Connect button to start the WhatsApp client." },
            { step: "2", title: "Scan QR", desc: "Open WhatsApp on your phone → Linked Devices → Scan the QR code." },
            { step: "3", title: "Auto Message", desc: "When someone submits the contact form, they automatically receive a WhatsApp message." },
          ].map((item) => (
            <div key={item.step} className="rounded-lg border border-slate-800 p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-400">
                {item.step}
              </div>
              <h3 className="mt-3 font-medium text-slate-200">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
