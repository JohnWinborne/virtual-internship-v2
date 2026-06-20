"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiBookmark,
  FiEdit3,
  FiHelpCircle,
  FiHome,
  FiLogIn,
  FiLogOut,
  FiSearch,
  FiSettings,
} from "react-icons/fi";
import { useAuth } from "@/app/context/AuthContext";

const primaryLinks = [
  {
    label: "For you",
    href: "/for-you",
    icon: FiHome,
  },
  {
    label: "My Library",
    href: "/library",
    icon: FiBookmark,
  },
];

const disabledLinks = [
  {
    label: "Highlights",
    icon: FiEdit3,
  },
  {
    label: "Search",
    icon: FiSearch,
  },
];

export default function Sidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const { user, openAuthModal, logout } = useAuth();

  return (
    <>
      <div
        className={`sidebar__backdrop${
          isOpen ? " sidebar__backdrop--open" : ""
        }`}
        onClick={onClose}
      ></div>

      <aside className={`sidebar${isOpen ? " sidebar--open" : ""}`}>
        <Link
          href="/"
          className="sidebar__logo"
          aria-label="Summarist home"
          onClick={onClose}
        >
          <img src="/assets/logo.png" alt="Summarist" />
        </Link>

        <nav className="sidebar__nav" aria-label="Dashboard navigation">
          <div className="sidebar__group">
            {primaryLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`sidebar__link${
                    isActive ? " sidebar__link--active" : ""
                  }`}
                  onClick={onClose}
                >
                  <Icon aria-hidden="true" />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            {disabledLinks.map((link) => {
              const Icon = link.icon;

              return (
                <span
                  key={link.label}
                  className="sidebar__link sidebar__link--disabled"
                >
                  <Icon aria-hidden="true" />
                  <span>{link.label}</span>
                </span>
              );
            })}
          </div>

          <div className="sidebar__group sidebar__group--bottom">
            <Link
              href="/settings"
              className={`sidebar__link${
                pathname === "/settings" ? " sidebar__link--active" : ""
              }`}
              onClick={onClose}
            >
              <FiSettings aria-hidden="true" />
              <span>Settings</span>
            </Link>

            <span className="sidebar__link sidebar__link--disabled">
              <FiHelpCircle aria-hidden="true" />
              <span>Help & Support</span>
            </span>

            <button
              type="button"
              className="sidebar__link sidebar__link--button"
              onClick={() => {
                onClose();
                if (user) {
                  logout();
                } else {
                  openAuthModal();
                }
              }}
            >
              {user ? (
                <FiLogOut aria-hidden="true" />
              ) : (
                <FiLogIn aria-hidden="true" />
              )}
              <span>{user ? "Logout" : "Login"}</span>
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
}
