# การอธิบายโครงสร้าง MVC และการทำงานของระบบลงทะเบียนเรียน KMITL

## 📋 ภาพรวมระบบ
ระบบลงทะเบียนเรียนสำหรับนักเรียนมัธยมปลายที่ใช้สถาปัตยกรรม MVC (Model-View-Controller) โดยใช้เทคโนโลยี:
- **Backend**: Hono.js + TypeScript + Drizzle ORM
- **Database**: PostgreSQL
- **API Documentation**: OpenAPI/Swagger

---

## 🏗️ โครงสร้างไฟล์ตามหลักการ MVC

### 📁 **Model Layer (ชั้นข้อมูล)**
ไฟล์ที่ทำหน้าที่เป็น Model ในการจัดการข้อมูล:

#### `src/db/schema/` - โครงสร้างฐานข้อมูล
- **`student.ts`**: กำหนดโครงสร้างตาราง students
- **`subject.ts`**: กำหนดโครงสร้างตาราง subjects  
- **`program.ts`**: กำหนดโครงสร้างตาราง programs
- **`index.ts`**: รวม schema ทั้งหมดเข้าด้วยกัน

#### `src/db/` - การเชื่อมต่อฐานข้อมูล
- **`index.ts`**: การเชื่อมต่อ Drizzle ORM กับ PostgreSQL
- **`migrations/`**: ไฟล์ migration สำหรับการจัดการโครงสร้างฐานข้อมูล
- **`seed.ts`**: ข้อมูลเริ่มต้นสำหรับทดสอบ

#### `src/schemas/` - Validation Schemas
- **`student.ts`**: Zod schemas สำหรับ validate ข้อมูลนักเรียน
- **`subject.ts`**: Zod schemas สำหรับ validate ข้อมูลวิชา
- **`registration.ts`**: Zod schemas สำหรับ validate การลงทะเบียน

### 🎮 **Controller Layer (ชั้นควบคุม)**
ไฟล์ที่ทำหน้าที่เป็น Controller ในการประมวลผลธุรกิจ:

#### `src/rest/controller/`
- **`student.controller.ts`**: ควบคุมการจัดการข้อมูลนักเรียน (CRUD operations)
- **`subject.controller.ts`**: ควบคุมการจัดการข้อมูลวิชา
- **`registration.controller.ts`**: ควบคุมการลงทะเบียนเรียน

### 🌐 **View Layer (ชั้นการแสดงผล)**
ในระบบ API นี้ View คือการส่งข้อมูล JSON ผ่าน REST API:

#### `src/rest/routers/` - API Routes
- **`student.ts`**: เส้นทาง API สำหรับจัดการนักเรียน
- **`subject.ts`**: เส้นทาง API สำหรับจัดการวิชา
- **`registration.ts`**: เส้นทาง API สำหรับการลงทะเบียน
- **`auth.ts`**: เส้นทาง API สำหรับการยืนยันตัวตน
- **`index.ts`**: รวม routes ทั้งหมดและกำหนด middleware

### 🔧 **Middleware & Utilities**
#### `src/rest/middleware/`
- **`auth.ts`**: การยืนยันตัวตน (Authentication)
- **`role.ts`**: การตรวจสอบสิทธิ์ (Authorization)
- **`db.ts`**: การเชื่อมต่อฐานข้อมูล
- **`index.ts`**: รวม middleware ทั้งหมด

#### `src/rest/types.ts`
- กำหนด TypeScript types สำหรับ Context ของ Hono

### 🚀 **Application Entry Point**
#### `src/index.ts`
- จุดเริ่มต้นของแอปพลิเคชัน
- กำหนด OpenAPI documentation
- ตั้งค่า CORS และ middleware หลัก

---

## 🔄 **การทำงานร่วมกันของแต่ละส่วน**

### 1. **Request Flow (การไหลของคำขอ)**
```
Client Request → Router → Middleware → Controller → Model → Database
                ↓
Client Response ← JSON Response ← Controller ← Model ← Database
```

### 2. **ตัวอย่างการทำงาน: การสร้างนักเรียนใหม่**

#### Step 1: Router (`src/rest/routers/student.ts`)
- รับ HTTP POST request
- เรียกใช้ middleware สำหรับ authentication
- ส่งต่อข้อมูลไปยัง controller

#### Step 2: Middleware (`src/rest/middleware/`)
- ตรวจสอบการยืนยันตัวตน
- เชื่อมต่อฐานข้อมูล
- ตรวจสอบสิทธิ์การเข้าถึง

#### Step 3: Controller (`src/rest/controller/student.controller.ts`)
- รับข้อมูลจาก router
- เรียกใช้ function `createStudent()`
- ประมวลผลธุรกิจ (business logic)

#### Step 4: Model/Schema Validation (`src/schemas/student.ts`)
- ตรวจสอบความถูกต้องของข้อมูลด้วย Zod
- Validate รูปแบบ Student ID, Email, ฯลฯ

#### Step 5: Database Operations (`src/db/schema/student.ts`)
- บันทึกข้อมูลลงฐานข้อมูล PostgreSQL
- ใช้ Drizzle ORM สำหรับการจัดการข้อมูล

#### Step 6: Response
- ส่งข้อมูล JSON กลับไปยัง client
- รองรับ OpenAPI documentation

---

## 🛡️ **Security & Validation**

### Authentication & Authorization
- **`auth.ts`**: ตรวจสอบ token และยืนยันตัวตน
- **`role.ts`**: ตรวจสอบสิทธิ์ (student/admin)
- Token-based authentication สำหรับ API security

### Data Validation
- **Zod Schemas**: ตรวจสอบข้อมูลก่อนบันทึกลงฐานข้อมูล
- **Type Safety**: TypeScript types ทั่วทั้งระบบ
- **Input Sanitization**: ป้องกัน SQL injection และ XSS

---

## 📊 **Database Design**

### ตารางหลัก:
1. **`students`**: ข้อมูลนักเรียน
2. **`subjects`**: ข้อมูลวิชาเรียน
3. **`programs`**: ข้อมูลหลักสูตร
4. **`registered_subjects`**: การลงทะเบียนเรียน
5. **`subject_structure`**: โครงสร้างวิชา

### ความสัมพันธ์:
- Students → Programs (Many-to-One)
- Students → Registered Subjects (One-to-Many)
- Subjects → Registered Subjects (One-to-Many)

---

## 🎯 **จุดเด่นของระบบ**

1. **Clean Architecture**: แยกชั้น Model-View-Controller อย่างชัดเจน
2. **Type Safety**: ใช้ TypeScript และ Zod สำหรับ type checking
3. **API Documentation**: OpenAPI/Swagger documentation อัตโนมัติ
4. **Database Migration**: ระบบ migration สำหรับจัดการ schema
5. **Middleware System**: ระบบ middleware ที่ยืดหยุ่น
6. **Error Handling**: การจัดการ error ที่เป็นระบบ

---

## 📝 **การใช้งาน**

### Development Commands:
```bash
bun run dev          # เริ่ม development server
bun run db:studio    # เปิด Drizzle Studio
bun run db:seed      # เพิ่มข้อมูลเริ่มต้น
bun run format       # จัดรูปแบบโค้ด
bun run lint         # ตรวจสอบโค้ด
```

### API Documentation:
- เข้าถึงได้ที่ `http://localhost:3000/` (Scalar UI)
- OpenAPI spec: `http://localhost:3000/openapi`

---

## 🔍 **สรุปการทำงานของ MVC**

- **Model**: ดูแลข้อมูลและธุรกิจ (Database Schema, Business Logic)
- **View**: การแสดงผลข้อมูล (JSON API Responses)
- **Controller**: เชื่อมต่อ Model และ View (API Routes, Request Handling)

ระบบนี้แสดงให้เห็นการใช้งาน MVC pattern อย่างถูกต้องใน modern web API development โดยแยกความรับผิดชอบของแต่ละส่วนอย่างชัดเจน ทำให้โค้ดง่ายต่อการดูแลรักษาและขยายระบบ