"use client";

import { useAuth } from "@/app/context/AuthContext";

export default function NavBar() {
  const { user, openAuthModal, logout } = useAuth();

  return (
    <nav className="nav">
      <div className="nav__wrapper">
        <figure className="nav__img--mask">
          <img
            className="nav__img"
            src="/assets/logo.png"
            alt="Summarist logo"
          />
        </figure>

        <ul className="nav__list--wrapper">
          <li
            className="nav__list nav__list--login"
            onClick={user ? logout : openAuthModal}
          >
            {user ? "Logout" : "Login"}
          </li>

          <li className="nav__list nav__list--mobile">About</li>
          <li className="nav__list nav__list--mobile">Contact</li>
          <li className="nav__list nav__list--mobile">Help</li>
        </ul>
      </div>
    </nav>
  );
}
