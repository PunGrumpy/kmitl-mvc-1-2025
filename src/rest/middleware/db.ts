import type { MiddlewareHandler } from 'hono'
import { db as database } from '../../db'

/**
 * Database middleware that connects to the database and sets it on context
 */
export const withDatabase: MiddlewareHandler = async (c, next) => {
  const db = database

  // Set database on context
  c.set('db', db)

  await next()
}
