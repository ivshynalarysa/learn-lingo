
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

import { loginUser } from "../../../services/authService";
import {
  loginSchema,
  type LoginFormValues,
} from "../../../schemas/authSchema";

import styles from "./LoginForm.module.css";

interface LoginFormProps {
  onClose: () => void;
  onSwitchToRegistration: () => void;
}

function LoginForm({
  onClose,
  onSwitchToRegistration,
}: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
  });

  function togglePasswordVisibility() {
    setShowPassword(function (prevState) {
      return !prevState;
    });
  }

  async function onSubmit(data: LoginFormValues) {
    try {
      setIsSubmitting(true);

      await loginUser(data.email, data.password);

      toast.success("Welcome back!");
      onClose();
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Invalid email or password.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <h2 id="login-title" className={styles.title}>
        Log In
      </h2>

      <p className={styles.description}>
        Welcome back! Please enter your credentials to access your account
        and continue your language learning journey.
      </p>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <label className={styles.field}>
          <input
            type="email"
            placeholder="Email"
            {...register("email")}
          />

          {errors.email && (
            <span className={styles.error}>
              {errors.email.message}
            </span>
          )}
        </label>

        <label className={styles.field}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            {...register("password")}
          />

          <button
            className={styles.passwordToggle}
            type="button"
            onClick={togglePasswordVisibility}
            aria-label={
              showPassword ? "Hide password" : "Show password"
            }
          >
            {showPassword ? (
              <Eye size={18} />
            ) : (
              <EyeOff size={18} />
            )}
          </button>

          {errors.password && (
            <span className={styles.error}>
              {errors.password.message}
            </span>
          )}
        </label>

        <button
          className={styles.submitButton}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Logging in..." : "Log In"}
        </button>
      </form>

      <p className={styles.switchText}>
        Don't have an account?{" "}
        <button
          type="button"
          className={styles.switchButton}
          onClick={onSwitchToRegistration}
        >
          Registration
        </button>
      </p>
    </>
  );
}

export default LoginForm;
