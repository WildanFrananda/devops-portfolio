import { NextRequest, NextResponse } from "next/server"

export default function GET(req: NextRequest) {
  return NextResponse.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version,
  })
}