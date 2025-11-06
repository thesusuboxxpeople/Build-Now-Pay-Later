import { z } from 'zod';

// Common
export const phoneSchema = z
  .string()
  .min(7, 'Phone number is too short')
  .max(20, 'Phone number is too long');

export const emailSchema = z
  .string()
  .email('Please enter a valid email address');

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters long');

// Login
export const loginWithPhoneSchema = z.object({
  phone: phoneSchema,
  password: passwordSchema,
});

export const loginWithEmailSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

// Registration - Initiate Registration (send OTP)
export const initiateRegistrationSchema = z.object({
  phone: z.string().optional().refine((val) => !val || val.length >= 7, {
    message: 'Phone number is too short',
  }),
  email: z.string().optional().refine((val) => !val || z.string().email().safeParse(val).success, {
    message: 'Please enter a valid email address',
  }),
}).refine((data) => data.phone || data.email, {
  message: 'Either phone or email is required',
});

// Registration - Complete Registration
export const completeRegistrationSchema = z.object({
  phone: z.string().optional().refine((val) => !val || val.length >= 7, {
    message: 'Phone number is too short',
  }),
  email: z.string().optional().refine((val) => !val || z.string().email().safeParse(val).success, {
    message: 'Please enter a valid email address',
  }),
  full_name: z.string().min(3, 'Full name must be at least 3 characters'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  password_confirmation: z.string(),
  gender: z.enum(['Male', 'Female']),
  date_of_birth: z.string().min(1, 'Date of birth is required'),
  customer_type: z.enum(['buyer', 'lister']),
  business_name: z.string().optional(),
  otp_id: z.string().min(1, 'OTP ID is required'),
}).refine((data) => data.password === data.password_confirmation, {
  message: 'Passwords do not match',
  path: ['password_confirmation'],
}).refine((data) => data.phone || data.email, {
  message: 'Either phone or email is required',
}).refine((data) => {
  if (data.customer_type === 'lister') {
    return data.business_name && data.business_name.trim().length >= 2;
  }
  return true;
}, {
  message: 'Business name is required for lister accounts',
  path: ['business_name'],
});

// OTP Verification
export const verifyOTPSchema = z.object({
  otp_id: z.string().min(1, 'OTP ID is required'),
  otp_code: z.string().length(6, 'OTP code must be 6 digits'),
  phone: phoneSchema.optional(),
  email: emailSchema.optional(),
}).refine((data) => data.phone || data.email, {
  message: 'Either phone or email is required',
});

// Forget Password
export const forgetPasswordByEmailSchema = z.object({
  email: emailSchema,
});

export const forgetPasswordByPhoneSchema = z.object({
  phone: phoneSchema,
});

// Reset Password
export const resetPasswordSchema = z
  .object({
    newPassword: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type LoginWithPhoneInput = z.infer<typeof loginWithPhoneSchema>;
export type LoginWithEmailInput = z.infer<typeof loginWithEmailSchema>;
export type InitiateRegistrationInput = z.infer<typeof initiateRegistrationSchema>;
export type CompleteRegistrationInput = z.infer<typeof completeRegistrationSchema>;
export type VerifyOTPInput = z.infer<typeof verifyOTPSchema>;
export type ForgetPasswordByEmailInput = z.infer<typeof forgetPasswordByEmailSchema>;
export type ForgetPasswordByPhoneInput = z.infer<typeof forgetPasswordByPhoneSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;






