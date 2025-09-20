import { z } from '@hono/zod-openapi'

// Base schemas
export const studentIdSchema = z
  .string()
  .regex(/^69\d{6}$/, 'Student ID must be 8 digits starting with 69')

export const programCodeSchema = z
  .string()
  .regex(/^[1-9]\d{7}$/, 'Program code must be 8 digits not starting with 0')

export const subjectCodeSchema = z
  .string()
  .regex(
    /^(0550\d{3}|9069\d{4})$/,
    'Subject code must be 8 digits starting with 0550 (faculty) or 9069 (general)'
  )

export const emailSchema = z.string().email('Invalid email format')

export const birthDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Birth date must be in YYYY-MM-DD format')
  .refine(date => {
    const birthDate = new Date(date)
    const today = new Date()
    const age = today.getFullYear() - birthDate.getFullYear()
    return age >= 15
  }, 'Student must be at least 15 years old')

// Student schemas
export const createStudentSchema = z.object({
  studentId: studentIdSchema,
  title: z.string().min(1, 'Title is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  birthDate: birthDateSchema,
  currentSchool: z.string().min(1, 'Current school is required'),
  email: emailSchema,
  programCode: programCodeSchema,
  password: z.string().min(6, 'Password must be at least 6 characters')
})

export const updateStudentSchema = createStudentSchema.partial()

export const studentResponseSchema = z.object({
  id: z.number(),
  studentId: z.string(),
  title: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  birthDate: z.string(),
  currentSchool: z.string(),
  email: z.string(),
  programCode: z.string(),
  role: z.enum(['student', 'admin']),
  createdAt: z.string(),
  updatedAt: z.string()
})

export const studentListResponseSchema = z.object({
  students: z.array(studentResponseSchema),
  total: z.number(),
  page: z.number(),
  limit: z.number()
})

// Query schemas
export const studentQuerySchema = z.object({
  search: z.string().optional(),
  school: z.string().optional(),
  sortBy: z.enum(['name', 'age']).default('name'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10)
})

// Authentication schemas
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required')
})

export const authResponseSchema = z.object({
  user: studentResponseSchema,
  token: z.string().optional()
})
