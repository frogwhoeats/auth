import  {
	Login, Signup, ForgetPassword, Google, Github
} from '@/components/authpages'

type SearchParamType = {
	service? : "login" | "signup" | "forgetpassword" | "google" | "github";
}

const Pages = {
	"login"  : <Login />,
	"signup" : <Signup />,
	"forgetpassword" : <ForgetPassword />,
	"google" : <Google />,
	"github" : <Github />,
	"default": <Login />
	
}
export default async function AuthPage({ searchParams } : { searchParams : Promise<SearchParamType>}) {
	const { service } = await searchParams
	
	return Pages[service] ?? Pages.default
}


