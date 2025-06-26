import { NextResponse } from "next/server";

export const POST = async (request: Request) => {
  const body = await request.json();
  const { token } = body;

  if (!token) {
    return new NextResponse("Missing Fields", { status: 400 });
  }

  return NextResponse.json(
    "Token Verified",
    {
      status: 200,
    }
  );
};
