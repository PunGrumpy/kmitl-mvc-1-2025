import type { MiddlewareHandler } from 'hono'
import { withAuth, withOptionalAuth } from './auth'
import { withDatabase } from './db'

/**
 * Public endpoint middleware - only attaches database with smart routing
 * No authentication required
 */
export const publicMiddleware: MiddlewareHandler[] = [
  withDatabase,
  withOptionalAuth
]

/**
 * Authenticated endpoint middleware - requires authentication
 */
export const protectedMiddleware: MiddlewareHandler[] = [withDatabase, withAuth]

export { withAdmin, withStudent } from './role'
