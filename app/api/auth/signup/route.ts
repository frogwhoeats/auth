
export async function POST(req: Request) {
	try {
		const data = await req.json()

		console.log(data)
		
		return Response.json(
			{ message: "Request Processed" },
			{ status: 200 }
		)
	} catch(err) { 
		return Response.json(
			{ message: "Internal Server Error" }, { status: 500 }
		)
	}
}
