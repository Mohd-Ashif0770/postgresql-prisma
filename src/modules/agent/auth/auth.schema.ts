import { z } from "zod";

export const firmTypeEnum = z.enum([
  "INDIVIDUAL",
  "PARTNERSHIP",
  "LLP",
  "PRIVATE_LIMITED",
  "PUBLIC_LIMITED"
], {
  message: "Firm type is required"
});

export const businessTypeEnum = z.enum([
  "MANUFACTURING",
  "RETAIL",
  "IT_SERVICES",
  "FINANCE",
  "HEALTHCARE",
  "EDUCATION",
  "OTHER"
], {
  message: "Business type is required"
});

export const registerSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(1, "First name is required"),

    lastName: z
      .string()
      .trim()
      .min(1, "Last name is required"),

    email: z
      .string()
      .trim()
      .email("Invalid email address"),

    contactNumber: z
      .string()
      .regex(/^\d{10}$/, "Contact must be a 10-digit number"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters long"),

    confirmPassword: z
      .string()
      .min(6, "Confirm password must be at least 6 characters long"),

    firmType:firmTypeEnum,
    businessType:businessTypeEnum,

    acceptedTerms: z.boolean(),


    // Optional demo fields
    demoDate: z.string().optional(),
    timeSlot: z.string().optional(),

  })
  .strict() // user cannot send extra fields

  // 🔐 Confirm password validation
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
  })

  // ✅ Accepted terms validation
  .refine((data) => data.acceptedTerms === true, {
  message: "You must accept the terms and conditions",
  path: ["acceptedTerms"]
})

  // 📅 Optional demo consistency validation
  .refine(
    (data) =>
      (!data.demoDate && !data.timeSlot) ||
      (data.demoDate && data.timeSlot),
    {
      message: "Both demo date and time slot are required to schedule a demo",
      path: ["demoDate"]
    }
  );


 /* ================= LOGIN ================= */

export const loginSchema = z
  .object({
    email: z.email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
    rememberMe: z.boolean().optional().default(false)
  })
  .strict();

