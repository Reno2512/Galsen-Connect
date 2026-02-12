"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function EnterpriseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { name: "Tableau de bord", href: "/entreprise", icon: "dashboard" },
    { name: "Documents", href: "#", icon: "description" },
    { name: "Fiscalité", href: "#", icon: "account_balance" },
    { name: "Services", href: "#", icon: "work_outline" },
    { name: "Paramètres", href: "#", icon: "settings" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-surface-dark border-r border-neutral-light dark:border-neutral-dark
        transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex flex-col
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-emerald-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
            GC
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight text-neutral-900 dark:text-white">Galsen Connect</h1>
            <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">ENTREPRISE</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-6 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-neutral-500 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                }`}
                onClick={() => setIsSidebarOpen(false)}
              >
                <span className={`material-icons text-xl ${isActive ? "" : "group-hover:text-primary transition-colors"}`}>{item.icon}</span>
                <span className="font-medium">{item.name}</span>
                {item.name === "Fiscalité" && <span className="ml-auto w-2 h-2 bg-red-500 rounded-full"></span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-neutral-light dark:border-neutral-dark">
          <Link href="/" className="flex items-center gap-3 px-4 py-2 w-full text-neutral-500 hover:text-red-500 transition-colors">
            <span className="material-icons">logout</span>
            <span className="text-sm font-medium">Déconnexion</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white dark:bg-surface-dark border-b border-neutral-light dark:border-neutral-dark p-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="font-bold text-neutral-900 dark:text-white">Galsen Connect <span className="text-primary text-xs">ENTREPRISE</span></span>
          </div>
          <button
            className="text-neutral-500 hover:text-primary p-2 focus:outline-none"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <span className="material-icons">menu</span>
          </button>
        </header>

        <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark scroll-smooth">
            {children}
        </main>
      </div>
    </div>
  );
}
