import { z } from '@hono/zod-openapi'

// Subject schemas
export const createSubjectSchema = z.object({
  subjectCode: z
    .string()
    .regex(
      /^(0550\d{3}|9069\d{4})$/,
      'Subject code must be 8 digits starting with 0550 (faculty) or 9069 (general)'
    ),
  subjectName: z.string().min(1, 'Subject name is required'),
  credits: z.number().int().min(1, 'Credits must be greater than 0'),
  instructor: z.string().min(1, 'Instructor is required'),
  prerequisiteCode: z
    .string()
    .regex(
      /^(0550\d{3}|9069\d{4})$/,
      'Prerequisite code must be valid subject code'
    )
    .optional()
})

export const updateSubjectSchema = createSubjectSchema.partial()

export const subjectResponseSchema = z.object({
  id: z.number(),
  subjectCode: z.string(),
  subjectName: z.string(),
  credits: z.number(),
  instructor: z.string(),
  prerequisiteCode: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string()
})

export const subjectListResponseSchema = z.object({
  subjects: z.array(subjectResponseSchema),
  total: z.number(),
  page: z.number(),
  limit: z.number()
})

// Subject Structure schemas
export const createSubjectStructureSchema = z.object({
  programCode: z
    .string()
    .regex(/^[1-9]\d{7}$/, 'Program code must be 8 digits not starting with 0'),
  programName: z.string().min(1, 'Program name is required'),
  departmentName: z.string().min(1, 'Department name is required'),
  subjectCode: z
    .string()
    .regex(/^(0550\d{3}|9069\d{4})$/, 'Subject code must be valid'),
  semester: z.enum(['1', '2'])
})

export const subjectStructureResponseSchema = z.object({
  id: z.number(),
  programCode: z.string(),
  programName: z.string(),
  departmentName: z.string(),
  subjectCode: z.string(),
  semester: z.enum(['1', '2']),
  createdAt: z.string(),
  updatedAt: z.string()
})

// Program schemas
export const createProgramSchema = z.object({
  programCode: z
    .string()
    .regex(/^[1-9]\d{7}$/, 'Program code must be 8 digits not starting with 0'),
  programName: z.string().min(1, 'Program name is required'),
  departmentName: z.string().min(1, 'Department name is required')
})

export const programResponseSchema = z.object({
  id: z.number(),
  programCode: z.string(),
  programName: z.string(),
  departmentName: z.string(),
  createdAt: z.string(),
  updatedAt: z.string()
})

// Query schemas
export const subjectQuerySchema = z.object({
  programCode: z.string().optional(),
  semester: z.enum(['1', '2']).optional(),
  search: z.string().optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10)
})
