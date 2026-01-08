import { z } from "zod";

const userSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.email("Invalid email"),
  contact: z.string().regex(/^\d{10}$/, "Contact must be a 10-digit number"),
  password: z.string().min(6, "Password is required"),
  confirmPassword: z.string().min(6,"Confirm password is required"),
  address: z.string().optional(),
})
 .strict()  //user did not add extra fields
 .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default userSchema;
