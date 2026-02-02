import { z } from 'zod'

const phoneRegex = /^[\d\s\-\+\(\)]{10,20}$/
// Native date input returns YYYY-MM-DD (ISO)
const dateRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/

export const giveawayFormSchema = z.object({
  // Personal Information
  fullName: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name must be less than 100 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(10, 'Please enter a valid phone number')
    .regex(phoneRegex, 'Invalid phone number format'),
  dateOfBirth: z
    .string()
    .min(1, 'Please select your date of birth')
    .regex(dateRegex, 'Please select a valid date'),
  address: z
    .string()
    .min(10, 'Please enter your full address')
    .max(300, 'Address is too long'),
  preferredContact: z.enum(['email', 'phone', 'both'], {
    required_error: 'Please select a preferred contact method',
  }),

  // Eligibility
  isResident: z.enum(['yes', 'no'], {
    required_error: 'Please answer this question',
  }),
  isAdult: z.enum(['yes', 'no'], {
    required_error: 'Please confirm you are at least 18 years old',
  }),
  previousPromotions: z.enum(['yes', 'no']).optional(),

  // Vehicle Preferences
  vehicleModel: z.enum(['atto3', 'tang', 'dolphin', 'yuanpro', 'other'], {
    required_error: 'Please select a BYD model',
  }),
  vehicleModelOther: z.string().max(50).optional(),
  ownsCar: z.enum(['yes', 'no']).optional(),
  whyWin: z.string().max(300, 'Maximum 300 characters').optional(),

  // Terms & Consent
  agreeTerms: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the terms and conditions' }),
  }),
  marketingConsent: z.enum(['yes', 'no']).optional(),
  confirmAccurate: z.enum(['yes', 'no'], {
    required_error: 'Please confirm the information is accurate',
  }),
}).refine(
  (data) =>
    data.vehicleModel !== 'other' || (data.vehicleModelOther?.trim().length ?? 0) > 0,
  { message: 'Please specify the model', path: ['vehicleModelOther'] }
)

export type GiveawayFormData = z.infer<typeof giveawayFormSchema>
