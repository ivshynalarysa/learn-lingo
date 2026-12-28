
import { useState } from "react";
import { LogIn, LogOut } from "lucide-react";
import toast from "react-hot-toast";

import Modal, { type ModalType } from "../Modal/Modal";
import RegistrationForm from "../Modal/RegistrationForm/RegistrationForm";
import LoginForm from "../Modal/LoginForm/LoginForm";

import styles from "./Header.module.css";
import { useAuth } from "../../hooks/useAuth";
import { logoutUser } from "../../services/authService";

function Header() {
  const [modalType, setModalType] = useState<ModalType | null>(null);
    const { user, isLoggedIn } = useAuth();
    
    async function handleLogout() {
        try {
            await logoutUser();
            toast.success("You have logged out successfully.");
        } catch (error) {
            console.error("Logout error:", error);
            toast.error("Failed to log out. Please try again.");
        }
     }
    
  function closeModal() {
    setModalType(null);
  }

  function openRegistration() {
    setModalType("registration");
  }

  function openLogin() {
    setModalType("login");
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <a className={styles.logo} href="/">
            <span className={styles.logoIcon}>🇺🇦</span>
            <span>LearnLingo</span>
          </a>

          <nav className={styles.navigation}>
            <a href="/" className={styles.navLink}>
              Home
            </a>

            <a href="/teachers" className={styles.navLink}>
              Teachers
            </a>
          </nav>

          <div className={styles.authButtons}>
  {isLoggedIn ? (
    <>
      <span className={styles.userName}>
        {user?.displayName || user?.email}
      </span>

      <button
        className={styles.loginButton}
        type="button"
        onClick={handleLogout}
      >
        <LogOut size={16} />
        <span>Log Out</span>
      </button>
    </>
  ) : (
    <>
      <button
        className={styles.loginButton}
        type="button"
        onClick={openLogin}
      >
        <LogIn size={16} />
        <span>Log In</span>
      </button>

      <button
        className={styles.registerButton}
        type="button"
        onClick={openRegistration}
      >
        Registration
      </button>
    </>
  )}
</div>
        </div>
      </header>

      {modalType && (
        <Modal type={modalType} onClose={closeModal}>
          {modalType === "registration" && (
            <RegistrationForm
              onClose={closeModal}
              onSwitchToLogin={openLogin}
            />
          )}

          {modalType === "login" && (
            <LoginForm
              onClose={closeModal}
              onSwitchToRegistration={openRegistration}
            />
          )}
        </Modal>
      )}
    </>
  );
}

export default Header;
