
export default async function AuthPage({ searchParams } : Promise<{ service? : string }>) {
	const { service } = await searchParams
	
	return (
		<h1>{service}</h1>
	)
}
