// app/api/users/route.ts
import { connectToDB } from "@/libs/mongodb";
import User from "@/models/User";

export async function GET() {
    await connectToDB();
    const users = await User.find().lean();
    return Response.json(users);
}

export async function POST(req: Request) {
    await connectToDB();
    const body = await req.json();
    const newUser = await User.create({ name: body.name, email: body.email });
    return Response.json(newUser);
}
