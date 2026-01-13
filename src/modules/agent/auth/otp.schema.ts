import { z } from "zod";

export const sendRegisterOtpSchema = z
  .object({
    type: z.enum(["PHONE", "EMAIL"]),
    identifier: z.string().min(1)
  })
  .strict()
  .superRefine((data, ctx) => {
    if (data.type === "PHONE") {
      if (!/^\d{10}$/.test(data.identifier)) {
        ctx.addIssue({
          path: ["identifier"],
          message: "Invalid phone number",
          code: z.ZodIssueCode.custom
        });
      }
    }

    if (data.type === "EMAIL") {
      const emailCheck = z.string().email().safeParse(data.identifier);
      if (!emailCheck.success) {
        ctx.addIssue({
          path: ["identifier"],
          message: "Invalid email address",
          code: z.ZodIssueCode.custom
        });
      }
    }
  });


  // ================= VERIFY REGISTER OTP =================
  export const verifyRegisterOtpSchema = z
  .object({
    type: z.enum(["PHONE", "EMAIL"]),
    identifier: z.string().min(1),
    otp: z.string().length(6, "OTP must be 6 digits")
  })
  .strict();
