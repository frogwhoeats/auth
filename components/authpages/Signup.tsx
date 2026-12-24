"use client"
import {
	registerAction
} from '@/actions/auth.action'

import { useActionState } from 'react'

export default function SignupPage() {
	const [state, action, isLoading] = useActionState(registerAction, null)
	return (
	<div className="flex min-h-[50rem] flex-col bg-white">
        <div className="flex min-h-full flex-1 flex-col items-center justify-center px-6 py-12 lg:px-8">

        <div className="w-full max-w-sm space-y-8">
			<div className="text-center">
				<p className="mt-3 text-base text-gray-600">Please enter your credentials.</p>
			</div>
			<div>
				<form
					action={action}
					className="space-y-6"
				> 
				<div className="space-y-5">
					<div>
						<label htmlFor="name" className="block select-none text-sm font-medium leading-6 text-gray-900">Name</label>
						<input 
							type="text"
							name="name"
							required

							id="name"
							className="mt-2 w-full rounded-md border-0 bg-white px-3.5 py-2 text-base text-gray-900 shadow-xs ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6"
							
						/>
					</div>
					<div>
						<label htmlFor="email" className="block select-none text-sm font-medium leading-6 text-gray-900">Email</label>
						<input 
							type="email"
							name="email"
							required

							id="email"
							className="mt-2 w-full rounded-md border-0 bg-white px-3.5 py-2 text-base text-gray-900 shadow-xs ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6"
							
						/>
					</div>

					<div>
						<label htmlFor="password" className="block select-none text-sm font-medium leading-6 text-gray-900">Password</label>
						<input 
							type="password"
							name="password"
							required

							id="password"
							className="mt-2 w-full rounded-md border-0 bg-white px-3.5 py-2 text-base text-gray-900 shadow-xs ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6"
							
						/>
					</div>
				</div>
					<button
						type="submit"
						className="block w-full rounded-md bg-pink-500 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-pink-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
					>
					{ isLoading ? "Loading..." : "Submit" }
					</button>

					<p className="min-h-6 text-red-500">{ state?.error || "" }</p>
				</form>
				</div>
			</div>
		</div>
	</div>
	)
}
