import mongoose from "mongoose";

// Lấy URI và ép kiểu thành string thật
const uri = process.env.MONGODB_URI as string;

if (!uri) {
    throw new Error("❌ Missing MONGODB_URI in .env.local");
}

// Kiểu cache
type MongooseCache = {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
};

// Khai báo biến global để tránh hot-reload lỗi
declare global {
    var __mongoose_cache__: MongooseCache | undefined;
}

// Dùng cache nếu có, nếu không thì tạo mới
const cached: MongooseCache =
    global.__mongoose_cache__ || { conn: null, promise: null };

export async function connectToDB(): Promise<typeof mongoose> {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(uri).then((m) => m);
    }

    cached.conn = await cached.promise;

    global.__mongoose_cache__ = cached;

    return cached.conn;
}
