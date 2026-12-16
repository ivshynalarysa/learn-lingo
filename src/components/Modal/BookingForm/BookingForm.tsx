
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import type { Teacher } from "../../../types/teacher";
import {
  bookingSchema,
  type BookingFormValues,
} from "../../../schemas/bookingSchema";

import styles from "./BookingModal.module.css";

interface BookingModalProps {
  teacher: Teacher;
  onClose: () => void;
}

const reasons = [
  { value: "career", label: "Career and business" },
  { value: "kids", label: "Lesson for kids" },
  { value: "living-abroad", label: "Living abroad" },
  { value: "exams", label: "Exams and coursework" },
  { value: "culture", label: "Culture, travel or hobby" },
];

function BookingModal({ teacher, onClose }: BookingModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: yupResolver(bookingSchema),
    defaultValues: {
      reason: "career",
    },
  });

  useEffect(function () {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return function () {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function onSubmit(data: BookingFormValues) {
    console.log("Booking data:", data);
    console.log("Selected teacher:", teacher);

    toast.success("Your booking request has been submitted!");
    onClose();
  }

  function handleBackdropClick(
    event: React.MouseEvent<HTMLDivElement>
  ) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      className={styles.backdrop}
      onMouseDown={handleBackdropClick}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >
        <button
          className={styles.closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        <h2 id="booking-title" className={styles.title}>
          Book trial lesson
        </h2>

        <p className={styles.description}>
          Our experienced tutor will assess your current language
          level, discuss your learning goals, and tailor the lesson
          to your specific needs.
        </p>

        <div className={styles.teacher}>
          <img
            src={teacher.avatar_url}
            alt={`${teacher.name} ${teacher.surname}`}
            className={styles.teacherAvatar}
          />

          <div>
            <span className={styles.teacherLabel}>Your teacher</span>
            <p className={styles.teacherName}>
              {teacher.name} {teacher.surname}
            </p>
          </div>
        </div>

        <form
          className={styles.form}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <fieldset className={styles.fieldset}>
            <legend className={styles.question}>
                          What is your main reason for learning {" "}
                          {teacher.languages[0] }?
            </legend>

            {reasons.map(function (reason) {
              return (
                <label
                  className={styles.radioLabel}
                  key={reason.value}
                >
                  <input
                    type="radio"
                    value={reason.value}
                    {...register("reason")}
                  />
                  <span>{reason.label}</span>
                </label>
              );
            })}

            {errors.reason && (
              <p className={styles.error}>
                {errors.reason.message}
              </p>
            )}
          </fieldset>

          <div className={styles.fields}>
            <label className={styles.inputLabel}>
              <input
                type="text"
                placeholder="Full Name"
                {...register("name")}
              />
              {errors.name && (
                <span className={styles.error}>
                  {errors.name.message}
                </span>
              )}
            </label>

            <label className={styles.inputLabel}>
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

            <label className={styles.inputLabel}>
              <input
                type="tel"
                placeholder="Phone number"
                {...register("phone")}
              />
              {errors.phone && (
                <span className={styles.error}>
                  {errors.phone.message}
                </span>
              )}
            </label>
          </div>

          <button className={styles.submitButton} type="submit">
            Book
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookingModal;
