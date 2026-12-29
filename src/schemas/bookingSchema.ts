import * as yup from "yup";

export const bookingSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required")
    .min(2, "Name must contain at least 2 characters")
    .matches(
      /^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u,
      "Please enter a valid name",
    ),
   email: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Please enter a valid email address"),

  phone: yup
    .string()
    .trim()
    .required("Phone number is required")
    .matches(
      /^[+]?[\d\s()-]+$/,
      "Please enter a valid phone number",
  )
    .test(
      "phone-length",
      "Phone number must contain 7–15 digits",
      (value) => {
        if (!value) return true;
        const digits = value.replace(/\D/g, "");
        return digits.length >= 7 && digits.length <= 15;
      },
    ),

  reason: yup
    .string()
    .oneOf(
      ["career", "kids", "living-abroad", "exams", "culture"],
      "Please select a reason",
    )
    .required("Please select a reason"),
});

export type BookingFormValues = yup.InferType<typeof bookingSchema>;
