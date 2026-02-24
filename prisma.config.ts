// prisma.config.ts (อยู่ที่โฟลเดอร์นอกสุด E:\3-2\web\miniproject-web\)
import "dotenv/config"; // สำคัญมาก! ต้องโหลด env ก่อน
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // ใช้คำสั่งนี้เพื่อให้ Prisma มั่นใจว่ามีค่า URL แน่นอน
    url: process.env.DIRECT_URL,
  },
});