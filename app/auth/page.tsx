import {
	LoginPage,
	SignupPage
} from '@/app/auth/authpages'

export default async function AuthPage(
	{ searchParams } : { searchParams : Promise<{ service? : string }>}
	) {
	
	const { service } = await searchParams

	switch(service) {
		case "login":
			return <LoginPage />
		case "signup":
			return <SignupPage />
		default :
			return <LoginPage />
	}
}
