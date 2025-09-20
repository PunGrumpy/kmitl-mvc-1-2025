import type { z } from '@hono/zod-openapi'
import { and, asc, count, desc, eq, like, sql } from 'drizzle-orm'
import { db } from '../../db'
import { programs, subjectStructure, subjects } from '../../db/schema'
import type {
  createProgramSchema,
  createSubjectSchema,
  createSubjectStructureSchema,
  programResponseSchema,
  subjectListResponseSchema,
  subjectQuerySchema,
  subjectResponseSchema,
  subjectStructureResponseSchema,
  updateSubjectSchema
} from '../../schemas'

// Infer types from schemas
type CreateProgramInput = z.infer<typeof createProgramSchema>
type CreateSubjectInput = z.infer<typeof createSubjectSchema>
type CreateSubjectStructureInput = z.infer<typeof createSubjectStructureSchema>
type ProgramResponse = z.infer<typeof programResponseSchema>
type SubjectListResponse = z.infer<typeof subjectListResponseSchema>
type SubjectQuery = z.infer<typeof subjectQuerySchema>
type SubjectResponse = z.infer<typeof subjectResponseSchema>
type SubjectStructureResponse = z.infer<typeof subjectStructureResponseSchema>
type UpdateSubjectInput = z.infer<typeof updateSubjectSchema>

// Create a new subject
export async function createSubject(
  data: CreateSubjectInput
): Promise<SubjectResponse> {
  const [subject] = await db
    .insert(subjects)
    .values({
      subjectCode: data.subjectCode,
      subjectName: data.subjectName,
      credits: data.credits,
      instructor: data.instructor,
      prerequisiteCode: data.prerequisiteCode || null
    })
    .returning()

  return {
    id: subject.id,
    subjectCode: subject.subjectCode,
    subjectName: subject.subjectName,
    credits: subject.credits,
    instructor: subject.instructor,
    prerequisiteCode: subject.prerequisiteCode,
    createdAt: subject.createdAt,
    updatedAt: subject.updatedAt
  }
}

// Get subject by ID
export async function getSubjectById(
  id: number
): Promise<SubjectResponse | null> {
  const [subject] = await db.select().from(subjects).where(eq(subjects.id, id))

  return subject || null
}

// Get subject by subject code
export async function getSubjectByCode(
  subjectCode: string
): Promise<SubjectResponse | null> {
  const [subject] = await db
    .select()
    .from(subjects)
    .where(eq(subjects.subjectCode, subjectCode))

  return subject || null
}

// Get all subjects with filtering and pagination
export async function getSubjects(
  query: SubjectQuery
): Promise<SubjectListResponse> {
  const { programCode, semester, search, page, limit } = query
  const offset = (page - 1) * limit

  // Build where conditions
  const conditions = []
  if (search) {
    conditions.push(
      sql`(${subjects.subjectName} ILIKE ${`%${search}%`} OR ${subjects.subjectCode} ILIKE ${`%${search}%`})`
    )
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined

  // Get total count
  const [totalResult] = await db
    .select({ count: count() })
    .from(subjects)
    .where(whereClause)

  // Get subjects
  const subjectList = await db
    .select()
    .from(subjects)
    .where(whereClause)
    .orderBy(asc(subjects.subjectCode))
    .limit(limit)
    .offset(offset)

  return {
    subjects: subjectList,
    total: totalResult.count,
    page,
    limit
  }
}

// Get subjects by program and semester (for registration)
export async function getSubjectsByProgramAndSemester(
  programCode: string,
  semester?: string
): Promise<SubjectStructureResponse[]> {
  let query = db
    .select()
    .from(subjectStructure)
    .where(eq(subjectStructure.programCode, programCode))

  if (semester) {
    query = query.where(
      and(
        eq(subjectStructure.programCode, programCode),
        eq(subjectStructure.semester, semester as '1' | '2')
      )
    )
  }

  return await query.orderBy(asc(subjectStructure.subjectCode))
}

// Update subject
export async function updateSubject(
  id: number,
  data: UpdateSubjectInput
): Promise<SubjectResponse | null> {
  const [subject] = await db
    .update(subjects)
    .set({
      ...data,
      updatedAt: new Date().toISOString()
    })
    .where(eq(subjects.id, id))
    .returning()

  return subject || null
}

// Delete subject
export async function deleteSubject(id: number): Promise<boolean> {
  const result = await db.delete(subjects).where(eq(subjects.id, id))

  return result.rowCount > 0
}

// Create program
export async function createProgram(
  data: CreateProgramInput
): Promise<ProgramResponse> {
  const [program] = await db
    .insert(programs)
    .values({
      programCode: data.programCode,
      programName: data.programName,
      departmentName: data.departmentName
    })
    .returning()

  return {
    id: program.id,
    programCode: program.programCode,
    programName: program.programName,
    departmentName: program.departmentName,
    createdAt: program.createdAt,
    updatedAt: program.updatedAt
  }
}

// Get program by code
export async function getProgramByCode(
  programCode: string
): Promise<ProgramResponse | null> {
  const [program] = await db
    .select()
    .from(programs)
    .where(eq(programs.programCode, programCode))

  return program || null
}

// Get all programs
export async function getAllPrograms(): Promise<ProgramResponse[]> {
  return await db.select().from(programs).orderBy(asc(programs.programCode))
}

// Create subject structure
export async function createSubjectStructure(
  data: CreateSubjectStructureInput
): Promise<SubjectStructureResponse> {
  const [structure] = await db
    .insert(subjectStructure)
    .values({
      programCode: data.programCode,
      programName: data.programName,
      departmentName: data.departmentName,
      subjectCode: data.subjectCode,
      semester: data.semester
    })
    .returning()

  return {
    id: structure.id,
    programCode: structure.programCode,
    programName: structure.programName,
    departmentName: structure.departmentName,
    subjectCode: structure.subjectCode,
    semester: structure.semester,
    createdAt: structure.createdAt,
    updatedAt: structure.updatedAt
  }
}

// Get subject structure by program
export async function getSubjectStructureByProgram(
  programCode: string
): Promise<SubjectStructureResponse[]> {
  return await db
    .select()
    .from(subjectStructure)
    .where(eq(subjectStructure.programCode, programCode))
    .orderBy(asc(subjectStructure.semester), asc(subjectStructure.subjectCode))
}

// Get prerequisite information
export async function getPrerequisiteInfo(subjectCode: string): Promise<{
  hasPrerequisite: boolean
  prerequisiteCode: string | null
  prerequisiteName: string | null
}> {
  const subject = await getSubjectByCode(subjectCode)

  if (!subject?.prerequisiteCode) {
    return {
      hasPrerequisite: false,
      prerequisiteCode: null,
      prerequisiteName: null
    }
  }

  const prerequisite = await getSubjectByCode(subject.prerequisiteCode)

  return {
    hasPrerequisite: true,
    prerequisiteCode: subject.prerequisiteCode,
    prerequisiteName: prerequisite?.subjectName || null
  }
}
