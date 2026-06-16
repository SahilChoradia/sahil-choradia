"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { navLinks, themes, personal } from "@/lib/data";
import {
  Home,
  Palette,
  Mail,
  FileText,
  Sparkles,
  Layers,
  Crown,
} from "lucide-react";

const themeIcons = {
  modern: Sparkles,
  creative: Layers,
  premium: Crown,
};

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search navigation, themes, actions..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Themes">
          {themes.map((theme) => {
            const Icon = themeIcons[theme.id as keyof typeof themeIcons];
            return (
              <CommandItem
                key={theme.id}
                onSelect={() => run(() => router.push(theme.href))}
              >
                <Icon className="mr-2 h-4 w-4" />
                {theme.name} — {theme.description}
              </CommandItem>
            );
          })}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Navigation">
          {navLinks.map((link) => (
            <CommandItem
              key={link.href}
              onSelect={() => run(() => {
                const el = document.querySelector(link.href);
                el?.scrollIntoView({ behavior: "smooth" });
              })}
            >
              <FileText className="mr-2 h-4 w-4" />
              {link.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => run(() => router.push("/"))}>
            <Home className="mr-2 h-4 w-4" />
            Home — Theme Selector
          </CommandItem>
          <CommandItem onSelect={() => run(() => window.open(`mailto:${personal.email}`))}>
            <Mail className="mr-2 h-4 w-4" />
            Email {personal.name}
          </CommandItem>
          <CommandItem onSelect={() => run(() => document.documentElement.classList.toggle("dark"))}>
            <Palette className="mr-2 h-4 w-4" />
            Toggle Dark Mode
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
