CREATE TYPE "public"."user_role" AS ENUM('student', 'admin');--> statement-breakpoint
CREATE TYPE "public"."grade" AS ENUM('A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F');--> statement-breakpoint
CREATE TYPE "public"."semester" AS ENUM('1', '2');--> statement-breakpoint
CREATE TABLE "programs" (
	"id" serial PRIMARY KEY NOT NULL,
	"program_code" text NOT NULL,
	"program_name" text NOT NULL,
	"department_name" text NOT NULL,
	"created_at" date DEFAULT now() NOT NULL,
	"updated_at" date DEFAULT now() NOT NULL,
	CONSTRAINT "programs_program_code_unique" UNIQUE("program_code")
);
--> statement-breakpoint
CREATE TABLE "students" (
	"id" serial PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"title" text NOT NULL,
	"first_name" text NOT NULL,
	"last_name" text NOT NULL,
	"birth_date" date NOT NULL,
	"current_school" text NOT NULL,
	"email" text NOT NULL,
	"program_code" text NOT NULL,
	"role" "user_role" DEFAULT 'student' NOT NULL,
	"password" text NOT NULL,
	"created_at" date DEFAULT now() NOT NULL,
	"updated_at" date DEFAULT now() NOT NULL,
	CONSTRAINT "students_student_id_unique" UNIQUE("student_id"),
	CONSTRAINT "students_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "registered_subjects" (
	"id" serial PRIMARY KEY NOT NULL,
	"student_id" text NOT NULL,
	"subject_code" text NOT NULL,
	"grade" "grade",
	"registration_date" date DEFAULT now() NOT NULL,
	"graded_date" date,
	"created_at" date DEFAULT now() NOT NULL,
	"updated_at" date DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "subject_structure" (
	"id" serial PRIMARY KEY NOT NULL,
	"program_code" text NOT NULL,
	"program_name" text NOT NULL,
	"department_name" text NOT NULL,
	"subject_code" text NOT NULL,
	"semester" "semester" NOT NULL,
	"created_at" date DEFAULT now() NOT NULL,
	"updated_at" date DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "subjects" (
	"id" serial PRIMARY KEY NOT NULL,
	"subject_code" text NOT NULL,
	"subject_name" text NOT NULL,
	"credits" integer NOT NULL,
	"instructor" text NOT NULL,
	"prerequisite_code" text,
	"created_at" date DEFAULT now() NOT NULL,
	"updated_at" date DEFAULT now() NOT NULL,
	CONSTRAINT "subjects_subject_code_unique" UNIQUE("subject_code")
);
