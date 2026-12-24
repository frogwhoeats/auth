import bcrypt from 'bcrypt'
import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import pool from '@/lib/db'

export async function hashPassword(password: string) {
	const SALT_ROUNDS = 12
	return bcrypt.hash(password, SALT_ROUNDS)
}

export async function comparePassword(password : string, hashPassword : string) {
	return bcrypt.compare(password, hashPassword)
}

const COOKIE_NAME = 'auth_cookie'
export async function createSession(userId: string) {
	const token = await new SignJWT({})
		.setProtectedHeader({ alg : 'HS256' })
		.setSubject(userId)
		.setIssuedAt()
		.setExpirationTime('7d')
		.sign(new TextEncoder().encode(process.env.JWT))

	const cookieStore = await cookies()

	cookieStore.set(
		COOKIE_NAME, 
		token, 
		{ 
			httpOnly : true,
			secure : process.env.NODE_ENV === 'production',
			sameSite : 'lax',
			path : '/',
			maxAge : 7 * 24 * 60 * 60
		})
}

export async function verifySession() {
	const cookieStore = await cookies()
	const token = cookieStore.get(COOKIE_NAME)?.value

	if(!token) return null

	try {
		const { payload } = await jwtVerify(
			token, new TextEncoder().encode(process.env.JWT), { algorithms: ['HS256'] }
		)
		
		if(!payload.sub) return null

		return { userId: payload.sub }
	} catch(err) { 
		return null
	}
}

export async function deleteSession() {
	const cookieStore = await cookies()

	cookieStore.delete(COOKIE_NAME)
}

export async function getCurrentUser() {
	const session = await verifySession()

	if(!session) return null

	const result = await pool.query(
		`
		SELECT id, name, email, created_at
		FROM authuser
		WHERE id = $1
		`, [session.userId]
	)

	const user = result.rows[0]

	if(!user) return null

	return user
}
