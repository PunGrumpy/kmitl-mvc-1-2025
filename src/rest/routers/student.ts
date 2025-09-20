import { createRoute, OpenAPIHono } from '@hono/zod-openapi'
import { studentListResponseSchema, studentQuerySchema } from '../../schemas'
import { getStudents } from '../controller/student.controller'
import type { Context } from '../types'

const app = new OpenAPIHono<Context>()

app.openapi(
  createRoute({
    method: 'get',
    path: '/all',
    tags: ['Students'],
    request: {
      query: studentQuerySchema
    },
    responses: {
      200: {
        content: {
          'application/json': {
            schema: studentListResponseSchema
          }
        },
        description: 'Students retrieved successfully'
      }
    }
  }),
  async c => {
    const students = await getStudents(c.req.valid('query'))
    return c.json(students)
  }
)

export const studentRouter = app
