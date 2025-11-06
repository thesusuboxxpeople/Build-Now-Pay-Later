import { z } from 'zod';

// Reuseable primitives
export const phoneSchema = z
  .string()
  .min(7, 'Phone number is too short')
  .max(20, 'Phone number is too long');

export const nonEmpty = (msg = 'This field is required') => z.string().trim().min(1, msg);

// Very lightweight file schema for React Native pickers
export const fileSchema = z.object({
  uri: nonEmpty('File uri is required'),
  name: nonEmpty('File name is required'),
  size: z.number().optional(),
  type: z.string().optional(),
});

// 1) Resident Address
export const residentAddressSchema = z.object({
  ghanaPostAddress: nonEmpty('Ghana Post Address is required'),
  streetName: nonEmpty('Street Name is required'),
  houseNo: nonEmpty('House number is required'),
  area: nonEmpty('Area is required'),
  utilityBill: fileSchema.optional(), // required? keep optional; enforce where needed
});
export type ResidentAddressInput = z.infer<typeof residentAddressSchema>;

// 2) ID Upload
// Ghana Card number - accept letters, numbers, space, hyphen. Keep flexible for now.
export const ghanaCardNumberSchema = z
  .string()
  .trim()
  .min(6, 'Enter a valid Ghana Card number')
  .regex(/^[A-Za-z0-9\-\s]+$/, 'Invalid characters in Ghana Card number');

export const idUploadSchema = z.object({
  cardNumber: ghanaCardNumberSchema,
  frontImage: fileSchema,
  backImage: fileSchema,
});
export type IDUploadInput = z.infer<typeof idUploadSchema>;

// 3) Next of Kin
export const relationshipEnum = z.enum(['Spouse', 'Parent', 'Sibling', 'Child', 'Friend', 'Other']);
export const nextOfKinSchema = z.object({
  fullName: nonEmpty('Full name is required'),
  phone: phoneSchema,
  relationship: relationshipEnum,
});
export type NextOfKinInput = z.infer<typeof nextOfKinSchema>;

// 4) Other Information
export const maritalEnum = z.enum(['Single', 'Married', 'Divorced', 'Widowed'], {
  errorMap: () => ({ message: 'Please select marital status' }),
});
export const employmentEnum = z.enum(['Employed', 'Self-Employed', 'Unemployed', 'Student', 'Retired'], {
  errorMap: () => ({ message: 'Please select employment status' }),
});

export const otherInformationSchema = z.object({
  maritalStatus: maritalEnum,
  employmentStatus: employmentEnum,
  physicallyChallenged: z.boolean(),
});
export type OtherInformationInput = z.infer<typeof otherInformationSchema>;

// 5) Complete Registration (motivation)
export const completeRegistrationSchema = z.object({
  motivation: z
    .string()
    .trim()
    .max(200, 'Motivation must be 200 characters or less')
    .optional()
    .or(z.literal('')),
});
export type CompleteRegistrationInput = z.infer<typeof completeRegistrationSchema>;


