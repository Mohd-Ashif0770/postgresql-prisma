import { z } from "zod";

export const registerUserSchema = z.object({
    firstName: z
      .string()
      .min(1, "First name is required")
      .trim(),

    lastName: z
      .string()
      .min(1, "Last name is required")
      .trim(),

    email: z
      .string()
      .email("Invalid email address"),

    contact: z
      .string()
      .regex(/^\d{10}$/, "Contact must be a 10-digit number"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters"),

    confirmPassword: z
      .string()
      .min(6, "Confirm password is required"),

    address: z
      .string()
      .optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// ✅ Auto-inferred TypeScript type
export type RegisterUserInput = z.infer<typeof registerUserSchema>;
