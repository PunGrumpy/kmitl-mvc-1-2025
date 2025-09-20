import { db } from './index'
import { programs, students, subjectStructure, subjects } from './schema'

export async function seedDatabase() {
  console.log('🌱 Seeding database...')

  try {
    // Create programs
    const programData = [
      {
        programCode: '12345678',
        programName: 'วิศวกรรมคอมพิวเตอร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์'
      },
      {
        programCode: '87654321',
        programName: 'วิศวกรรมซอฟต์แวร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์'
      }
    ]

    for (const program of programData) {
      await db.insert(programs).values(program).onConflictDoNothing()
    }

    // Create subjects
    const subjectData = [
      {
        subjectCode: '05501111',
        subjectName: 'การเขียนโปรแกรมคอมพิวเตอร์',
        credits: 3,
        instructor: 'อาจารย์ สมชาย ใจดี',
        prerequisiteCode: null
      },
      {
        subjectCode: '05501112',
        subjectName: 'โครงสร้างข้อมูลและอัลกอริทึม',
        credits: 3,
        instructor: 'อาจารย์ สมหญิง สมบูรณ์',
        prerequisiteCode: '05501111' // ต้องเรียนการเขียนโปรแกรมก่อน
      },
      {
        subjectCode: '05501113',
        subjectName: 'ฐานข้อมูล',
        credits: 3,
        instructor: 'อาจารย์ วิชัย เก่งมาก',
        prerequisiteCode: '05501111'
      },
      {
        subjectCode: '05501114',
        subjectName: 'ระบบปฏิบัติการ',
        credits: 3,
        instructor: 'อาจารย์ นิภา ใจงาม',
        prerequisiteCode: '05501112'
      },
      {
        subjectCode: '05501115',
        subjectName: 'วิศวกรรมซอฟต์แวร์',
        credits: 3,
        instructor: 'อาจารย์ ปรีชา เก่งดี',
        prerequisiteCode: '05501113'
      },
      {
        subjectCode: '90691111',
        subjectName: 'คณิตศาสตร์พื้นฐาน',
        credits: 3,
        instructor: 'อาจารย์ คณิต เก่งเลข',
        prerequisiteCode: null
      },
      {
        subjectCode: '90691112',
        subjectName: 'ฟิสิกส์พื้นฐาน',
        credits: 3,
        instructor: 'อาจารย์ ฟิสิกส์ เก่งฟิสิกส์',
        prerequisiteCode: '90691111'
      },
      {
        subjectCode: '90691113',
        subjectName: 'ภาษาอังกฤษสำหรับวิศวกร',
        credits: 2,
        instructor: 'อาจารย์ English เก่งอังกฤษ',
        prerequisiteCode: null
      },
      {
        subjectCode: '90691114',
        subjectName: 'ภาษาไทยเพื่อการสื่อสาร',
        credits: 2,
        instructor: 'อาจารย์ ภาษาไทย เก่งไทย',
        prerequisiteCode: null
      },
      {
        subjectCode: '05501116',
        subjectName: 'โครงข่ายคอมพิวเตอร์',
        credits: 3,
        instructor: 'อาจารย์ เครือข่าย เก่งเครือข่าย',
        prerequisiteCode: '05501114'
      },
      {
        subjectCode: '05501117',
        subjectName: 'ความปลอดภัยคอมพิวเตอร์',
        credits: 3,
        instructor: 'อาจารย์ ปลอดภัย เก่งรักษาความปลอดภัย',
        prerequisiteCode: '05501116'
      },
      {
        subjectCode: '90691115',
        subjectName: 'จริยธรรมในวิชาชีพ',
        credits: 2,
        instructor: 'อาจารย์ จริยธรรม ดีงาม',
        prerequisiteCode: null
      }
    ]

    for (const subject of subjectData) {
      await db.insert(subjects).values(subject).onConflictDoNothing()
    }

    // Create subject structure (required subjects for each program)
    const structureData = [
      // วิศวกรรมคอมพิวเตอร์
      {
        programCode: '12345678',
        programName: 'วิศวกรรมคอมพิวเตอร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '05501111',
        semester: '1'
      },
      {
        programCode: '12345678',
        programName: 'วิศวกรรมคอมพิวเตอร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '90691111',
        semester: '1'
      },
      {
        programCode: '12345678',
        programName: 'วิศวกรรมคอมพิวเตอร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '90691113',
        semester: '1'
      },
      {
        programCode: '12345678',
        programName: 'วิศวกรรมคอมพิวเตอร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '90691114',
        semester: '1'
      },
      {
        programCode: '12345678',
        programName: 'วิศวกรรมคอมพิวเตอร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '05501112',
        semester: '2'
      },
      {
        programCode: '12345678',
        programName: 'วิศวกรรมคอมพิวเตอร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '90691112',
        semester: '2'
      },
      {
        programCode: '12345678',
        programName: 'วิศวกรรมคอมพิวเตอร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '05501113',
        semester: '2'
      },
      {
        programCode: '12345678',
        programName: 'วิศวกรรมคอมพิวเตอร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '90691115',
        semester: '2'
      },

      // วิศวกรรมซอฟต์แวร์
      {
        programCode: '87654321',
        programName: 'วิศวกรรมซอฟต์แวร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '05501111',
        semester: '1'
      },
      {
        programCode: '87654321',
        programName: 'วิศวกรรมซอฟต์แวร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '90691111',
        semester: '1'
      },
      {
        programCode: '87654321',
        programName: 'วิศวกรรมซอฟต์แวร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '90691113',
        semester: '1'
      },
      {
        programCode: '87654321',
        programName: 'วิศวกรรมซอฟต์แวร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '90691114',
        semester: '1'
      },
      {
        programCode: '87654321',
        programName: 'วิศวกรรมซอฟต์แวร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '05501112',
        semester: '2'
      },
      {
        programCode: '87654321',
        programName: 'วิศวกรรมซอฟต์แวร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '90691112',
        semester: '2'
      },
      {
        programCode: '87654321',
        programName: 'วิศวกรรมซอฟต์แวร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '05501115',
        semester: '2'
      },
      {
        programCode: '87654321',
        programName: 'วิศวกรรมซอฟต์แวร์',
        departmentName: 'ภาควิชาวิศวกรรมคอมพิวเตอร์',
        subjectCode: '90691115',
        semester: '2'
      }
    ]

    for (const structure of structureData) {
      await db.insert(subjectStructure).values(structure).onConflictDoNothing()
    }

    // Create admin user
    await db
      .insert(students)
      .values({
        studentId: '69000001',
        title: 'อาจารย์',
        firstName: 'แอดมิน',
        lastName: 'ระบบ',
        birthDate: '1985-01-01',
        currentSchool: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี',
        email: 'admin@kmitl.ac.th',
        programCode: '12345678',
        role: 'admin',
        password: 'admin123'
      })
      .onConflictDoNothing()

    // Create sample students
    const studentData = [
      {
        studentId: '69234567',
        title: 'นาย',
        firstName: 'สมชาย',
        lastName: 'ใจดี',
        birthDate: '2008-03-15',
        currentSchool: 'โรงเรียนเตรียมอุดมศึกษา',
        email: 'somchai@email.com',
        programCode: '12345678',
        role: 'student' as const,
        password: 'student123'
      },
      {
        studentId: '69234568',
        title: 'นางสาว',
        firstName: 'สมหญิง',
        lastName: 'เก่งเรียน',
        birthDate: '2008-05-20',
        currentSchool: 'โรงเรียนเตรียมอุดมศึกษา',
        email: 'somying@email.com',
        programCode: '12345678',
        role: 'student' as const,
        password: 'student123'
      },
      {
        studentId: '69234569',
        title: 'นาย',
        firstName: 'วิชัย',
        lastName: 'ฉลาดมาก',
        birthDate: '2008-07-10',
        currentSchool: 'โรงเรียนสวนกุหลาบวิทยาลัย',
        email: 'wichai@email.com',
        programCode: '12345678',
        role: 'student' as const,
        password: 'student123'
      },
      {
        studentId: '69234570',
        title: 'นางสาว',
        firstName: 'นิภา',
        lastName: 'สวยงาม',
        birthDate: '2008-09-25',
        currentSchool: 'โรงเรียนสวนกุหลาบวิทยาลัย',
        email: 'nipa@email.com',
        programCode: '87654321',
        role: 'student' as const,
        password: 'student123'
      },
      {
        studentId: '69234571',
        title: 'นาย',
        firstName: 'ปรีชา',
        lastName: 'เก่งดี',
        birthDate: '2008-11-12',
        currentSchool: 'โรงเรียนมหิดลวิทยานุสรณ์',
        email: 'preecha@email.com',
        programCode: '87654321',
        role: 'student' as const,
        password: 'student123'
      },
      {
        studentId: '69234572',
        title: 'นางสาว',
        firstName: 'กานต์',
        lastName: 'ใจดี',
        birthDate: '2008-01-30',
        currentSchool: 'โรงเรียนมหิดลวิทยานุสรณ์',
        email: 'kant@email.com',
        programCode: '12345678',
        role: 'student' as const,
        password: 'student123'
      },
      {
        studentId: '69234573',
        title: 'นาย',
        firstName: 'ธีรพงษ์',
        lastName: 'ฉลาดมาก',
        birthDate: '2008-04-18',
        currentSchool: 'โรงเรียนเตรียมอุดมศึกษา',
        email: 'theerapong@email.com',
        programCode: '87654321',
        role: 'student' as const,
        password: 'student123'
      },
      {
        studentId: '69234574',
        title: 'นางสาว',
        firstName: 'ปิยะดา',
        lastName: 'สวยงาม',
        birthDate: '2008-06-05',
        currentSchool: 'โรงเรียนสวนกุหลาบวิทยาลัย',
        email: 'piyada@email.com',
        programCode: '12345678',
        role: 'student' as const,
        password: 'student123'
      },
      {
        studentId: '69234575',
        title: 'นาย',
        firstName: 'ธนากร',
        lastName: 'เก่งดี',
        birthDate: '2008-08-22',
        currentSchool: 'โรงเรียนมหิดลวิทยานุสรณ์',
        email: 'thanakorn@email.com',
        programCode: '87654321',
        role: 'student' as const,
        password: 'student123'
      },
      {
        studentId: '69234576',
        title: 'นางสาว',
        firstName: 'กมลชนก',
        lastName: 'ใจดี',
        birthDate: '2008-10-14',
        currentSchool: 'โรงเรียนเตรียมอุดมศึกษา',
        email: 'kamonchanok@email.com',
        programCode: '12345678',
        role: 'student' as const,
        password: 'student123'
      }
    ]

    for (const student of studentData) {
      await db.insert(students).values(student).onConflictDoNothing()
    }

    console.log('✅ Database seeded successfully!')
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

// Run seed if called directly
if (import.meta.main) {
  await seedDatabase()
  process.exit(0)
}
