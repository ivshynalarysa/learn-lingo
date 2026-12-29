import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";
import { database } from "../../services/firebase";

import { NavLink } from "react-router-dom";
import { LogIn, LogOut, Heart } from "lucide-react";
import toast from "react-hot-toast";

import Modal, { type ModalType } from "../Modal/Modal";
import RegistrationForm from "../Modal/RegistrationForm/RegistrationForm";
import LoginForm from "../Modal/LoginForm/LoginForm";

import { useAuth } from "../../hooks/useAuth";
import { logoutUser } from "../../services/authService";

import logo from "../../assets/ukraine.svg";

import styles from "./Header.module.css";

function Header() {
  const [modalType, setModalType] = useState<ModalType | null>(null);
  const { user, isLoggedIn } = useAuth();
  const [hasFavorites, setHasFavorites] = useState(false);

  useEffect(
    function () {
      if (!user) {
        return;
      }

      const favoritesRef = ref(database, `users/${user.uid}/favorites`);

      const unsubscribe = onValue(favoritesRef, function (snapshot) {
        setHasFavorites(snapshot.exists());
      });

      return unsubscribe;
    },
    [user],
  );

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
          <NavLink className={styles.logo} to="/">
            <span className={styles.logoIcon}>
              <img src={logo} alt="LearnLingo Logo" />
            </span>
            <span>LearnLingo</span>
          </NavLink>

          <nav className={styles.navigation}>
            <NavLink className={styles.navLink} to="/">
              Home
            </NavLink>

            <NavLink className={styles.navLink} to="/teachers">
              Teachers
            </NavLink>
          </nav>

          <div className={styles.authButtons}>
            {isLoggedIn ? (
              <>
                <NavLink to="/favorites" className={styles.favoritesButton}>
                  <Heart
                    size={18}
                    color={hasFavorites ? "#f4c550" : "#121417"}
                    fill={hasFavorites ? "#f4c550" : "none"}
                  />
                </NavLink>

                <span className={styles.userName}>
                  {user?.displayName || user?.email}
                </span>

                <button
                  className={styles.loginButton}
                  type="button"
                  onClick={handleLogout}
                >
                  <LogOut size={16} color="#f4c550" />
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
                  <LogIn size={16} color="#f4c550" />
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
