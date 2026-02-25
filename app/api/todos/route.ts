import { NextResponse } from "next/server";
import { getTodos } from "../../../lib/server/todos";

export async function GET() {
  try {
    const todos = await getTodos();
    return NextResponse.json(todos);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
