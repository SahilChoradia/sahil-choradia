import Link from "next/link";
import { personal } from "@/lib/data";

export function ModernFooter() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {personal.name}. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Themes</Link>
          <Link href="/creative" className="hover:text-foreground">Creative</Link>
          <Link href="/premium" className="hover:text-foreground">Premium</Link>
        </div>
      </div>
    </footer>
  );
}
