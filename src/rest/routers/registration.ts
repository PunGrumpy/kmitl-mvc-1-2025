import { createRoute, OpenAPIHono, z } from '@hono/zod-openapi'
import {
  availableSubjectResponseSchema,
  availableSubjectsQuerySchema,
  bulkGradeAssignmentSchema,
  createRegistrationSchema,
  gradeAssignmentSchema,
  registrationResponseSchema,
  studentRegistrationResponseSchema
} from '../../schemas'
import {
  assignGrade,
  bulkAssignGrades,
  getAvailableSubjects,
  getStudentRegistrations,
  registerForSubject
} from '../controller/registration.controller'
import type { Context } from '../types'

const app = new OpenAPIHono<Context>()

// Register for a subject
app.openapi(
  createRoute({
    method: 'post',
    path: '/registrations',
    tags: ['Registrations'],
    request: {
      body: {
        content: {
          'application/json': {
            schema: createRegistrationSchema
          }
        }
      }
    },
    responses: {
      201: {
        content: {
          'application/json': {
            schema: registrationResponseSchema
          }
        },
        description: 'Registration created successfully'
      }
    }
  }),
  async c => {
    const data = c.req.valid('json')
    const registration = await registerForSubject(data)
    return c.json(registration, 201)
  }
)

// Get student registrations
app.openapi(
  createRoute({
    method: 'get',
    path: '/students/{studentId}/registrations',
    tags: ['Registrations'],
    request: {
      params: z.object({ studentId: z.string() })
    },
    responses: {
      200: {
        content: {
          'application/json': {
            schema: studentRegistrationResponseSchema
          }
        },
        description: 'Student registrations retrieved successfully'
      }
    }
  }),
  async c => {
    const studentId = c.req.param('studentId') ?? ''
    const registrations = await getStudentRegistrations(studentId)
    return c.json(registrations)
  }
)

// Get available subjects for student
app.openapi(
  createRoute({
    method: 'get',
    path: '/students/{studentId}/available-subjects',
    tags: ['Registrations'],
    request: {
      params: z.object({ studentId: z.string() }),
      query: availableSubjectsQuerySchema
    },
    responses: {
      200: {
        content: {
          'application/json': {
            schema: availableSubjectResponseSchema
          }
        },
        description: 'Available subjects retrieved successfully'
      }
    }
  }),
  async c => {
    const { studentId } = c.req.valid('param')
    const query = c.req.valid('query')
    const subjects = await getAvailableSubjects({
      studentId,
      ...query
    })
    return c.json(subjects)
  }
)

// Assign grade
app.openapi(
  createRoute({
    method: 'post',
    path: '/grades/assign',
    tags: ['Grades'],
    request: {
      body: {
        content: {
          'application/json': {
            schema: gradeAssignmentSchema
          }
        }
      }
    },
    responses: {
      200: {
        content: {
          'application/json': {
            schema: z.object({ success: z.boolean() })
          }
        },
        description: 'Grade assigned successfully'
      }
    }
  }),
  async c => {
    const data = c.req.valid('json')
    await assignGrade(data)
    return c.json({ success: true })
  }
)

// Bulk assign grades
app.openapi(
  createRoute({
    method: 'post',
    path: '/grades/bulk-assign',
    tags: ['Grades'],
    request: {
      body: {
        content: {
          'application/json': {
            schema: bulkGradeAssignmentSchema
          }
        }
      }
    },
    responses: {
      200: {
        content: {
          'application/json': {
            schema: z.object({ success: z.boolean(), assigned: z.number() })
          }
        },
        description: 'Grades assigned successfully'
      }
    }
  }),
  async c => {
    const data = c.req.valid('json')
    const result = await bulkAssignGrades(data)
    return c.json(result)
  }
)

export const registrationRouter = app
