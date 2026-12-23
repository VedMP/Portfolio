"use client";

/**
 * @file ClientShell.tsx
 * @description Root interactive shell wrapping Navbar, main content landmark,
 * collapsed Contact/Footer band, ToastProvider, and ATS PrintResumeView.
 */

import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PrintResumeView from "@/components/print/PrintResumeView";
import { ToastProvider } from "@/components/ui/Toast";

export default function ClientShell({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col w-full">
        <div className="min-h-screen flex flex-col w-full no-print">
          <Navbar />

          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 pt-8 sm:pt-10 focus:outline-none"
          >
            {children}
          </main>

          <Footer />
        </div>

        <PrintResumeView />
      </div>
    </ToastProvider>
  );
}
