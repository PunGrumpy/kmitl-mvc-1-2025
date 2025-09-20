import { OpenAPIHono } from '@hono/zod-openapi'
import { Scalar } from '@scalar/hono-api-reference'
import { logger } from 'hono/logger'
import type { Context } from './rest/types'

const app = new OpenAPIHono<Context>()

app.use(logger())

app.doc('/openapi', c => ({
  openapi: '3.1.0',
  info: {
    title: 'KMITL MVC',
    version: '1.0.0',
    description: 'API for the KMITL MVC project'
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

export default {
  port: 3000,
  idleTimeout: 60,
  fetch: app.fetch
}
