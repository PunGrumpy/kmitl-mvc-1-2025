import { OpenAPIHono } from '@hono/zod-openapi'
import { Scalar } from '@scalar/hono-api-reference'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { routers } from './rest/routers'
import type { Context } from './rest/types'

const app = new OpenAPIHono<Context>()

app.use(logger())
app.use(cors())

app.doc('/openapi', c => ({
  openapi: '3.1.0',
  info: {
    title: 'KMITL MVC Course Registration System',
    version: '1.0.0',
    description:
      'API for the KMITL MVC course registration system for high school students'
  },
  servers: [{ url: new URL(c.req.url).origin, description: 'KMITL MVC API' }],
  security: []
}))

app.get(
  '/',
  Scalar({
    url: '/openapi',
    pageTitle: 'KMITL MVC API',
    theme: 'saturn'
  })
)

app.use(
  '*',
  cors({
    origin: process.env.ALLOWED_API_ORIGINS?.split(',') ?? [],
    allowHeaders: [
      'Content-Type',
      'Authorization',
      'X-Requested-With',
      'Accept',
      'Origin',
      'Cache-Control',
      'X-File-Name'
    ],
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    exposeHeaders: ['Content-Length'],
    maxAge: 86_400, // 1 day
    credentials: true
  })
)
app.route('/', routers)

export default {
  port: 3000,
  idleTimeout: 60,
  fetch: app.fetch
}
