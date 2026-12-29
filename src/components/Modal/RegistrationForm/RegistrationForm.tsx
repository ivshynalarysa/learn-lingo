
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

import { registerUser } from "../../../services/authService";
import {
  registrationSchema,
  type RegistrationFormValues,
} from "../../../schemas/authSchema";

import styles from "./RegistrationForm.module.css";

interface RegistrationFormProps {
  onClose: () => void;
  onSwitchToLogin: () => void;
}

function RegistrationForm({
  onClose,
  onSwitchToLogin,
}: RegistrationFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationFormValues>({
    resolver: yupResolver(registrationSchema),
  });

  function togglePasswordVisibility() {
    setShowPassword(function (prevState) {
      return !prevState;
    });
  }

  async function onSubmit(data: RegistrationFormValues) {
    try {
      setIsSubmitting(true);

      await registerUser(data.name, data.email, data.password);

      toast.success("Registration successful!");
      onClose();
    } catch (error) {
      console.error("Registration error:", error);

      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "auth/email-already-in-use"
      ) {
        toast.error("This email is already registered. Please log in.");
        return;
      }

      toast.error("Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <h2 id="registration-title" className={styles.title}>
        Registration
      </h2>

      <p className={styles.description}>
        Thank you for your interest in our platform! In order to
        register, we need some information. Please provide us with
        the following information.
      </p>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <label className={styles.field}>
          <input
            type="text"
            placeholder="Name"
            {...register("name")}
          />

          {errors.name && (
            <span className={styles.error}>
              {errors.name.message}
            </span>
          )}
        </label>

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
          {isSubmitting ? "Signing up..." : "Sign Up"}
        </button>
      </form>

      <p className={styles.switchText}>
        Already have an account?{" "}
        <button
          type="button"
          className={styles.switchButton}
          onClick={onSwitchToLogin}
        >
          Log In
        </button>
      </p>
    </>
  );
}

export default RegistrationForm;
