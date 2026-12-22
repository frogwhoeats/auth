import Link from 'next/link'

export default function Buttons() {
		return (
			<>
				<Link
                  href="/auth?service=signup"
                  className="block rounded-md bg-pink-500 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-pink-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
                >
                  Sign up
                </Link>
                <Link
                  href="/auth?service=login"
                  className="block rounded-md bg-white px-3.5 py-2.5 text-center text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-gray-900"
                >
                  Login
                </Link>
			</>
		)
}
