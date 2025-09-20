# 🎓 ระบบลงทะเบียนเรียนล่วงหน้า - KMITL MVC

> ระบบลงทะเบียนเรียนล่วงหน้าสำหรับนักเรียนมัธยมปลายที่ต้องการเรียนวิชาของปี 1 ในมหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (KMITL)

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Hono](https://img.shields.io/badge/Hono-E36002?style=for-the-badge&logo=hono&logoColor=white)](https://hono.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2CA5E0?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

## ✨ คุณสมบัติหลัก

### 🎯 ตามความต้องการของโจทย์

| ข้อกำหนด              | สถานะ | รายละเอียด                                                |
| --------------------- | ----- | --------------------------------------------------------- |
| 🏗️ MVC Design Pattern | ✅    | Model (Database), View (Swagger/Scalar), Controller (API) |
| 🗄️ ฐานข้อมูล 4 ตาราง  | ✅    | Students, Subjects, SubjectStructure, RegisteredSubject   |
| 🖥️ หน้าจอ View        | ✅    | Swagger/Scalar API Documentation                          |
| 📋 Business Rules     | ✅    | อายุ ≥15 ปี, วิชาบังคับก่อน, Role-based access            |
| 🎲 ข้อมูลตัวอย่าง     | ✅    | 12 วิชา, 10 นักเรียน, 1 แอดมิน, 2 หลักสูตร                |
| 🔐 Authentication     | ✅    | Simple login system with role management                  |

### 🏗️ เทคโนโลยีที่ใช้

| หมวดหมู่       | เทคโนโลยี              | เหตุผลในการเลือก                       |
| -------------- | ---------------------- | -------------------------------------- |
| **Runtime**    | Bun                    | ความเร็วสูง, TypeScript native support |
| **Framework**  | Hono.js                | Lightweight, Fast, Type-safe           |
| **Database**   | PostgreSQL             | Reliable, ACID compliant               |
| **ORM**        | Drizzle ORM            | Type-safe, Performance focused         |
| **Validation** | Zod                    | Runtime type validation                |
| **API Docs**   | OpenAPI 3.1.0 + Scalar | Interactive documentation              |
| **Styling**    | Modern CSS3            | Clean, responsive design               |

## โครงสร้างฐานข้อมูล

### ตารางหลัก 4 ตาราง

1. **Students (นักเรียน)**

   - รหัสนักเรียน (8 หลัก เริ่มด้วย 69)
   - คำนำหน้า, ชื่อ, นามสกุล
   - วันเกิด, โรงเรียนปัจจุบัน, อีเมล
   - รหัสหลักสูตร, บทบาท (student/admin)

2. **Subjects (รายวิชา)**

   - รหัสวิชา (0550xxx สำหรับคณะ, 9069xxx สำหรับศึกษาทั่วไป)
   - ชื่อวิชา, หน่วยกิต, อาจารย์ผู้สอน
   - รหัสวิชาบังคับก่อน (prerequisite)

3. **SubjectStructure (โครงสร้างหลักสูตร)**

   - รหัสหลักสูตร, ชื่อหลักสูตร, ชื่อภาควิชา
   - รหัสวิชาที่บังคับ, เทอมที่เปิดสอน (1 หรือ 2)

4. **RegisteredSubject (วิชาที่ลงทะเบียน)**
   - รหัสนักเรียน, รหัสวิชา
   - เกรดที่ได้รับ (A, B+, B, C+, C, D+, D, F)
   - วันที่ลงทะเบียน, วันที่ให้เกรด

## Business Rules

### ✅ กฎทางธุรกิจที่ใช้

- นักเรียนต้องมีอายุอย่างน้อย 15 ปี
- ตรวจสอบวิชาบังคับก่อน (prerequisite)
- เมื่อลงทะเบียนสำเร็จ ต้องกลับไปหน้าประวัตินักเรียน
- แอดมินเท่านั้นที่สามารถกรอกเกรดได้
- นักเรียนสามารถดูได้เฉพาะข้อมูลของตนเอง

## 🚀 การติดตั้งและใช้งาน

### ⚡ Quick Start (แนะนำ)

```bash
# 1. Clone repository
git clone <repository-url>
cd kmitl-mvc

# 2. ติดตั้ง dependencies
bun install

# 3. เริ่ม database และ seed ข้อมูล
bun run db:start && bun run db:push && bun run db:seed

# 4. เริ่มเซิร์ฟเวอร์
bun run dev
```

### 📋 ขั้นตอนละเอียด

<details>
<summary>คลิกเพื่อดูขั้นตอนละเอียด</summary>

#### 1. ติดตั้ง Dependencies

```bash
bun install
```

#### 2. ตั้งค่า Database

```bash
# เริ่ม PostgreSQL ด้วย Docker
bun run db:start

# สร้าง database schema
bun run db:push

# ตรวจสอบ database (optional)
bun run db:studio
```

#### 3. เพิ่มข้อมูลตัวอย่าง

```bash
bun run db:seed
```

#### 4. เริ่มเซิร์ฟเวอร์

```bash
bun run dev
```

</details>

### 🌐 เข้าใช้งาน

| Service                | URL                   | Description                           |
| ---------------------- | --------------------- | ------------------------------------- |
| 🏠 **หน้าหลัก**        | http://localhost:3000 | Scalar API Documentation              |
| 📊 **Database Studio** | http://localhost:4983 | Drizzle Studio (เมื่อรัน `db:studio`) |

### 🎮 คำสั่งที่มีประโยชน์

```bash
# Development
bun run dev              # เริ่มเซิร์ฟเวอร์ development mode
bun run format          # จัดรูปแบบโค้ดด้วย Ultracite
bun run lint            # ตรวจสอบโค้ด

# Database
bun run db:start        # เริ่ม PostgreSQL container
bun run db:stop         # หยุด PostgreSQL container
bun run db:push         # Push schema ไป database
bun run db:studio       # เปิด Drizzle Studio
bun run db:seed         # เพิ่มข้อมูลตัวอย่าง
```

## 🔑 ข้อมูลเข้าสู่ระบบทดสอบ

> **⚠️ สำคัญ:** ข้อมูลเหล่านี้ใช้สำหรับการทดสอบเท่านั้น

### 👨‍💼 แอดมิน (Administrator)

```json
{
  "email": "admin@kmitl.ac.th",
  "password": "admin123",
  "role": "admin",
  "permissions": ["view_all_students", "assign_grades", "manage_subjects"]
}
```

### 👨‍🎓 นักเรียน (Student)

```json
{
  "email": "somchai@email.com",
  "password": "student123",
  "role": "student",
  "studentId": "69234567",
  "permissions": ["view_own_profile", "register_subjects", "view_grades"]
}
```

### 🎭 บทบาทและสิทธิ์

| บทบาท       | สิทธิ์การเข้าถึง                                           | API Endpoints                                                                           |
| ----------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **Admin**   | • ดูข้อมูลนักเรียนทั้งหมด<br>• กรอกเกรด<br>• จัดการรายวิชา | `GET /students`<br>`POST /grades/*`<br>`POST /subjects`                                 |
| **Student** | • ดูข้อมูลตนเอง<br>• ลงทะเบียนเรียน<br>• ดูเกรด            | `GET /students/{own-id}`<br>`POST /registrations`<br>`GET /students/{id}/registrations` |

## 🖥️ หน้าจอและฟีเจอร์

### 🏠 หน้าหลัก (Scalar API Documentation)

```
🌐 http://localhost:3000
```

- 📚 Interactive API Documentation
- 🔐 ระบบเข้าสู่ระบบ
- 📋 ทดสอบ API endpoints
- 📖 ข้อมูลเข้าสู่ระบบทดสอบ

### 👨‍💼 ฟีเจอร์สำหรับแอดมิน

<details>
<summary><strong>🎛️ จัดการนักเรียน</strong></summary>

- **📋 รายชื่อนักเรียน** - `GET /students`

  - ✅ แสดงรายชื่อนักเรียนทั้งหมด
  - 🔍 ค้นหาตามชื่อ/รหัสนักเรียน
  - 🏫 กรองตามโรงเรียน
  - 📊 เรียงลำดับตาม (ชื่อ/อายุ)
  - 📄 Pagination support

- **👤 ข้อมูลนักเรียน** - `GET /students/{id}`
  - 📝 ดูประวัติส่วนตัว
  - 📚 รายวิชาที่ลงทะเบียน
  - 🎯 เกรดที่ได้รับ
  - 📈 สถิติการเรียน

</details>

<details>
<summary><strong>📝 จัดการเกรด</strong></summary>

- **🎯 กรอกเกรดรายบุคคล** - `POST /grades/assign`
- **📋 กรอกเกรดแบบ Bulk** - `POST /grades/bulk-assign`
- **👥 นักเรียนในวิชา** - `GET /subjects/{code}/students`
- **📊 สถิติการลงทะเบียน** - `GET /subjects/{code}/stats`

</details>

### 👨‍🎓 ฟีเจอร์สำหรับนักเรียน

<details>
<summary><strong>📚 ลงทะเบียนเรียน</strong></summary>

- **📋 วิชาที่ลงทะเบียนได้** - `GET /students/{id}/available-subjects`

  - ✅ แสดงวิชาที่สามารถลงได้
  - 🔒 ตรวจสอบวิชาบังคับก่อน
  - 📅 กรองตามเทอม (1/2)
  - ⏰ สถานะการเปิด-ปิดลงทะเบียน

- **✏️ ลงทะเบียน** - `POST /registrations`
  - 🎯 เลือกลงทะเบียนวิชา
  - ✅ ตรวจสอบ Prerequisites
  - 🔄 Redirect กลับหน้าประวัติ

</details>

<details>
<summary><strong>📊 ประวัตินักเรียน</strong></summary>

- **👤 ข้อมูลส่วนตัว** - `GET /students/{id}`
- **📚 รายวิชาที่ลงแล้ว** - `GET /students/{id}/registrations`
- **🎯 เกรดที่ได้รับ** - แสดงในรายวิชา
- **📈 สถิติการเรียน** - GPA, จำนวนหน่วยกิต

</details>

## 🔌 API Endpoints Reference

### 🔐 Authentication

| Method | Endpoint      | Description | Access |
| ------ | ------------- | ----------- | ------ |
| `POST` | `/auth/login` | เข้าสู่ระบบ | Public |

### 👨‍🎓 Students Management

| Method   | Endpoint         | Description                         | Access      |
| -------- | ---------------- | ----------------------------------- | ----------- |
| `GET`    | `/students`      | รายชื่อนักเรียนทั้งหมด + ค้นหา/กรอง | Admin       |
| `GET`    | `/students/{id}` | ข้อมูลนักเรียนรายบุคคล              | Admin / Own |
| `POST`   | `/students`      | สร้างนักเรียนใหม่                   | Admin       |
| `PUT`    | `/students/{id}` | แก้ไขข้อมูลนักเรียน                 | Admin       |
| `DELETE` | `/students/{id}` | ลบนักเรียน                          | Admin       |

### 📚 Subjects Management

| Method | Endpoint         | Description     | Access |
| ------ | ---------------- | --------------- | ------ |
| `GET`  | `/subjects`      | รายวิชาทั้งหมด  | All    |
| `GET`  | `/subjects/{id}` | ข้อมูลวิชาเฉพาะ | All    |
| `POST` | `/subjects`      | สร้างวิชาใหม่   | Admin  |

### ✏️ Registration System

| Method | Endpoint                            | Description             | Access      |
| ------ | ----------------------------------- | ----------------------- | ----------- |
| `POST` | `/registrations`                    | ลงทะเบียนวิชา           | Student     |
| `GET`  | `/students/{id}/registrations`      | รายวิชาที่ลงทะเบียนแล้ว | Admin / Own |
| `GET`  | `/students/{id}/available-subjects` | วิชาที่สามารถลงได้      | Admin / Own |

### 🎯 Grade Management

| Method | Endpoint                    | Description              | Access |
| ------ | --------------------------- | ------------------------ | ------ |
| `POST` | `/grades/assign`            | กำหนดเกรดรายบุคคล        | Admin  |
| `POST` | `/grades/bulk-assign`       | กำหนดเกรดแบบ bulk        | Admin  |
| `GET`  | `/subjects/{code}/students` | นักเรียนที่ลงทะเบียนวิชา | Admin  |
| `GET`  | `/subjects/{code}/stats`    | สถิติการลงทะเบียน        | Admin  |

### 🔑 Access Control Legend

- **Public**: ไม่ต้องเข้าสู่ระบบ
- **All**: ทุกคนที่เข้าสู่ระบบแล้ว
- **Admin**: เฉพาะแอดมิน
- **Student**: เฉพาะนักเรียน
- **Own**: เฉพาะข้อมูลของตนเอง

## 📁 โครงสร้างโปรเจค

```
📦 kmitl-mvc/
├── 📂 src/
│   ├── 🗄️ db/                    # Database Layer (Model)
│   │   ├── 📋 schema/             # Database schemas
│   │   │   ├── student.ts         # Students table
│   │   │   ├── subject.ts         # Subjects & Structure tables
│   │   │   ├── program.ts         # Programs table
│   │   │   └── index.ts           # Schema exports
│   │   ├── 📁 migrations/         # Database migrations
│   │   ├── index.ts               # Database connection
│   │   └── seed.ts                # Sample data seeding
│   │
│   ├── 🔧 rest/                   # Controller Layer
│   │   ├── 📋 controller/         # Business logic
│   │   │   ├── student.controller.ts
│   │   │   ├── subject.controller.ts
│   │   │   └── registration.controller.ts
│   │   ├── 🛣️ routers/            # API routes
│   │   │   ├── auth.ts            # Authentication routes
│   │   │   ├── student.ts         # Student routes
│   │   │   ├── subject.ts         # Subject routes
│   │   │   ├── registration.ts    # Registration routes
│   │   │   └── index.ts           # Route aggregation
│   │   ├── 🔒 middleware/         # Middleware functions
│   │   │   ├── auth.ts            # Authentication middleware
│   │   │   ├── role.ts            # Role-based access
│   │   │   └── index.ts           # Middleware exports
│   │   └── types.ts               # TypeScript type definitions
│   │
│   ├── 📝 schemas/                # Validation schemas (Zod)
│   │   ├── student.ts             # Student validation schemas
│   │   ├── subject.ts             # Subject validation schemas
│   │   ├── registration.ts        # Registration schemas
│   │   └── index.ts               # Schema exports
│   │
│   └── index.ts                   # 🚀 Application entry point
│
├── 📋 Configuration Files
│   ├── package.json               # Dependencies & scripts
│   ├── tsconfig.json              # TypeScript configuration
│   ├── drizzle.config.ts          # Database configuration
│   ├── biome.jsonc                # Code formatting rules
│   └── compose.yml                # Docker PostgreSQL setup
│
└── 📖 Documentation
    └── README.md                  # This file
```

### 🏗️ Architecture Pattern: MVC

| Layer             | Technology               | Purpose                           |
| ----------------- | ------------------------ | --------------------------------- |
| **🖥️ View**       | Scalar + OpenAPI         | Interactive API documentation     |
| **🎛️ Controller** | Hono.js + TypeScript     | Request handling & business logic |
| **🗄️ Model**      | PostgreSQL + Drizzle ORM | Data persistence & management     |
