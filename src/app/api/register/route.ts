import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(request: any) {
  const body = await request.json();
  const { name, email, password } = body;

  if (!name || !email || !password) {
    return NextResponse.json("Missing Fields", { status: 400 });
  }

  return NextResponse.json("User created successfully!", { status: 200 });
}
