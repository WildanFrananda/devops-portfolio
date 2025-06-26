import { NextResponse } from "next/server";
import crypto from "crypto";
import { sendEmail } from "@/utils/email";

export async function POST(request: Request) {
	const body = await request.json();
	const { email } = body;

	if (!email) {
		return new NextResponse("Missing Fields", { status: 400 });
	}

	const formatedEmail = email.toLowerCase();


	try {
		await sendEmail({
			to: formatedEmail,
			subject: "Reset your password",
			html: ` 
      <div>
        <h1>You requested a password reset</h1>
        <p>Click the link below to reset your password</p>
      </div>
      `,
		});

		return NextResponse.json("An email has been sent to your email", {
			status: 200,
		});
	} catch (error) {
		return NextResponse.json("An error has occurred. Please try again!", {
			status: 500,
		});
	}
}
