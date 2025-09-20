import type { z } from '@hono/zod-openapi'
import { and, asc, count, desc, eq, like, sql } from 'drizzle-orm'
import { db } from '../../db'
import { students } from '../../db/schema'
import type {
  authResponseSchema,
  createStudentSchema,
  loginSchema,
  studentListResponseSchema,
  studentQuerySchema,
  studentResponseSchema,
  updateStudentSchema
} from '../../schemas'

// Infer types from schemas
type AuthResponse = z.infer<typeof authResponseSchema>
type CreateStudentInput = z.infer<typeof createStudentSchema>
type LoginInput = z.infer<typeof loginSchema>
type StudentListResponse = z.infer<typeof studentListResponseSchema>
type StudentQuery = z.infer<typeof studentQuerySchema>
type StudentResponse = z.infer<typeof studentResponseSchema>
type UpdateStudentInput = z.infer<typeof updateStudentSchema>

// Create a new student
export async function createStudent(
  data: CreateStudentInput
): Promise<StudentResponse> {
  const [student] = await db
    .insert(students)
    .values({
      studentId: data.studentId,
      title: data.title,
      firstName: data.firstName,
      lastName: data.lastName,
      birthDate: data.birthDate,
      currentSchool: data.currentSchool,
      email: data.email,
      programCode: data.programCode,
      password: data.password, // In production, hash this password
      role: 'student'
    })
    .returning()

  return {
    id: student.id,
    studentId: student.studentId,
    title: student.title,
    firstName: student.firstName,
    lastName: student.lastName,
    birthDate: student.birthDate,
    currentSchool: student.currentSchool,
    email: student.email,
    programCode: student.programCode,
    role: student.role,
    createdAt: student.createdAt,
    updatedAt: student.updatedAt
  }
}

// Get student by ID
export async function getStudentById(
  id: number
): Promise<StudentResponse | null> {
  const [student] = await db
    .select({
      id: students.id,
      studentId: students.studentId,
      title: students.title,
      firstName: students.firstName,
      lastName: students.lastName,
      birthDate: students.birthDate,
      currentSchool: students.currentSchool,
      email: students.email,
      programCode: students.programCode,
      role: students.role,
      createdAt: students.createdAt,
      updatedAt: students.updatedAt
    })
    .from(students)
    .where(eq(students.id, id))

  return student || null
}

// Get student by student ID
export async function getStudentByStudentId(
  studentId: string
): Promise<StudentResponse | null> {
  const [student] = await db
    .select({
      id: students.id,
      studentId: students.studentId,
      title: students.title,
      firstName: students.firstName,
      lastName: students.lastName,
      birthDate: students.birthDate,
      currentSchool: students.currentSchool,
      email: students.email,
      programCode: students.programCode,
      role: students.role,
      createdAt: students.createdAt,
      updatedAt: students.updatedAt
    })
    .from(students)
    .where(eq(students.studentId, studentId))

  return student || null
}

// Get student by email (for authentication)
export async function getStudentByEmail(email: string): Promise<any> {
  const [student] = await db
    .select()
    .from(students)
    .where(eq(students.email, email))

  return student || null
}

// Get all students with filtering and pagination
export async function getStudents(
  query: StudentQuery
): Promise<StudentListResponse> {
  const { search, school, sortBy, sortOrder, page, limit } = query
  const offset = (page - 1) * limit

  // Build where conditions
  const conditions = []
  if (search) {
    conditions.push(
      sql`(${students.firstName} ILIKE ${`%${search}%`} OR ${students.lastName} ILIKE ${`%${search}%`} OR ${students.studentId} ILIKE ${`%${search}%`})`
    )
  }
  if (school) {
    conditions.push(like(students.currentSchool, `%${school}%`))
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined

  // Build order by clause
  let orderBy
  if (sortBy === 'name') {
    orderBy =
      sortOrder === 'asc'
        ? [asc(students.firstName), asc(students.lastName)]
        : [desc(students.firstName), desc(students.lastName)]
  } else if (sortBy === 'age') {
    orderBy =
      sortOrder === 'asc' ? asc(students.birthDate) : desc(students.birthDate)
  } else {
    orderBy = asc(students.id)
  }

  // Get total count
  const [totalResult] = await db
    .select({ count: count() })
    .from(students)
    .where(whereClause)

  // Get students
  const studentList = await db
    .select({
      id: students.id,
      studentId: students.studentId,
      title: students.title,
      firstName: students.firstName,
      lastName: students.lastName,
      birthDate: students.birthDate,
      currentSchool: students.currentSchool,
      email: students.email,
      programCode: students.programCode,
      role: students.role,
      createdAt: students.createdAt,
      updatedAt: students.updatedAt
    })
    .from(students)
    .where(whereClause)
    .orderBy(...(Array.isArray(orderBy) ? orderBy : [orderBy]))
    .limit(limit)
    .offset(offset)

  return {
    students: studentList,
    total: totalResult.count,
    page,
    limit
  }
}

// Update student
export async function updateStudent(
  id: number,
  data: UpdateStudentInput
): Promise<StudentResponse | null> {
  const [student] = await db
    .update(students)
    .set({
      ...data,
      updatedAt: new Date().toISOString()
    })
    .where(eq(students.id, id))
    .returning()

  if (!student) return null

  return {
    id: student.id,
    studentId: student.studentId,
    title: student.title,
    firstName: student.firstName,
    lastName: student.lastName,
    birthDate: student.birthDate,
    currentSchool: student.currentSchool,
    email: student.email,
    programCode: student.programCode,
    role: student.role,
    createdAt: student.createdAt,
    updatedAt: student.updatedAt
  }
}

// Delete student
export async function deleteStudent(id: number): Promise<boolean> {
  const result = await db.delete(students).where(eq(students.id, id))

  return (result.rowCount ?? 0) > 0
}

// Authenticate student
export async function authenticate(
  data: LoginInput
): Promise<AuthResponse | null> {
  const student = await getStudentByEmail(data.email)

  if (!student || student.password !== data.password) {
    return null
  }

  return {
    user: {
      id: student.id,
      studentId: student.studentId,
      title: student.title,
      firstName: student.firstName,
      lastName: student.lastName,
      birthDate: student.birthDate,
      currentSchool: student.currentSchool,
      email: student.email,
      programCode: student.programCode,
      role: student.role,
      createdAt: student.createdAt,
      updatedAt: student.updatedAt
    },
    token: `${student.role}_${student.id}_${Date.now()}` // Simple token for demo
  }
}

// Login method (alias for authenticate)
export async function login(data: LoginInput): Promise<AuthResponse | null> {
  return authenticate(data)
}

// Get student age
export function getStudentAge(birthDate: string): number {
  const birth = new Date(birthDate)
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }

  return age
}
