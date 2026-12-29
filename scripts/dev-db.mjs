// Runs a project-local Postgres for development. Data lives in ./.pgdata.
// It listens on its own port, so an installed Postgres is left alone.
import { existsSync } from 'node:fs'
import path from 'node:path'
import EmbeddedPostgres from 'embedded-postgres'

const databaseDir = path.resolve('.pgdata')
const name = 'vespera'
const pg = new EmbeddedPostgres({
  databaseDir,
  user: 'postgres',
  password: 'postgres',
  port: 5439,
  persistent: true,
  // Windows picks a legacy code page by default, which cannot store Arabic.
  initdbFlags: ['--encoding=UTF8', '--locale=C'],
  onLog: () => {},
})

const fresh = !existsSync(path.join(databaseDir, 'PG_VERSION'))
if (fresh) await pg.initialise()
await pg.start()
if (fresh) await pg.createDatabase(name)
console.log(
  `Postgres is ready on postgresql://postgres:postgres@localhost:5439/${name}`,
)

const stop = async () => {
  await pg.stop()
  process.exit(0)
}
process.on('SIGINT', stop)
process.on('SIGTERM', stop)
setInterval(() => {}, 1 << 30)
