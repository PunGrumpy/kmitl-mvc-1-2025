import { createRoute, OpenAPIHono } from '@hono/zod-openapi'
import { authResponseSchema, loginSchema } from '../../schemas'
import { login } from '../controller/student.controller'
import type { Context } from '../types'

const app = new OpenAPIHono<Context>()

app.openapi(
  createRoute({
    method: 'post',
    path: '/login',
    tags: ['Authentication'],
    request: {
      body: {
        content: {
          'application/json': {
            schema: loginSchema
          }
        }
      }
    },
    responses: {
      200: {
        content: {
          'application/json': {
            schema: authResponseSchema
          }
        },
        description: 'Login successful'
      },
      401: {
        description: 'Invalid credentials'
      }
    }
  }),
  async c => {
    try {
      const { email, password } = c.req.valid('json')
      const result = await login({ email, password })
      if (!result) {
        return c.json({ error: 'Invalid credentials' }, 401)
      }
      return c.json(result)
    } catch {
      return c.json({ error: 'Invalid credentials' }, 401)
    }
  }
)

export const authRouter = app
