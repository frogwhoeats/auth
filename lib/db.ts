import { Pool } from 'pg'

export default new Pool({
	connectionString: process.env.POSTGRESQL_DB,
	max: 10
})
