import { date, pgEnum, pgTable, serial, text } from 'drizzle-orm/pg-core'

export const userRoleEnum = pgEnum('user_role', ['student', 'admin'])

export const students = pgTable('students', {
  id: serial('id').primaryKey(),
  studentId: text('student_id').unique().notNull(), // 8 digits starting with 69
  title: text('title').notNull(), // คำนำหน้า
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  birthDate: date('birth_date').notNull(),
  currentSchool: text('current_school').notNull(),
  email: text('email').unique().notNull(),
  programCode: text('program_code').notNull(), // รหัสหลักสูตรที่ลงทะเบียน
  role: userRoleEnum('role').default('student').notNull(),
  password: text('password').notNull(), // for authentication
  createdAt: date('created_at').defaultNow().notNull(),
  updatedAt: date('updated_at').defaultNow().notNull()
})
