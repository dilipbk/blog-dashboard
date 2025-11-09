import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest) => {
  const { name, email, password } = await req.json();

  console.log("the data", name, email, password);
};
