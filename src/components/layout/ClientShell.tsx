"use client";

/**
 * @file ClientShell.tsx
 * @description Root interactive application shell wrapping Navbar, main content landmark,
 * Footer, ToastProvider, CommandPalette (⌘K / Ctrl+K / /), and ATS PrintResumeView.
 * Coordinates inert background focus isolation when the CommandPalette modal is active.
 */

import { ReactNode, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CommandPalette from "@/components/cmdk/CommandPalette";
import PrintResumeView from "@/components/print/PrintResumeView";
import { ToastProvider } from "@/components/ui/Toast";

export default function ClientShell({ children }: { children: ReactNode }) {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
      if (
        e.key === "/" &&
        !isCommandOpen &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        !(document.activeElement as HTMLElement | null)?.isContentEditable
      ) {
        e.preventDefault();
        setIsCommandOpen(true);
      }
    };

    const handleOpenCommand = () => setIsCommandOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("portfolio:open-command", handleOpenCommand);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("portfolio:open-command", handleOpenCommand);
    };
  }, [isCommandOpen]);

  const handleSelectProject = (projectId: string) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:select-project", { detail: { projectId } })
    );
    if (window.location.pathname === "/") {
      window.history.replaceState(null, "", `#project-${projectId}`);
      requestAnimationFrame(() => {
        const el =
          document.getElementById(`project-${projectId}`) ||
          document.getElementById("projects");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      router.push(`/#project-${projectId}`);
    }
  };

  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col w-full">
        <div
          className="min-h-screen flex flex-col w-full no-print"
          inert={isCommandOpen ? true : undefined}
        >
          <Navbar onOpenCommandMenu={() => setIsCommandOpen(true)} />

          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-20 focus:outline-none"
          >
            {children}
          </main>

          <Footer />
        </div>

        <CommandPalette
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
          onSelectProject={handleSelectProject}
        />

        <PrintResumeView />
      </div>
    </ToastProvider>
  );
}
