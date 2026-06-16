"use client";

import { ReactNode } from "react";
import { LoadingScreen } from "@/components/loading-screen";
import { SmoothScrollProvider } from "@/components/smooth-scroll";
import { CursorGlow } from "@/components/cursor-glow";
import { MouseFollower } from "@/components/mouse-follower";
import { CommandMenu } from "@/components/command-menu";

interface PortfolioShellProps {
  children: ReactNode;
  showCursor?: boolean;
  showGlow?: boolean;
}

export function PortfolioShell({
  children,
  showCursor = true,
  showGlow = true,
}: PortfolioShellProps) {
  return (
    <>
      <LoadingScreen />
      <SmoothScrollProvider />
      {showGlow && <CursorGlow />}
      {showCursor && <MouseFollower />}
      <CommandMenu />
      {children}
    </>
  );
}
