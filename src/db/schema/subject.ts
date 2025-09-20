import {
  date,
  integer,
  pgEnum,
  pgTable,
  serial,
  text
} from 'drizzle-orm/pg-core'

export const semesterEnum = pgEnum('semester', ['1', '2'])
export const gradeEnum = pgEnum('grade', [
  'A',
  'B+',
  'B',
  'C+',
  'C',
  'D+',
  'D',
  'F'
])

export const subjects = pgTable('subjects', {
  id: serial('id').primaryKey(),
  subjectCode: text('subject_code').unique().notNull(), // 8 digits starting with 0550 or 9069
  subjectName: text('subject_name').notNull(),
  credits: integer('credits').notNull(), // หน่วยกิต
  instructor: text('instructor').notNull(), // อาจารย์ผู้สอน
  prerequisiteCode: text('prerequisite_code'), // รหัสวิชาบังคับก่อน (optional)
  createdAt: date('created_at').defaultNow().notNull(),
  updatedAt: date('updated_at').defaultNow().notNull()
})

export const subjectStructure = pgTable('subject_structure', {
  id: serial('id').primaryKey(),
  programCode: text('program_code').notNull(), // รหัสหลักสูตร (8 digits, not starting with 0)
  programName: text('program_name').notNull(), // ชื่อหลักสูตร
  departmentName: text('department_name').notNull(), // ชื่อภาควิชา
  subjectCode: text('subject_code').notNull(), // รหัสวิชาที่บังคับ
  semester: semesterEnum('semester').notNull(), // เทอมที่เปิดสอน (1 หรือ 2)
  createdAt: date('created_at').defaultNow().notNull(),
  updatedAt: date('updated_at').defaultNow().notNull()
})

export const registeredSubjects = pgTable('registered_subjects', {
  id: serial('id').primaryKey(),
  studentId: text('student_id').notNull(),
  subjectCode: text('subject_code').notNull(),
  grade: gradeEnum('grade'), // เกรดที่ได้รับ (optional until graded)
  registrationDate: date('registration_date').defaultNow().notNull(),
  gradedDate: date('graded_date'), // when grade was assigned
  createdAt: date('created_at').defaultNow().notNull(),
  updatedAt: date('updated_at').defaultNow().notNull()
})
