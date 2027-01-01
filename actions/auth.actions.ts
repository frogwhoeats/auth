"use server"

import pool from '@/lib/db/db.connection'
import {
	hashPassword, comparePassword,
	createSession, deleteSession
} from '@/lib/utils/auth.utils'

import { redirect } from 'next/navigation'

export async function registerAction(_initialState, formData : FormData)
: Promise<{ error? : string } | null> {
	const username = formData.get('username').trim().toLowerCase()
	const email = formData.get('email').trim().toLowerCase()
	const password = formData.get('password')

	if(!username | !email | !password) return { error : "All fields are required" }

	try {

		const userDoesExist = (await pool.query(
			`
			SELECT id
			FROM authuser
			WHERE email = $1
			`, 
		[email])).rows[0]

		if(userDoesExist) {
			return { error : "email already registered" }
		}
		const hashedPassword = await hashPassword(password)
		const newUser = (await pool.query(
			`
			INSERT INTO authuser (username, email, password_hash)
			VALUES ($1, $2, $3) 
			RETURNING id
			`, [username, email, hashedPassword]
		)).rows[0]

		createSession(newUser.id)

		
	} catch(err) {
		return { error : `Internal Server Error: ${err.message}` }
	}

	redirect('/client')
}

export async function loginAction(_initialState, formData: FormData) 
: Promise<{ error? : string, info? : {email : string, password : string} } | null> {

	const email = formData.get('email').trim().toLowerCase()
	const password = formData.get('password')

	if(!email | !password) return { error : "All fields are required", info : {email, password} }

	try {
		const result = await pool.query(
			`
				SELECT id, password_hash
				FROM authuser
				WHERE email = $1
			`, [email]
		)

		const user = result.rows[0]

		if(!user) return { error: "no User found for this email", info : {email, password}}
		
		if( !(await comparePassword(password, user.password_hash))) {
			return { error : "wrong Password", info : {email, password} }
		}

		await createSession(user.id)
		
	} catch(err) {
		return { error : `Internal Server Error : ${err.message}`, info : {email, password} }
	}

	redirect('/client')
}

export async function logoutAction() {
	await deleteSession()

	redirect('/')
}

export async function deleteAction() {
	
}


















