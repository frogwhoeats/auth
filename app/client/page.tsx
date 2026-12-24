import {
	getCurrentUser
} from '@/lib/utils/auth.util'
import { redirect } from 'next/navigation'
import { logoutAction } from '@/actions/auth.action'

export default async function ClientPage() {
	const user = await getCurrentUser()

	if(!user) redirect('/auth?service=login')
	
	return (
		<div className="sm:text-center min-h-screen flex justify-center items-center flex-col space-y-8">
			<h1 className="text-pretty font-semibold tracking-tight text-gray-900 sm:text-6xl">
				Welcome {user.name}!
			</h1>

			<form action={logoutAction} className="w-full max-w-sm space-y-8">
				<button type="submit" className="block w-full rounded-md bg-pink-500 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-pink-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500">log-out</button>
			</form>
		</div>
	)
}
