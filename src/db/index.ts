import { drizzle } from 'drizzle-orm/node-postgres'
import {
  gradeEnum,
  programs,
  registeredSubjects,
  semesterEnum,
  students,
  subjectStructure,
  subjects,
  userRoleEnum
} from './schema'

export const db = drizzle(process.env.DATABASE_URL || '', {
  schema: {
    userRoleEnum,
    semesterEnum,
    gradeEnum,
    students,
    subjects,
    subjectStructure,
    registeredSubjects,
    programs
  }
})

export type Database = typeof db
