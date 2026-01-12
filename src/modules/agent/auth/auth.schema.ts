import { z } from "zod";

/* ================= ENUMS ================= */

export const firmTypeEnum = z.enum(
  [
    "INDIVIDUAL",
    "PARTNERSHIP",
    "LLP",
    "PRIVATE_LIMITED",
    "PUBLIC_LIMITED"
  ],
  {
    message: "Firm type is required"
  }
);

export const businessTypeEnum = z.enum(
  [
    "MANUFACTURING",
    "RETAIL",
    "IT_SERVICES",
    "FINANCE",
    "HEALTHCARE",
    "EDUCATION",
    "OTHER"
  ],
  {
    message: "Business type is required"
  }
);

/* ================= REGISTER ================= */

export const registerSchema = z
  .object({
    firstName: z.string().trim().min(1, "First name is required"),

    lastName: z.string().trim().min(1, "Last name is required"),

    email: z.string().trim().email("Invalid email address"),

    contactNumber: z
      .string()
      .regex(/^\d{10}$/, "Contact must be a 10-digit number"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters long"),

    confirmPassword: z
      .string()
      .min(6, "Confirm password must be at least 6 characters long"),

    companyName: z.string().trim().min(1, "Company name is required"),  

    firmType: firmTypeEnum,

    businessType: z.string().min(1, "Business type is required"),

    acceptedTerms: z
    .boolean()
    .refine((val) => val === true, {
     message: "You must accept the terms and conditions"
  })

  })
  .strict()  //no extrea fields from user side

  // 🔐 Confirm password validation
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
  });

/* ================= LOGIN ================= */

export const loginSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
    rememberMe: z.boolean().optional().default(false)
  })
  .strict();
