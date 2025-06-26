import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
	const body = await request.json();
	const { email, password } = body;

	if (!email || !password) {
		return new NextResponse("Missing Fields", { status: 400 });
	}

	const formatedEmail = email.toLowerCase();



	try {
		return NextResponse.json("Password Updated", { status: 200 });
	} catch (error) {
		return new NextResponse("Internal Error", { status: 500 });
	}
}
