// libs/services/foo.ts
import { connectToDB } from "../mongodb";
import User from "@/models/User";

export async function foo() {
    await connectToDB();

    // Ví dụ: upsert 1 users theo name (nếu anh muốn mỗi lần tạo 1 bản mới, dùng create())
    // Để đúng yêu cầu { new: true } (trả bản mới), dùng findOneAndUpdate với upsert.
    const filter = { name: "Khôi Trần" };
    const update = { name: "Khôi Trần", age: 22 };
    const options = { upsert: true, new: true, setDefaultsOnInsert: true };

    const result = await User.findOneAndUpdate(filter, update, options).lean();
    return result;

}
export async function updateUser(
    id: string,
    data: { name: string; email: string }
) {
    const res = await fetch(`/api/users/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });

    return res.json();
}

export async function deleteUser(id: string) {
    const res = await fetch(`/api/users/${id}`, {
        method: "DELETE",
    });

    return res.json();
}

