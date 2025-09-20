import { z } from '@hono/zod-openapi'

// Grade schema
export const gradeSchema = z.enum(['A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F'])

// Registration schemas
export const createRegistrationSchema = z.object({
  studentId: z
    .string()
    .regex(/^69\d{6}$/, 'Student ID must be 8 digits starting with 69'),
  subjectCode: z
    .string()
    .regex(/^(0550\d{3}|9069\d{4})$/, 'Subject code must be valid')
})

export const updateGradeSchema = z.object({
  grade: gradeSchema,
  studentId: z
    .string()
    .regex(/^69\d{6}$/, 'Student ID must be 8 digits starting with 69'),
  subjectCode: z
    .string()
    .regex(/^(0550\d{3}|9069\d{4})$/, 'Subject code must be valid')
})

export const registrationResponseSchema = z.object({
  id: z.number(),
  studentId: z.string(),
  subjectCode: z.string(),
  grade: z.enum(['A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F']).nullable(),
  registrationDate: z.string(),
  gradedDate: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string()
})

// Student registration info with subject details
export const studentRegistrationResponseSchema = z.object({
  id: z.number(),
  studentId: z.string(),
  subjectCode: z.string(),
  subjectName: z.string(),
  credits: z.number(),
  instructor: z.string(),
  grade: gradeSchema.nullable(),
  registrationDate: z.string(),
  gradedDate: z.string().nullable()
})

// Available subjects for registration (not yet registered)
export const availableSubjectResponseSchema = z.object({
  subjectCode: z.string(),
  subjectName: z.string(),
  credits: z.number(),
  instructor: z.string(),
  prerequisiteCode: z.string().nullable(),
  prerequisiteName: z.string().nullable(),
  prerequisitePassed: z.boolean(),
  semester: z.enum(['1', '2']),
  canRegister: z.boolean(),
  reason: z.string().nullable() // why can't register if false
})

// Grade assignment schemas
export const gradeAssignmentSchema = z.object({
  studentId: z
    .string()
    .regex(/^69\d{6}$/, 'Student ID must be 8 digits starting with 69'),
  subjectCode: z
    .string()
    .regex(/^(0550\d{3}|9069\d{4})$/, 'Subject code must be valid'),
  grade: gradeSchema
})

export const bulkGradeAssignmentSchema = z.object({
  subjectCode: z
    .string()
    .regex(/^(0550\d{3}|9069\d{4})$/, 'Subject code must be valid'),
  grades: z.array(
    z.object({
      studentId: z
        .string()
        .regex(/^69\d{6}$/, 'Student ID must be 8 digits starting with 69'),
      grade: gradeSchema
    })
  )
})

// Registration statistics
export const registrationStatsSchema = z.object({
  subjectCode: z.string(),
  subjectName: z.string(),
  totalRegistered: z.number(),
  totalGraded: z.number(),
  gradeDistribution: z.record(gradeSchema, z.number())
})

// Query schemas
export const registrationQuerySchema = z.object({
  studentId: z.string().optional(),
  subjectCode: z.string().optional(),
  graded: z.coerce.boolean().optional(),
  semester: z.enum(['1', '2']).optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10)
})

export const availableSubjectsQuerySchema = z.object({
  studentId: z
    .string()
    .regex(/^69\d{6}$/, 'Student ID must be 8 digits starting with 69'),
  semester: z.enum(['1', '2']).optional(),
  programCode: z.string().optional()
})
