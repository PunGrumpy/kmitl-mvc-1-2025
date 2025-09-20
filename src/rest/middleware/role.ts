import type { MiddlewareHandler } from 'hono'

/**
 * Admin-only middleware
 */
export const withAdmin: MiddlewareHandler = async (c, next) => {
  const user = c.get('user')

  if (!user || user.role !== 'admin') {
    return c.json({ error: 'Admin access required' }, 403)
  }

  await next()
}

/**
 * Student-only middleware
 */
export const withStudent: MiddlewareHandler = async (c, next) => {
  const user = c.get('user')

  if (!user || user.role !== 'student') {
    return c.json({ error: 'Student access required' }, 403)
  }

  await next()
}
