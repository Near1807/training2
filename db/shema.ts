import { integer, pgTable, text, uuid } from 'drizzle-orm/pg-core'

export const Users = pgTable('Users', {
  id: uuid().defaultRandom().primaryKey(),
  name: text().notNull(),
  age: integer().notNull(),
  password: text().notNull(),
})