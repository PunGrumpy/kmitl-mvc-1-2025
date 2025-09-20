import type { Database } from '../db'

export type Context = {
  Variables: {
    db: Database
  }
}
