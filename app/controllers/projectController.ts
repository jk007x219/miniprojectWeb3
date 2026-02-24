//projectController.ts
"use server"
import { projectService } from "../services/projectService";
import { revalidatePath } from "next/cache";

export async function submitProjectAction(studentId: string, title: string, fileUrl: string) {
  try {
    await projectService.createProject(studentId, title, fileUrl);
    revalidatePath("/student"); // รีเฟรชข้อมูลหน้าจอ student
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to submit project" };
  }
}

export async function reviewProjectAction(projectId: string, status: 'APPROVED' | 'REJECTED', feedback: string) {
  try {
    await projectService.updateReview(projectId, status, feedback);
    revalidatePath("/teacher"); // รีเฟรชข้อมูลหน้าจอ teacher
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to update review" };
  }
}

export async function updateProjectFileAction(projectId: string, newFileUrl: string) {
  try {
    await projectService.updateProjectFile(projectId, newFileUrl);
    revalidatePath("/student");
    return { success: true };
  } catch (error) {
    return { success: false, error: "ไม่สามารถอัปเดตไฟล์งานได้" };
  }
}