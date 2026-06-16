import Link from "next/link";
import { personal } from "@/lib/data";

export function CreativeFooter() {
  return (
    <footer className="border-t border-violet-500/20 bg-[#0a0014] py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="font-mono text-xs text-violet-400">
          © {new Date().getFullYear()} {personal.firstName.toUpperCase()}
        </p>
        <div className="flex gap-6 font-mono text-xs text-violet-400">
          <Link href="/modern" className="hover:text-fuchsia-400">MODERN</Link>
          <Link href="/premium" className="hover:text-fuchsia-400">PREMIUM</Link>
        </div>
      </div>
    </footer>
  );
}
