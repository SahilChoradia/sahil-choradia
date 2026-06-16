import Link from "next/link";
import { personal } from "@/lib/data";

export function PremiumFooter() {
  return (
    <footer className="border-t border-white/5 bg-black py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 rounded-md bg-gradient-to-br from-indigo-500 to-cyan-400" />
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} {personal.name}
          </p>
        </div>
        <div className="flex gap-8 text-sm text-white/40">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/modern" className="hover:text-white transition-colors">Modern</Link>
          <Link href="/creative" className="hover:text-white transition-colors">Creative</Link>
        </div>
      </div>
    </footer>
  );
}
