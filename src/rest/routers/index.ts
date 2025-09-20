import { OpenAPIHono } from '@hono/zod-openapi'
import { protectedMiddleware, publicMiddleware } from '../middleware'
import { authRouter } from './auth'
import { registrationRouter } from './registration'
import { studentRouter } from './student'
import { subjectRouter } from './subject'

const routers = new OpenAPIHono()

routers.use(...publicMiddleware)
routers.route('/auth', authRouter)

routers.use(...protectedMiddleware)
routers.route('/students', studentRouter)
routers.route('/subjects', subjectRouter)
routers.route('/registrations', registrationRouter)

export { routers }
