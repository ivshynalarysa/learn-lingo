
import { useState } from "react";
import { LogIn } from "lucide-react";

import Modal, { type ModalType } from "../Modal/Modal";
import RegistrationForm from "../Modal/RegistrationForm/RegistrationForm";
import LoginForm from "../Modal/LoginForm/LoginForm";

import styles from "./Header.module.css";

function Header() {
  const [modalType, setModalType] = useState<ModalType | null>(null);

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
