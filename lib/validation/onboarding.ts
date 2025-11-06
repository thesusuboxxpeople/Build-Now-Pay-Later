import { z } from 'zod';

// Reusable primitives
export const phoneSchema = z
  .string()
  .min(7, 'Phone number is too short')
  .max(20, 'Phone number is too long');

export const emailSchema = z
  .string()
  .email('Please enter a valid email address');

export const fullNameSchema = z
  .string()
  .trim()
  .min(3, 'Full name must be at least 3 characters')
  .max(50, 'Full name must be less than 50 characters');

export const dateOfBirthSchema = z
  .date({
    required_error: 'Date of birth is required',
    invalid_type_error: 'Please select a valid date',
  })
  .refine((date) => {
    const today = new Date();
    const age = today.getFullYear() - date.getFullYear();
    return age >= 18 && age <= 100;
  }, 'You must be between 18 and 100 years old');

export const genderSchema = z.enum(['Male', 'Female'], {
  errorMap: () => ({ message: 'Please select your gender' }),
});

export const customerTypeSchema = z.enum(['lister', 'buyer'], {
  errorMap: () => ({ message: 'Please select a customer type' }),
});

export const strongPasswordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

// Step 1: Personal Information
export const personalInfoSchema = z.object({
  fullName: fullNameSchema,
  dateOfBirth: dateOfBirthSchema,
  gender: genderSchema,
});

// Step 2: Customer Type
export const customerTypeSelectionSchema = z.object({
  customerType: customerTypeSchema,
});

// Step 3: Password Setup
export const passwordSetupSchema = z
  .object({
    password: strongPasswordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

// Complete onboarding schema
export const completeOnboardingSchema = z.object({
  personalInfo: personalInfoSchema,
  customerType: customerTypeSelectionSchema,
  password: passwordSetupSchema,
});

// Export types
export type PersonalInfoInput = z.infer<typeof personalInfoSchema>;
export type CustomerTypeSelectionInput = z.infer<typeof customerTypeSelectionSchema>;
export type PasswordSetupInput = z.infer<typeof passwordSetupSchema>;
export type CompleteOnboardingInput = z.infer<typeof completeOnboardingSchema>;
