"use client";

import { useState } from "react";
import { FiMenu, FiSearch } from "react-icons/fi";
import Sidebar from "./Sidebar";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="dashboard">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <header className="dashboard__topbar">
        <form
          className="dashboard__search"
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <input type="text" placeholder="Search for books" />
          <button type="button" aria-label="Search">
            <FiSearch aria-hidden="true" />
          </button>
        </form>

        <button
          type="button"
          className="dashboard__menu"
          aria-label="Open menu"
          onClick={() => setIsSidebarOpen(true)}
        >
          <FiMenu aria-hidden="true" />
        </button>
      </header>

      <main className="dashboard__main">{children}</main>
    </div>
  );
}
