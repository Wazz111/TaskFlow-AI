import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long'),
  name: z.string().min(1, 'Name is required'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

export const verifyEmailSchema = z.object({
  token: z.string().min(1, 'Verification token is required'),
});

export type VerifyEmailInput =
    z.infer<typeof verifyEmailSchema>;

export const resendVerificationSchema = z.object({
  email: z.string().email("Invalid email address"),
    });

export type ResendVerificationInput =
  z.infer<typeof resendVerificationSchema>;


  export const forgotPasswordSchema = z.object({
    email: z
      .string()
      .trim()
      .email("Invalid email address"),
  });

  export type ForgotPasswordInput = z.infer<
    typeof forgotPasswordSchema
  >;

  export const resetPasswordSchema = z.object({
    token: z
      .string()
      .regex(/^[a-fA-F0-9]{64}$/, "Invalid reset token"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(72, "Password cannot exceed 72 characters"),
  });

  export type ResetPasswordInput = z.infer<
    typeof resetPasswordSchema
  >;
