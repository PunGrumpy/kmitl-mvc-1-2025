import { createRoute, OpenAPIHono, z } from '@hono/zod-openapi'
import {
  createSubjectSchema,
  subjectListResponseSchema,
  subjectQuerySchema,
  subjectResponseSchema
} from '../../schemas'
import {
  createSubject,
  getSubjectById,
  getSubjects
} from '../controller/subject.controller'
import type { Context } from '../types'

const app = new OpenAPIHono<Context>()

app.openapi(
  createRoute({
    method: 'get',
    path: '/all',
    tags: ['Subjects'],
    request: {
      query: subjectQuerySchema
    },
    responses: {
      200: {
        content: {
          'application/json': {
            schema: subjectListResponseSchema
          }
        },
        description: 'Subjects retrieved successfully'
      }
    }
  }),
  async c => {
    const subjects = await getSubjects(c.req.valid('query'))
    return c.json(subjects)
  }
)

app.openapi(
  createRoute({
    method: 'get',
    path: '/{id}',
    tags: ['Subjects'],
    request: {
      params: z.object({ id: z.string() })
    },
    responses: {
      200: {
        content: {
          'application/json': {
            schema: subjectResponseSchema
          }
        },
        description: 'Subject retrieved successfully'
      },
      404: {
        description: 'Subject not found'
      }
    }
  }),
  async c => {
    const id = parseInt(c.req.param('id'), 10)
    const subject = await getSubjectById(id)
    if (!subject) {
      return c.json({ error: 'Subject not found' }, 404)
    }
    return c.json(subject)
  }
)

app.openapi(
  createRoute({
    method: 'post',
    path: '/',
    tags: ['Subjects'],
    request: {
      body: {
        content: {
          'application/json': {
            schema: createSubjectSchema
          }
        }
      }
    },
    responses: {
      201: {
        content: {
          'application/json': {
            schema: subjectResponseSchema
          }
        },
        description: 'Subject created successfully'
      }
    }
  }),
  async c => {
    const data = c.req.valid('json')
    const subject = await createSubject(data)
    return c.json(subject, 201)
  }
)

export const subjectRouter = app
