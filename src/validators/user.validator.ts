import { z } from "zod";

const userSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.string().email("Invalid email"),
  contact: z.string().min(1, "Contact is required"),
  password: z.string().min(1, "Password is required"),
  confirmPassword: z.string().min(1),
  address: z.string().optional(),
})
 .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default userSchema;
