import { NextResponse } from "next/server";
import {connectToDB} from "@/libs/mongodb"; // Đảm bảo đường dẫn import đúng
import User from "@/models/User";

// Sửa hàm PUT
export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
    await connectToDB();

    // DÒNG QUAN TRỌNG CẦN SỬA: Phải await context.params
    const { id } = await context.params;

    const data = await req.json();

    // Option { new: true } trả về dữ liệu mới sau khi update (đúng yêu cầu đề bài)
    const updated = await User.findByIdAndUpdate(id, data, { new: true });

    return NextResponse.json(updated);
}

// Sửa hàm DELETE
export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
    await connectToDB();

    // DÒNG QUAN TRỌNG CẦN SỬA: Phải await context.params
    const { id } = await context.params;

    await User.findByIdAndDelete(id);

    return NextResponse.json({ message: "deleted" });
}