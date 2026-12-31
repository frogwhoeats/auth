"use client"

import { registerAction } from '@/actions/auth.actions'
import { useActionState } from 'react'
import Link from 'next/link'

export default function SignupPage() {
	const [state, action, isLoading] = useActionState(registerAction, null)
	return (
		<form action={action}>
			<label htmlFor="username">username</label>
			<input type="text" name="username" id="username" />

			<label htmlFor="email">email</label>
			<input type="email" id="email" name="email" />

			<label htmlFor="password">password</label>
			<input type="password" id="password" name="password" />

			<button type="submit">{ isLoading ? "loading.." : "submit" }</button>
			{
				state?.error ? <p>Error : {state?.error}</p> : null
			}

			<Link href="/auth?service=login">Already have a account?</Link>
		</form>
	)
}
