"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { name: "Tableau de bord", href: "/", icon: "dashboard" },
    { name: "Coffre-fort", href: "/coffre-fort", icon: "lock" },
    { name: "Mes Démarches", href: "/suivi-passeport", icon: "folder_shared" },
    { name: "Paiements", href: "/senepay", icon: "account_balance_wallet" },
    { name: "Entreprise", href: "/entreprise", icon: "business_center" },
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
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl">
            G
          </div>
          <span className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Galsen<span className="text-primary">Connect</span>
          </span>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-6 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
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
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-neutral-light dark:border-neutral-dark">
          <Link href="/profil" className="flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
            <Image
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20"
              src="/images/avatar.jpg"
              width={40}
              height={40}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">Moussa Diop</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">ID: SN-DK-1992-004</p>
            </div>
          </Link>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white dark:bg-surface-dark border-b border-neutral-light dark:border-neutral-dark p-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold">G</div>
            <span className="font-bold text-neutral-900 dark:text-white">GalsenConnect</span>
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
