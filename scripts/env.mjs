// Loads .env.local over whatever the shell already exports. A DATABASE_URL
// left in a terminal must never decide which database this project writes to.
// Hosts without an .env.local keep using their own environment.
import { config } from 'dotenv'

config({ path: ['.env.local', '.env'], override: true, quiet: true })
