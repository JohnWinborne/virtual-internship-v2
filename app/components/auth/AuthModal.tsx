"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "@/app/lib/firebase";
import { useAuth } from "@/app/context/AuthContext";

export default function AuthModal() {
  const router = useRouter();
  const { isAuthModalOpen, closeAuthModal } = useAuth();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!isAuthModalOpen) return null;

  const handleSuccess = () => {
    setEmail("");
    setPassword("");
    setError("");
    closeAuthModal();
    router.push("/for-you");
  };

  const handleAuth = async () => {
    setError("");

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }

      handleSuccess();
    } catch (err: unknown) {
      const errorCode =
        err && typeof err === "object" && "code" in err
          ? String(err.code)
          : "";

      if (errorCode === "auth/invalid-email") {
        setError("Invalid email.");
      } else if (errorCode === "auth/weak-password") {
        setError("Password should be at least 6 characters.");
      } else if (
        errorCode === "auth/user-not-found" ||
        errorCode === "auth/invalid-credential"
      ) {
        setError("User not found or incorrect password.");
      } else if (errorCode === "auth/email-already-in-use") {
        setError("This email is already registered.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  const handleGuestLogin = async () => {
    setError("");

    try {
      await signInWithEmailAndPassword(auth, "guest@gmail.com", "guest123");

      handleSuccess();
    } catch {
      setError(
        "Guest login failed. Make sure the guest account exists in Firebase.",
      );
    }
  };

  return (
    <div className="auth-modal__overlay" onClick={closeAuthModal}>
      <div className="auth-modal__card" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={closeAuthModal}
          className="auth-modal__close"
          aria-label="Close authentication modal"
        >
          ×
        </button>

        <div className="auth-modal__content">
          <h2 className="auth-modal__title">
            {isLogin ? "Log in to Summarist" : "Sign up to Summarist"}
          </h2>

          {isLogin && (
            <>
              <button onClick={handleGuestLogin} className="auth-modal__guest">
                <span className="auth-modal__guest-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4Zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4Z" />
                  </svg>
                </span>

                <span className="auth-modal__button-text">
                  Login as a Guest
                </span>
              </button>

              <div className="auth-modal__divider">
                <div></div>
                <span>or</span>
                <div></div>
              </div>
            </>
          )}

          <button className="auth-modal__google">
            <span className="auth-modal__google-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.24 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06L5.84 9.9C6.71 7.3 9.14 5.38 12 5.38Z"
                />
              </svg>
            </span>

            <span className="auth-modal__button-text">
              {isLogin ? "Login with Google" : "Sign up with Google"}
            </span>
          </button>

          <div className="auth-modal__divider">
            <div></div>
            <span>or</span>
            <div></div>
          </div>

          <input
            type="email"
            placeholder="Email Address"
            className="auth-modal__input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="auth-modal__input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="auth-modal__error">{error}</p>}

          <button onClick={handleAuth} className="auth-modal__login">
            {isLogin ? "Login" : "Sign up"}
          </button>

          {isLogin && (
            <button className="auth-modal__forgot">
              Forgot your password?
            </button>
          )}
        </div>

        <div className="auth-modal__footer">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
          >
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </button>
        </div>
      </div>
    </div>
  );
}
