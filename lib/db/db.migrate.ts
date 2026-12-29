import pool  from '@/lib/db/db.connection'

async function migrate() {
	await pool.query(
		`
		CREATE TABLE authuser (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

			username VARCHAR(50) NOT NULL,

			email VARCHAR(255) NOT NULL UNIQUE,

			password_hash TEXT,

			created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

			updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
		);
		`
	)

	await pool.query(
		`
		CREATE TABLE authaccount (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

			user_id UUID NOT NULL REFERENCES authuser(id)
				ON DELETE CASCADE,

			provider VARCHAR(20) NOT NULL,

			account_id VARCHAR(255) NOT NULL,

			created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

			UNIQUE (provider, account_id),

			CHECK (provider IN ('google', 'github'))
		);
		`
	)
}

