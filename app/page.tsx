import Link from 'next/link'

export default function RootPage() {
	return (
		<main className="relative isolate overflow-hidden bg-white flex items-center justify-center min-h-screen">
			<div 
				aria-hidden="true"
				className="absolute -top-[40rem] left-1/2 -z-10 h-[80rem] w-[80rem] -translate-x-1/2 rounded-full bg-hero-grid bg-[length:70px_70px] mask-image-radial-gradient"
			/>

			<div className="px-8">
				<div className="mx-auto max-w-2xl ">
					<div className="text-center">
						<h1 className="font-[family-name:var(--font-rammetto)] text-pretty text-6xl font-semibold tracking-tight text-gray-900"
						>노력은 줄이고, 더 많은 것을 이루세요
						</h1>

						<p className="mt-6 text-sm leading-6 text-gray-600"
						>authentication system built with Next.js, featuring JWT-based authentication, OAuth integrations, session management, IP-based rate limiting, and account security controls.
						</p>
					</div>
						
					<div className="mt-10 flex items-center justify-center gap-6">
						<Link
							href="/auth?service=login"
							className="inline-flex items-center justify-center gap-2 rounded-md bg-pink-500 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-pink-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
						>
						<svg
							className="h-5 w-5"
							viewBox="0 0 24 24"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							aria-hidden="true"
							>
							<rect
								x="4"
								y="10"
								width="16"
								height="11"
								rx="2"
								stroke="currentColor"
								strokeWidth="2"
							/>
							<path
								d="M8 10V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V10"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
							/>
							<circle
								cx="12"
								cy="15.5"
								r="1"
								fill="currentColor"
							/>
							<path
								d="M12 16.5V18"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
							/>
						</svg>
						
						/auth
						</Link>

						<Link
							href="https://github.com/frogwhoeats/auth"
							className="text-sm font-semibold leading-6 text-gray-900"
						>
						Learn more
						</Link>
					</div>
				</div>
			</div>
		</main>
	)
}
