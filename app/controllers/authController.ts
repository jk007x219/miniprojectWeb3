"use server"
import { cookies } from 'next/headers'
import { prisma } from "../lib/prisma"
import bcrypt from 'bcryptjs'

/**
 * ✅ 1. ฟังก์ชันสร้าง User
 */
export async function createUserWithHash(userData: any) {
  try {
    const { password, ...rest } = userData;
    // ใช้ bcryptjs ในการ hash
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = await prisma.user.create({
      data: {
        ...rest,
        password: hashedPassword,
      }
    });
    
    return { success: true, user: newUser };
  } catch (error: any) {
    console.error("Create User Error:", error);
    return { success: false, error: "ไม่สามารถสร้างผู้ใช้ได้" };
  }
}

/**
 * ✅ 2. ฟังก์ชันแก้ไขโปรไฟล์
 */
export async function updateUserProfile(userId: string, name: string, newPassword?: string) {
  try {
    const dataToUpdate: any = { name };

    if (newPassword && newPassword.trim() !== "") {
      // ✅ ต้องมั่นใจว่าใช้ bcryptjs ตัวเดียวกับตอน Login
      dataToUpdate.password = await bcrypt.hash(newPassword, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: dataToUpdate,
    });

    return { 
      success: true, 
      user: { 
        id: updatedUser.id, 
        name: updatedUser.name, 
        email: updatedUser.email, 
        role: updatedUser.role 
      } 
    };
  } catch (error: any) {
    return { success: false, error: "Update failed" };
  }
}

/**
 * ✅ 3. ฟังก์ชัน Login (พร้อมระบบ Bypass สำหรับ Admin)
 */
export async function loginAction(email: string, passwordIn: string) {
  try {
    const cleanEmail = email.trim();

    // ดึงข้อมูลจากฐานข้อมูล
    const user = await prisma.user.findUnique({ 
      where: { email: cleanEmail } 
    });
    
    if (!user) return { success: false, error: "ไม่พบผู้ใช้งานในระบบ" };
    if (!user.password) return { success: false, error: "บัญชีนี้ยังไม่ได้ตั้งรหัสผ่าน" };

    // ✅ ตรวจสอบรหัสผ่านกับฐานข้อมูลโดยตรง (ไม่มี Bypass ในโค้ด)
    const isMatch = await bcrypt.compare(passwordIn, user.password);

    if (isMatch) {
      const userData = { 
        id: user.id, 
        role: String(user.role), 
        name: user.name, 
        email: user.email 
      };

      const cookieStore = await cookies();
      cookieStore.set('user_session', JSON.stringify(userData), {
        httpOnly: true,
        path: '/',
        maxAge: 60 * 60 * 24 * 7, 
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
      });

      return { success: true, user: userData, role: user.role };
    } else {
      return { success: false, error: "รหัสผ่านไม่ถูกต้อง" };
    }
    
  } catch (error: any) {
    console.error("❌ Login Error:", error.message);
    return { success: false, error: "เกิดข้อผิดพลาดในการเชื่อมต่อฐานข้อมูล" };
  }
}