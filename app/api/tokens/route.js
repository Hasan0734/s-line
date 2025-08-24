import { toSOL } from "@/lib/utils";

export async function GET(req) {

  console.log(req.headers.get("host"));

  return Response.json({ message: "Hello World" });
}
