import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Sahil Choradia",
  description: "Admin panel for Sahil Choradia portfolio",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans">
      {children}
    </div>
  );
}
