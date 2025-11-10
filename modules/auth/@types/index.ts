import z from "zod";

export const registerSchema = z
  .object({
    email: z.email("Invalid email").min(1, "Email is required"),
    name: z.string().min(1, "Name is required"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(6, "Password must be at least 6 characters"),
    password_confirm: z
      .string()
      .min(1, "Password is required")
      .min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.password_confirm, {
    message: "Passwords must match",
    path: ["password_confirm"],
  });

export type RegisterProps = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email("Invalid email").min(1, "Email is required"),
  password: z.string().min(1, "Password is required"),
});

export type LoginProps = z.infer<typeof loginSchema>;
