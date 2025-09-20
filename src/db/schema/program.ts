import { date, pgTable, serial, text } from 'drizzle-orm/pg-core'

export const programs = pgTable('programs', {
  id: serial('id').primaryKey(),
  programCode: text('program_code').unique().notNull(),
  programName: text('program_name').notNull(),
  departmentName: text('department_name').notNull(),
  createdAt: date('created_at').defaultNow().notNull(),
  updatedAt: date('updated_at').defaultNow().notNull()
})
