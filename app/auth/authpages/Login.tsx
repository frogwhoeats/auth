"use client"

import { loginAction } from '@/actions/auth.actions'
import { useActionState } from 'react'
import Link from 'next/link'

export default function LoginPage() {
	const [state, action, isLoading] = useActionState(loginAction, { info : { email : "", password: "" } })
	return (
		<form action={action}>
			<label htmlFor="email">Email</label>
			<input type="email" name="email" id="email" required  defaultValue={state.info.email}/>

			<label htmlFor="password">Password</label>
			<input type="password" name="password" id="password" required defaultValue={state.info.password} />

			<button type="submit">{isLoading ? "loading.." : "submit" }</button>

			<p>{state?.error || ""}</p>

			<Link href="/auth?service=signup">don't have a account?</Link>
		</form>
	)
}
