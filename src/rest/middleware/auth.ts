import type { MiddlewareHandler } from 'hono'
import { getStudentById } from '../controller/student.controller'

/**
 * Authentication middleware that checks for a valid token and sets the user on context
 */
export const withAuth: MiddlewareHandler = async (c, next) => {
  const authHeader = c.req.header('Authorization')

  if (!authHeader?.startsWith('Bearer ')) {
    return c.json({ error: 'Authorization header required' }, 401)
  }

  const token = authHeader.substring(7) // Remove 'Bearer ' prefix

  if (!(token.startsWith('student_') || token.startsWith('admin_'))) {
    return c.json({ error: 'Invalid token format' }, 401)
  }

  const parts = token.split('_')
  if (parts.length !== 3) {
    return c.json({ error: 'Invalid token' }, 401)
  }

  const [, role, id] = parts
  const studentId = parseInt(id, 10)

  if (Number.isNaN(studentId)) {
    return c.json({ error: 'Invalid token' }, 401)
  }

  // Get user from database
  const user = await getStudentById(studentId)
  if (!user) {
    return c.json({ error: 'User not found' }, 401)
  }

  // Verify role matches
  if (role !== user.role) {
    return c.json({ error: 'Invalid role' }, 401)
  }

  // Add user to context
  c.set('user', user)

  await next()
}

export const withOptionalAuth: MiddlewareHandler = async (c, next) => {
  const authHeader = c.req.header('Authorization')

  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.substring(7)

    if (token.startsWith('student_') || token.startsWith('admin_')) {
      const parts = token.split('_')
      if (parts.length === 3) {
        const [, role, id] = parts
        const studentId = parseInt(id, 10)

        if (!Number.isNaN(studentId)) {
          const user = await getStudentById(studentId)
          if (user && role === user.role) {
            c.set('user', user)
          }
        }
      }
    }
  }

  await next()
}
