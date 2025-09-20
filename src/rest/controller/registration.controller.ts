import type { z } from '@hono/zod-openapi'
import { and, asc, count, desc, eq, like, ne, sql } from 'drizzle-orm'
import { db } from '../../db'
import {
  registeredSubjects,
  students,
  subjectStructure,
  subjects
} from '../../db/schema'
import type {
  availableSubjectResponseSchema,
  availableSubjectsQuerySchema,
  bulkGradeAssignmentSchema,
  createRegistrationSchema,
  gradeAssignmentSchema,
  gradeSchema,
  registrationQuerySchema,
  registrationResponseSchema,
  registrationStatsSchema,
  studentRegistrationResponseSchema,
  updateGradeSchema
} from '../../schemas'

// Infer types from schemas
type AvailableSubjectResponse = z.infer<typeof availableSubjectResponseSchema>
type AvailableSubjectsQuery = z.infer<typeof availableSubjectsQuerySchema>
type BulkGradeAssignmentInput = z.infer<typeof bulkGradeAssignmentSchema>
type CreateRegistrationInput = z.infer<typeof createRegistrationSchema>
type Grade = z.infer<typeof gradeSchema>
type GradeAssignmentInput = z.infer<typeof gradeAssignmentSchema>
type RegistrationQuery = z.infer<typeof registrationQuerySchema>
type RegistrationResponse = z.infer<typeof registrationResponseSchema>
type RegistrationStats = z.infer<typeof registrationStatsSchema>
type StudentRegistrationResponse = z.infer<
  typeof studentRegistrationResponseSchema
>
type UpdateGradeInput = z.infer<typeof updateGradeSchema>

import * as StudentController from './student.controller'
import * as SubjectController from './subject.controller'

// Register for a subject
export async function registerForSubject(
  data: CreateRegistrationInput
): Promise<RegistrationResponse> {
  // Check if student exists
  const student = await StudentController.getStudentByStudentId(data.studentId)
  if (!student) {
    throw new Error('Student not found')
  }

  // Check if subject exists
  const subject = await SubjectController.getSubjectByCode(data.subjectCode)
  if (!subject) {
    throw new Error('Subject not found')
  }

  // Check if already registered
  const existing = await getRegistrationByStudentAndSubject(
    data.studentId,
    data.subjectCode
  )
  if (existing) {
    throw new Error('Already registered for this subject')
  }

  // Check prerequisites
  const canRegister = await checkPrerequisites(data.studentId, data.subjectCode)
  if (!canRegister.canRegister) {
    throw new Error(canRegister.reason || 'Cannot register for this subject')
  }

  // Register
  const [registration] = await db
    .insert(registeredSubjects)
    .values({
      studentId: data.studentId,
      subjectCode: data.subjectCode,
      grade: null
    })
    .returning()

  return {
    id: registration.id,
    studentId: registration.studentId,
    subjectCode: registration.subjectCode,
    grade: registration.grade,
    registrationDate: registration.registrationDate,
    gradedDate: registration.gradedDate,
    createdAt: registration.createdAt,
    updatedAt: registration.updatedAt
  }
}

// Get registration by student and subject
export async function getRegistrationByStudentAndSubject(
  studentId: string,
  subjectCode: string
): Promise<RegistrationResponse | null> {
  const [registration] = await db
    .select()
    .from(registeredSubjects)
    .where(
      and(
        eq(registeredSubjects.studentId, studentId),
        eq(registeredSubjects.subjectCode, subjectCode)
      )
    )

  return registration || null
}

// Get student's registered subjects
export async function getStudentRegistrations(
  studentId: string
): Promise<StudentRegistrationResponse[]> {
  const registrations = await db
    .select({
      id: registeredSubjects.id,
      studentId: registeredSubjects.studentId,
      subjectCode: registeredSubjects.subjectCode,
      grade: registeredSubjects.grade,
      registrationDate: registeredSubjects.registrationDate,
      gradedDate: registeredSubjects.gradedDate,
      subjectName: subjects.subjectName,
      credits: subjects.credits,
      instructor: subjects.instructor
    })
    .from(registeredSubjects)
    .leftJoin(
      subjects,
      eq(registeredSubjects.subjectCode, subjects.subjectCode)
    )
    .where(eq(registeredSubjects.studentId, studentId))
    .orderBy(desc(registeredSubjects.registrationDate))

  return registrations.map(reg => ({
    id: reg.id,
    studentId: reg.studentId,
    subjectCode: reg.subjectCode,
    subjectName: reg.subjectName || '',
    credits: reg.credits || 0,
    instructor: reg.instructor || '',
    grade: reg.grade,
    registrationDate: reg.registrationDate,
    gradedDate: reg.gradedDate
  }))
}

// Get available subjects for registration
export async function getAvailableSubjects(
  query: AvailableSubjectsQuery
): Promise<AvailableSubjectResponse[]> {
  const { studentId, semester, programCode } = query

  // Get student info
  const student = await StudentController.getStudentByStudentId(studentId)
  if (!student) {
    throw new Error('Student not found')
  }

  const targetProgramCode = programCode || student.programCode

  // Get required subjects for the program
  const requiredSubjects =
    await SubjectController.getSubjectsByProgramAndSemester(
      targetProgramCode,
      semester
    )

  // Get already registered subjects
  const registered = await db
    .select({ subjectCode: registeredSubjects.subjectCode })
    .from(registeredSubjects)
    .where(eq(registeredSubjects.studentId, studentId))

  const registeredCodes = new Set(registered.map(r => r.subjectCode))

  // Build available subjects list
  const availableSubjects: AvailableSubjectResponse[] = []

  for (const required of requiredSubjects) {
    if (registeredCodes.has(required.subjectCode)) {
      continue // Skip already registered subjects
    }

    // Get subject details
    const subject = await SubjectController.getSubjectByCode(
      required.subjectCode
    )
    if (!subject) continue

    // Check prerequisites
    const prerequisiteCheck = await checkPrerequisites(
      studentId,
      required.subjectCode
    )

    availableSubjects.push({
      subjectCode: subject.subjectCode,
      subjectName: subject.subjectName,
      credits: subject.credits,
      instructor: subject.instructor,
      prerequisiteCode: subject.prerequisiteCode,
      prerequisiteName: prerequisiteCheck.prerequisiteName,
      prerequisitePassed: prerequisiteCheck.prerequisitePassed,
      semester: required.semester,
      canRegister: prerequisiteCheck.canRegister,
      reason: prerequisiteCheck.reason
    })
  }

  return availableSubjects
}

// Check prerequisites for a subject
export async function checkPrerequisites(
  studentId: string,
  subjectCode: string
): Promise<{
  canRegister: boolean
  prerequisitePassed: boolean
  prerequisiteName: string | null
  reason: string | null
}> {
  const subject = await SubjectController.getSubjectByCode(subjectCode)
  if (!subject?.prerequisiteCode) {
    return {
      canRegister: true,
      prerequisitePassed: true,
      prerequisiteName: null,
      reason: null
    }
  }

  // Check if prerequisite was passed
  const prerequisiteRegistration = await getRegistrationByStudentAndSubject(
    studentId,
    subject.prerequisiteCode
  )

  if (!prerequisiteRegistration) {
    return {
      canRegister: false,
      prerequisitePassed: false,
      prerequisiteName:
        (await SubjectController.getSubjectByCode(subject.prerequisiteCode))
          ?.subjectName || null,
      reason: 'Must complete prerequisite subject first'
    }
  }

  if (
    !prerequisiteRegistration.grade ||
    ['F', 'D', 'D+'].includes(prerequisiteRegistration.grade)
  ) {
    return {
      canRegister: false,
      prerequisitePassed: false,
      prerequisiteName:
        (await SubjectController.getSubjectByCode(subject.prerequisiteCode))
          ?.subjectName || null,
      reason: 'Must pass prerequisite subject with grade C+ or higher'
    }
  }

  return {
    canRegister: true,
    prerequisitePassed: true,
    prerequisiteName:
      (await SubjectController.getSubjectByCode(subject.prerequisiteCode))
        ?.subjectName || null,
    reason: null
  }
}

// Assign grade to a student
export async function assignGrade(
  data: GradeAssignmentInput
): Promise<RegistrationResponse | null> {
  const [registration] = await db
    .update(registeredSubjects)
    .set({
      grade: data.grade,
      gradedDate: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    .where(
      and(
        eq(registeredSubjects.studentId, data.studentId),
        eq(registeredSubjects.subjectCode, data.subjectCode)
      )
    )
    .returning()

  return registration || null
}

// Bulk assign grades for a subject
export async function bulkAssignGrades(
  data: BulkGradeAssignmentInput
): Promise<RegistrationResponse[]> {
  const results: RegistrationResponse[] = []

  for (const gradeData of data.grades) {
    const result = await assignGrade({
      studentId: gradeData.studentId,
      subjectCode: data.subjectCode,
      grade: gradeData.grade
    })

    if (result) {
      results.push(result)
    }
  }

  return results
}

// Get students registered for a subject (for grade assignment)
export async function getStudentsForSubject(
  subjectCode: string
): Promise<StudentRegistrationResponse[]> {
  const registrations = await db
    .select({
      id: registeredSubjects.id,
      studentId: registeredSubjects.studentId,
      subjectCode: registeredSubjects.subjectCode,
      grade: registeredSubjects.grade,
      registrationDate: registeredSubjects.registrationDate,
      gradedDate: registeredSubjects.gradedDate,
      subjectName: subjects.subjectName,
      credits: subjects.credits,
      instructor: subjects.instructor,
      firstName: students.firstName,
      lastName: students.lastName,
      title: students.title
    })
    .from(registeredSubjects)
    .leftJoin(
      subjects,
      eq(registeredSubjects.subjectCode, subjects.subjectCode)
    )
    .leftJoin(students, eq(registeredSubjects.studentId, students.studentId))
    .where(eq(registeredSubjects.subjectCode, subjectCode))
    .orderBy(asc(students.firstName), asc(students.lastName))

  return registrations.map(reg => ({
    id: reg.id,
    studentId: reg.studentId,
    subjectCode: reg.subjectCode,
    subjectName: reg.subjectName || '',
    credits: reg.credits || 0,
    instructor: reg.instructor || '',
    grade: reg.grade,
    registrationDate: reg.registrationDate,
    gradedDate: reg.gradedDate
  }))
}

// Get registration statistics for a subject
export async function getRegistrationStats(
  subjectCode: string
): Promise<RegistrationStats> {
  const registrations = await db
    .select({
      grade: registeredSubjects.grade
    })
    .from(registeredSubjects)
    .where(eq(registeredSubjects.subjectCode, subjectCode))

  const subject = await SubjectController.getSubjectByCode(subjectCode)

  const gradeDistribution: Record<string, number> = {
    A: 0,
    'B+': 0,
    B: 0,
    'C+': 0,
    C: 0,
    'D+': 0,
    D: 0,
    F: 0
  }

  let totalGraded = 0
  for (const reg of registrations) {
    if (reg.grade) {
      gradeDistribution[reg.grade]++
      totalGraded++
    }
  }

  return {
    subjectCode,
    subjectName: subject?.subjectName || '',
    totalRegistered: registrations.length,
    totalGraded,
    gradeDistribution
  }
}

// Get all registrations with filtering
export async function getAllRegistrations(query: RegistrationQuery) {
  const { studentId, subjectCode, graded, semester, page, limit } = query
  const offset = (page - 1) * limit

  // Build where conditions
  const conditions = []
  if (studentId) {
    conditions.push(eq(registeredSubjects.studentId, studentId))
  }
  if (subjectCode) {
    conditions.push(eq(registeredSubjects.subjectCode, subjectCode))
  }
  if (graded !== undefined) {
    if (graded) {
      conditions.push(ne(registeredSubjects.grade, null))
    } else {
      conditions.push(sql`${registeredSubjects.grade} IS NULL`)
    }
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined

  // Get total count
  const [totalResult] = await db
    .select({ count: count() })
    .from(registeredSubjects)
    .where(whereClause)

  // Get registrations
  const registrations = await db
    .select()
    .from(registeredSubjects)
    .where(whereClause)
    .orderBy(desc(registeredSubjects.registrationDate))
    .limit(limit)
    .offset(offset)

  return {
    registrations,
    total: totalResult.count,
    page,
    limit
  }
}

// Unregister from a subject
export async function unregisterFromSubject(
  studentId: string,
  subjectCode: string
): Promise<boolean> {
  const result = await db
    .delete(registeredSubjects)
    .where(
      and(
        eq(registeredSubjects.studentId, studentId),
        eq(registeredSubjects.subjectCode, subjectCode)
      )
    )

  return (result.rowCount ?? 0) > 0
}
