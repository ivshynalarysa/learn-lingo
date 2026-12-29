import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import type { Teacher } from "../../../types/teacher";
import {
  bookingSchema,
  type BookingFormValues,
} from "../../../schemas/bookingSchema";

import styles from "./BookingForm.module.css";

interface BookingFormProps {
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

function BookingForm({ teacher, onClose }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<BookingFormValues>({
  resolver: yupResolver(bookingSchema),
  mode: "onBlur",
  reValidateMode: "onChange",
  defaultValues: {
    reason: "career",
  },
});

  async function onSubmit(data: BookingFormValues) {
    try {
      setIsSubmitting(true);

      console.log("Booking data:", data);
      console.log("Selected teacher:", teacher);

      toast.success("Your booking request has been submitted!");
      onClose();
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <h2 id="booking-title" className={styles.title}>
        Book trial lesson
      </h2>

      <p className={styles.description}>
        Our experienced tutor will assess your current language level, discuss
        your learning goals, and tailor the lesson to your specific needs.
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
            What is your main reason for learning {teacher.languages[0]}?
          </legend>

          {reasons.map(function (reason) {
            return (
              <label className={styles.radioLabel} key={reason.value}>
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
            <p className={styles.error}>{errors.reason.message}</p>
          )}
        </fieldset>

        
<div className={styles.fields}>
  <label className={styles.inputLabel}>
    <input
      type="text"
      placeholder="Full Name"
      autoComplete="name"
      aria-invalid={!!errors.name}
      className={errors.name ? styles.invalid : ""}
      {...register("name")}
    />
    {errors.name && (
      <span className={styles.error}>{errors.name.message}</span>
    )}
  </label>

  <label className={styles.inputLabel}>
    <input
      type="email"
      placeholder="Email"
      autoComplete="email"
      aria-invalid={!!errors.email}
      className={errors.email ? styles.invalid : ""}
      {...register("email")}
    />
    {errors.email && (
      <span className={styles.error}>{errors.email.message}</span>
    )}
  </label>

  <label className={styles.inputLabel}>
    <input
      type="tel"
      placeholder="Phone number"
      autoComplete="tel"
      aria-invalid={!!errors.phone}
      className={errors.phone ? styles.invalid : ""}
      {...register("phone")}
    />
    {errors.phone && (
      <span className={styles.error}>{errors.phone.message}</span>
    )}
  </label>
</div>


        <button
          className={styles.submitButton}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Book"}
        </button>
      </form>
    </>
  );
}

export default BookingForm;
