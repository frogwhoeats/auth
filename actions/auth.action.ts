"use server"

import pool from '@/lib/db'
import { 
	hashPassword, comparePassword,
	createSession, deleteSession
} from '@/lib/utils/auth.util'

import { redirect } from 'next/navigation'

export async function registerAction(_initialState, formData : FormData): Promise<{error? : string} | null> {
	const name = formData.get('name').trim()
	const email = formData.get('email').trim().toLowerCase()
	const password = formData.get('password')

	if(!name | !email | !password) {
		return { error: "All fields are required" }
	}

	if(password.length < 8) {
		return { error: "Password must be atleast 8 letters long" }
	}

	const hashedPassword = await hashPassword(password)

	try {
		const result = await pool.query(
			`
			INSERT INTO authuser (name, email, password)
			VALUES ($1, $2, $3)
			RETURNING id
			`, [name, email, hashedPassword]
		)
		
		const user = result.rows[0]
		
		await createSession(user.id)
	} catch(err) {
		return { error : "Internal DB Error" }
	}

	redirect('/client')
	
}

export async function loginAction(_initialState, formData: FormData): Promise<{ error?: string } | null> {
	const email = formData.get('email').trim().toLowerCase()
	const password = formData.get('password')

	if(!email | !password) {
		return { error: "All fields are required" }
	}

	try {
		const result = await pool.query(
			`
			SELECT id, password
			FROM authuser
			WHERE email = $1
			`, [email]
		)

		const user = result.rows[0]

		if(!user) {
			return { error : "Invalid Email" }
		}

		if( !(await comparePassword(password, user.password)) ) {
			return { error: "Password not match" }
		}

		await createSession(user.id)
		
	} catch(err) {
		return { error: "Internal DB Error" }
	}

	redirect('/client')
}

export async function logoutAction() {
	await deleteSession()

	redirect('/')
}
