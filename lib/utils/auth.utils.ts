"user server"

import bcrypt from 'bcrypt'
import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import pool from '@/lib/db/db.connection'

export async function hashPassword(password: string) {
	const SALT_ROUNDS = 12
	return bcrypt.hash(password, SALT_ROUNDS)
}

export async function comparePassword(password: string, hashPassword : string) {
	return bcrypt.compare(password, hashPassword)
}

const COOKIE_NAME = 'auth_cookie'
export async function createSession(userId : string) {
	
}


























